import { useEffect, useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useTeamAssessment } from '../context/TeamAssessmentContext';
import { TEAM_QUESTIONS, TIME_LIMIT_MINUTES } from '../lib/teamAssessmentQuestions';
import { startPresence, updatePresence, endPresence } from '../lib/teamPresenceService';
import { languages } from '../i18n';

export default function TeamAssessment() {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
    const {
        state,
        currentQuestion,
        progress,
        answerQuestion,
        nextQuestion,
        prevQuestion,
        recordTabViolation,
        updateTime,
        submitAssessment,
        startAssessment,
    } = useTeamAssessment();

    const videoRef = useRef<HTMLVideoElement>(null);
    const [showWarning, setShowWarning] = useState(false);
    const [warningMessage, setWarningMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('sattva-language', lng);
        setShowLanguageDropdown(false);
    };

    // Redirect if not authenticated
    useEffect(() => {
        if (!state.isAuthenticated) {
            navigate('/team-login');
        }
    }, [state.isAuthenticated, navigate]);

    // Start assessment on mount
    useEffect(() => {
        if (state.isAuthenticated && !state.startTime) {
            startAssessment();
            // Start real-time presence tracking
            startPresence(state.username, TEAM_QUESTIONS.length, state.webcamEnabled);
        }
    }, [state.isAuthenticated, state.startTime, state.username, state.webcamEnabled, startAssessment]);

    // Timer logic
    useEffect(() => {
        if (state.startTime && !state.isComplete && !state.isTerminated) {
            timerRef.current = setInterval(() => {
                const elapsed = Math.floor((Date.now() - state.startTime!) / 1000);
                const remaining = TIME_LIMIT_MINUTES * 60 - elapsed;
                updateTime(Math.max(0, remaining));

                // Update presence every 10 seconds
                if (elapsed % 10 === 0) {
                    updatePresence(state.username, { timeRemaining: Math.max(0, remaining) });
                }

                if (remaining <= 0) {
                    // Time's up - auto submit
                    submitAssessment();
                }
            }, 1000);
        }

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, [state.startTime, state.isComplete, state.isTerminated, state.username, updateTime, submitAssessment]);

    // Tab visibility detection
    const handleVisibilityChange = useCallback(() => {
        if (document.hidden && !state.isComplete && !state.isTerminated) {
            recordTabViolation();
            // Update presence with violation
            updatePresence(state.username, { tabViolations: state.tabViolations + 1 });
            setWarningMessage(`Warning ${state.tabViolations + 1}/3: Tab switch detected! Leaving this page again will terminate your test.`);
            setShowWarning(true);
            setTimeout(() => setShowWarning(false), 5000);
        }
    }, [state.tabViolations, state.isComplete, state.isTerminated, state.username, recordTabViolation]);

    useEffect(() => {
        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [handleVisibilityChange]);

    // Block beforeunload
    useEffect(() => {
        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            if (!state.isComplete) {
                e.preventDefault();
                e.returnValue = '';
            }
        };
        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [state.isComplete]);

    // Initialize webcam with obstruction detection
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const obstructionCheckRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const [cameraObstructed, setCameraObstructed] = useState(false);

    const checkCameraObstruction = useCallback(() => {
        if (!videoRef.current || !state.webcamEnabled) return;

        // Create canvas if not exists
        if (!canvasRef.current) {
            canvasRef.current = document.createElement('canvas');
            canvasRef.current.width = 64;
            canvasRef.current.height = 64;
        }

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Draw video frame to canvas
        ctx.drawImage(videoRef.current, 0, 0, 64, 64);

        // Get image data and calculate average brightness
        const imageData = ctx.getImageData(0, 0, 64, 64);
        const data = imageData.data;
        let totalBrightness = 0;

        for (let i = 0; i < data.length; i += 4) {
            // Calculate perceived brightness (human eye is more sensitive to green)
            const brightness = (data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114);
            totalBrightness += brightness;
        }

        const avgBrightness = totalBrightness / (data.length / 4);

        // If average brightness is very low (< 15), camera is likely covered
        if (avgBrightness < 15) {
            if (!cameraObstructed) {
                setCameraObstructed(true);
                recordTabViolation();
                setWarningMessage(`Warning ${state.tabViolations + 1}/3: Camera obstruction detected! Please uncover your camera.`);
                setShowWarning(true);
                setTimeout(() => setShowWarning(false), 5000);
            }
        } else {
            setCameraObstructed(false);
        }
    }, [state.webcamEnabled, cameraObstructed, state.tabViolations, recordTabViolation]);

    useEffect(() => {
        if (state.webcamEnabled && videoRef.current) {
            navigator.mediaDevices.getUserMedia({ video: true })
                .then((stream) => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;

                        // Start obstruction detection after video is playing
                        videoRef.current.onloadedmetadata = () => {
                            // Check every 2 seconds for camera obstruction
                            obstructionCheckRef.current = setInterval(checkCameraObstruction, 2000);
                        };
                    }
                })
                .catch((err) => console.error('Webcam error:', err));
        }

        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
            if (obstructionCheckRef.current) {
                clearInterval(obstructionCheckRef.current);
            }
        };
    }, [state.webcamEnabled, checkCameraObstruction]);

    // Handle completion/termination
    useEffect(() => {
        if (state.isComplete || state.isTerminated) {
            // End presence tracking
            endPresence(state.username);
            navigate('/team-results');
        }
    }, [state.isComplete, state.isTerminated, state.username, navigate]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleOptionSelect = (optionId: string) => {
        if (currentQuestion) {
            answerQuestion(currentQuestion.id, optionId);
        }
    };

    const handleNext = async () => {
        if (state.currentQuestionIndex === TEAM_QUESTIONS.length - 1) {
            if (isSubmitting) return; // Prevent double submission
            setIsSubmitting(true);
            try {
                console.log('Submitting assessment...');
                await submitAssessment();
                console.log('Assessment submitted successfully');
                // End presence tracking
                endPresence(state.username);
            } catch (error) {
                console.error('Error submitting assessment:', error);
                setIsSubmitting(false);
            }
        } else {
            nextQuestion();
            // Update presence with new question number
            updatePresence(state.username, { currentQuestion: state.currentQuestionIndex + 2 });
        }
    };

    if (!currentQuestion) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary" />
            </div>
        );
    }

    const currentAnswer = state.answers[currentQuestion.id];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-white">
            {/* Warning Toast */}
            <AnimatePresence>
                {showWarning && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-6 py-4 bg-red-600 text-white rounded-xl shadow-2xl flex items-center gap-3 max-w-md"
                    >
                        <span className="material-icons text-2xl">warning</span>
                        <span className="font-medium">{warningMessage}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header with Timer and Webcam */}
            <header className="fixed top-0 left-0 right-0 bg-gray-900/90 backdrop-blur-lg border-b border-white/10 z-40">
                <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                    {/* Left: Question info */}
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-400">
                            {state.username}
                        </span>
                        <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium">
                            Q{currentQuestion.id} / {TEAM_QUESTIONS.length}
                        </span>
                    </div>

                    {/* Center: Timer */}
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-lg font-bold ${state.timeRemaining <= 300 ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-white'
                        }`}>
                        <span className="material-icons text-lg">timer</span>
                        {formatTime(state.timeRemaining)}
                    </div>

                    {/* Right: Language switcher + Webcam indicator */}
                    <div className="flex items-center gap-3">
                        {/* Language Switcher */}
                        <div className="relative">
                            <button
                                onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                                className="flex items-center gap-1 px-2 py-1 text-xs bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                            >
                                <span className="material-icons text-sm">translate</span>
                                <span>{languages.find(l => l.code === i18n.language)?.nativeName || 'EN'}</span>
                            </button>
                            {showLanguageDropdown && (
                                <div className="absolute right-0 top-full mt-1 bg-gray-800 rounded-lg shadow-xl border border-white/10 overflow-hidden z-50">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => changeLanguage(lang.code)}
                                            className={`w-full px-4 py-2 text-left text-sm hover:bg-white/10 flex items-center gap-2 ${i18n.language === lang.code ? 'bg-primary/20 text-primary' : 'text-gray-300'}`}
                                        >
                                            <span>{lang.flag}</span>
                                            <span>{lang.nativeName}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        {state.webcamEnabled && (
                            <div className="relative">
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    muted
                                    playsInline
                                    className="w-12 h-12 rounded-full object-cover border-2 border-green-500"
                                />
                                <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                            </div>
                        )}
                        <span className={`text-xs px-2 py-1 rounded-full ${state.tabViolations === 0
                            ? 'bg-green-500/20 text-green-400'
                            : state.tabViolations === 1
                                ? 'bg-yellow-500/20 text-yellow-400'
                                : 'bg-red-500/20 text-red-400'
                            }`}>
                            {3 - state.tabViolations} {t('teamAssessment.ui.warningsLeft')}
                        </span>
                    </div>
                </div>

                {/* Progress bar */}
                <div className="h-1 bg-gray-800">
                    <motion.div
                        className="h-full bg-gradient-to-r from-primary to-teal-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>
            </header>

            {/* Main Content */}
            <main className="pt-24 pb-8 px-4 min-h-screen flex items-center justify-center">
                <div className="w-full max-w-3xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentQuestion.id}
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -30 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 md:p-8"
                        >
                            {/* Section Badge */}
                            <div className="mb-6">
                                <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/20 to-teal-500/20 text-primary rounded-full text-sm font-medium border border-primary/30">
                                    <span className="material-icons text-base">
                                        {currentQuestion.section === 'A' ? 'engineering' :
                                            currentQuestion.section === 'B' ? 'psychology' :
                                                currentQuestion.section === 'C' ? 'design_services' : 'leaderboard'}
                                    </span>
                                    {t('teamAssessment.ui.section')} {currentQuestion.section}: {t(`teamAssessment.sections.${currentQuestion.section}`)}
                                </span>
                            </div>

                            {/* Question */}
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-8 leading-relaxed">
                                {t(`teamAssessment.q${currentQuestion.id}.text`)}
                            </h2>

                            {/* Options */}
                            <div className="space-y-3 mb-8">
                                {currentQuestion.options.map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => handleOptionSelect(option.id)}
                                        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${currentAnswer === option.id
                                            ? 'bg-primary/20 border-primary text-white'
                                            : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/30'
                                            }`}
                                    >
                                        <div className="flex items-start gap-3">
                                            <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${currentAnswer === option.id
                                                ? 'bg-primary text-white'
                                                : 'bg-white/10 text-gray-400'
                                                }`}>
                                                {option.id}
                                            </span>
                                            <span className="pt-1">{t(`teamAssessment.q${currentQuestion.id}.options.${option.id}`)}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Navigation */}
                            <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                <button
                                    onClick={prevQuestion}
                                    disabled={state.currentQuestionIndex === 0}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${state.currentQuestionIndex === 0
                                        ? 'text-gray-600 cursor-not-allowed'
                                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    <span className="material-icons">arrow_back</span>
                                    {t('teamAssessment.ui.previous')}
                                </button>

                                <button
                                    onClick={handleNext}
                                    disabled={!currentAnswer || isSubmitting}
                                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${currentAnswer && !isSubmitting
                                        ? 'bg-gradient-to-r from-primary to-teal-500 text-white hover:shadow-lg hover:shadow-primary/30'
                                        : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                                        }`}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="animate-spin">⏳</span>
                                            Submitting...
                                        </>
                                    ) : state.currentQuestionIndex === TEAM_QUESTIONS.length - 1 ? (
                                        <>
                                            {t('teamAssessment.ui.submit')}
                                            <span className="material-icons">check_circle</span>
                                        </>
                                    ) : (
                                        <>
                                            {t('teamAssessment.ui.next')}
                                            <span className="material-icons">arrow_forward</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Question Navigator */}
                    <div className="mt-6 p-4 bg-white/5 backdrop-blur-lg rounded-xl border border-white/10">
                        <div className="flex flex-wrap gap-2 justify-center">
                            {TEAM_QUESTIONS.map((q, index) => (
                                <button
                                    key={q.id}
                                    onClick={() => {
                                        // Allow jumping to any question
                                        const diff = index - state.currentQuestionIndex;
                                        for (let i = 0; i < Math.abs(diff); i++) {
                                            if (diff > 0) nextQuestion();
                                            else prevQuestion();
                                        }
                                    }}
                                    className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${index === state.currentQuestionIndex
                                        ? 'bg-primary text-white scale-110'
                                        : state.answers[q.id]
                                            ? 'bg-green-500/30 text-green-400'
                                            : 'bg-white/10 text-gray-400 hover:bg-white/20'
                                        }`}
                                >
                                    {q.id}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
