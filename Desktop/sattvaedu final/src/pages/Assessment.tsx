import { useEffect, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAssessment } from '../context/AssessmentContext';
import { TOTAL_QUESTIONS, CRISIS_RESOURCES } from '../lib/questions';
import { useTheme } from '../context/ThemeContext';

export default function Assessment() {
    const navigate = useNavigate();
    const { i18n } = useTranslation();
    const { theme } = useTheme();
    const isDarkMode = theme === 'dark';
    const currentLanguage = i18n.language;
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const {
        state,
        currentQuestion,
        progress,
        startAssessment,
        answerQuestion,
        nextQuestion,
        prevQuestion,
        hideCrisisModal,
        hideGentleCheckIn,
        getResponseForQuestion
    } = useAssessment();

    // Check if user has agreed to disclaimer - redirect if not
    useEffect(() => {
        const disclaimerAccepted = sessionStorage.getItem('disclaimerAccepted');
        if (!disclaimerAccepted) {
            navigate('/disclaimer');
        }
    }, [navigate]);

    // Start assessment when component mounts (disclaimer already accepted)
    useEffect(() => {
        if (!state.startedAt) {
            startAssessment();
        }
    }, [state.startedAt, startAssessment]);

    // Navigate to results when complete
    useEffect(() => {
        if (state.isComplete) {
            navigate('/results');
        }
    }, [state.isComplete, navigate]);

    if (!currentQuestion) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary" />
            </div>
        );
    }

    const currentResponse = getResponseForQuestion(currentQuestion.id);
    const hasAnswer = currentResponse && !currentResponse.skipped && currentResponse.value !== null;

    // Get the appropriate audio source based on language
    // Prefers AAC format (higher quality) when available, falls back to MP3
    const getAudioSource = () => {
        if (currentLanguage === 'kn') {
            return currentQuestion.kannadaAudioAac || currentQuestion.kannadaAudio;
        }
        if (currentLanguage === 'hi') {
            return currentQuestion.hindiAudioAac || currentQuestion.hindiAudio;
        }
        return currentQuestion.audioAac || currentQuestion.audio;
    };

    const currentAudioSrc = getAudioSource();

    // Handle audio playback
    const toggleAudio = () => {
        if (!audioRef.current || !currentAudioSrc) return;

        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play();
            setIsPlaying(true);
        }
    };

    // Reset audio when question changes
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            setIsPlaying(false);
        }
    }, [currentQuestion.id]);

    const handleOptionSelect = (value: number) => {
        // Check if this option is already selected
        const isAlreadySelected = currentResponse?.value === value ||
            (value === -1 && currentResponse?.skipped);

        if (isAlreadySelected) {
            // If already selected, just go to next question immediately
            nextQuestion();
        } else {
            // New selection - answer and then auto-advance
            answerQuestion(currentQuestion.id, value);
            setTimeout(() => {
                nextQuestion();
            }, 300);
        }
    };

    const handleNext = () => {
        nextQuestion();
    };

    const handleBack = () => {
        prevQuestion();
    };

    return (
        <div className="min-h-screen bg-saffron-light dark:bg-background-dark mandala-bg relative flex flex-col pt-16 sm:pt-20">
            {/* Decorative elements - hidden on mobile for performance */}
            <div className="hidden sm:block fixed inset-0 z-0 overflow-hidden pointer-events-none">
                <svg className="absolute -top-20 -right-20 w-96 h-96 text-assessment-secondary opacity-10" fill="currentColor" viewBox="0 0 100 100">
                    <path d="M50 0 C60 20 80 40 100 50 C80 60 60 80 50 100 C40 80 20 60 0 50 C20 40 40 20 50 0 Z" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/90 dark:from-background-dark/60 dark:to-background-dark pointer-events-none" />
            </div>

            {/* Mobile-only back to home button */}
            <div className="sm:hidden fixed top-4 left-3 z-20">
                <Link
                    to="/"
                    className="flex items-center gap-1 px-3 py-1.5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full shadow-md border border-gray-200/50 dark:border-gray-700/50 text-gray-600 dark:text-gray-300 text-xs font-medium hover:bg-white dark:hover:bg-gray-800 transition-colors"
                >
                    <span className="material-icons text-sm">home</span>
                    Home
                </Link>
            </div>

            <main className="relative z-10 flex-grow flex flex-col justify-start sm:justify-center items-center px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
                {/* Progress Section */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-xl mb-4 sm:mb-8 flex flex-col items-center"
                >
                    <div className="w-full flex justify-between items-end mb-2 sm:mb-3 px-1 sm:px-2">
                        <div>
                            <span className="block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-0.5 sm:mb-1">
                                Your Journey
                            </span>
                            <span className="text-xl sm:text-2xl font-display text-gray-700 dark:text-gray-200">
                                Question {currentQuestion.number}
                            </span>
                            <span className="text-xs sm:text-sm text-gray-400 dark:text-gray-500 ml-1">
                                of {TOTAL_QUESTIONS}
                            </span>
                        </div>
                    </div>

                    {/* Progress bar */}
                    <div className="h-1 sm:h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-assessment-secondary/80 to-assessment-primary/80 rounded-full"
                        />
                    </div>
                </motion.div>

                {/* Question Card */}
                <div className="w-full max-w-3xl relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentQuestion.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3 }}
                            className="assessment-glass dark:bg-card-dark rounded-2xl sm:rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-white/60 dark:border-white/5 p-4 sm:p-8 md:p-14 relative overflow-hidden"
                        >
                            {/* Top gradient bar */}
                            <div className="absolute top-0 left-0 w-full h-1 sm:h-2 bg-gradient-to-r from-assessment-secondary/40 via-assessment-primary/40 to-assessment-secondary/40" />

                            {/* Question header */}
                            <div className="flex flex-col items-center text-center mb-6 sm:mb-10">
                                <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded-full mb-4 sm:mb-6 border border-green-100 dark:border-green-800/30">
                                    <span className="material-icons text-xs sm:text-sm">{currentQuestion.categoryIcon}</span>
                                    {currentQuestion.category}
                                </span>

                                {/* Question Title with Audio Button */}
                                <div className="flex items-start sm:items-center justify-center gap-2 sm:gap-3 mb-2 w-full">
                                    <h2 className="font-display text-lg sm:text-2xl md:text-3xl text-gray-800 dark:text-white leading-snug sm:leading-tight flex-1">
                                        {currentLanguage === 'kn' ? currentQuestion.kannadaTitle :
                                            currentLanguage === 'hi' ? currentQuestion.hindiTitle :
                                                currentQuestion.title}
                                    </h2>

                                    {/* Audio Player Button - Liquid Glass Style */}
                                    {currentAudioSrc && (
                                        <button
                                            onClick={toggleAudio}
                                            className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 relative overflow-hidden group"
                                            style={{
                                                background: isPlaying
                                                    ? 'linear-gradient(135deg, rgba(107,154,196,0.95) 0%, rgba(45,212,191,0.95) 100%)'
                                                    : isDarkMode
                                                        ? 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.08) 100%)'
                                                        : 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.4) 100%)',
                                                backdropFilter: 'blur(12px)',
                                                WebkitBackdropFilter: 'blur(12px)',
                                                border: isPlaying
                                                    ? '1px solid rgba(255,255,255,0.5)'
                                                    : isDarkMode
                                                        ? '1px solid rgba(255,255,255,0.2)'
                                                        : '1px solid rgba(255,255,255,0.6)',
                                                boxShadow: isPlaying
                                                    ? '0 8px 32px rgba(107,154,196,0.5), inset 0 1px 0 rgba(255,255,255,0.4), 0 0 30px rgba(107,154,196,0.4)'
                                                    : isDarkMode
                                                        ? '0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.15), 0 0 15px rgba(107,154,196,0.1)'
                                                        : '0 4px 16px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.8), inset 0 -1px 0 rgba(0,0,0,0.05)'
                                            }}
                                            title="Listen to question"
                                        >
                                            {/* Shine overlay */}
                                            <span
                                                className="absolute inset-0 rounded-full pointer-events-none"
                                                style={{
                                                    background: isDarkMode
                                                        ? 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 50%)'
                                                        : 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, transparent 50%)'
                                                }}
                                            />
                                            {/* Hover glow effect */}
                                            <span
                                                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                                style={{
                                                    background: 'linear-gradient(135deg, rgba(107,154,196,0.4) 0%, rgba(45,212,191,0.3) 100%)',
                                                    boxShadow: isDarkMode
                                                        ? '0 0 20px rgba(107,154,196,0.5), inset 0 0 10px rgba(107,154,196,0.2)'
                                                        : '0 0 15px rgba(107,154,196,0.3)'
                                                }}
                                            />
                                            <span className={`material-icons text-lg sm:text-xl relative z-10 transition-colors duration-300 ${isPlaying ? 'text-white' : isDarkMode ? 'text-gray-300 group-hover:text-primary' : 'text-gray-600 group-hover:text-primary'}`}>
                                                {isPlaying ? 'pause' : 'volume_up'}
                                            </span>
                                        </button>
                                    )}
                                </div>

                                {/* Hidden Audio Element */}
                                {currentAudioSrc && (
                                    <audio
                                        ref={audioRef}
                                        src={currentAudioSrc}
                                        onEnded={() => setIsPlaying(false)}
                                        onPause={() => setIsPlaying(false)}
                                        onPlay={() => setIsPlaying(true)}
                                    />
                                )}

                                {/* Show translated title based on language */}
                                {(currentLanguage === 'kn' || currentLanguage === 'hi') && (
                                    <p className="font-display italic text-sm sm:text-lg text-gray-400 dark:text-gray-500 mb-4 sm:mb-6">
                                        ({currentQuestion.title})
                                    </p>
                                )}

                                <p className="text-gray-600 dark:text-gray-300 max-w-lg text-sm sm:text-lg leading-relaxed">
                                    {currentLanguage === 'kn' ? currentQuestion.kannadaDescription :
                                        currentLanguage === 'hi' ? currentQuestion.hindiDescription :
                                            currentQuestion.description}
                                </p>
                            </div>

                            {/* Options - Stack on mobile, grid on larger screens */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 mb-6 sm:mb-12">
                                {currentQuestion.options.map((option) => {
                                    const isSelected = currentResponse?.value === option.value ||
                                        (option.value === -1 && currentResponse?.skipped);
                                    const isSkipOption = option.value === -1;

                                    return (
                                        <label
                                            key={option.id}
                                            className={`group relative flex cursor-pointer rounded-xl sm:rounded-2xl p-3 sm:p-5 transition-all duration-300 active:scale-[0.98] overflow-hidden option-satisfying ${isSkipOption ? 'sm:col-span-2' : ''}`}
                                            style={{
                                                background: isSelected
                                                    ? isDarkMode
                                                        ? 'linear-gradient(135deg, rgba(107,154,196,0.3) 0%, rgba(45,212,191,0.2) 100%)'
                                                        : 'linear-gradient(135deg, rgba(107,154,196,0.2) 0%, rgba(45,212,191,0.15) 100%)'
                                                    : isDarkMode
                                                        ? 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)'
                                                        : 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.5) 100%)',
                                                backdropFilter: 'blur(16px)',
                                                WebkitBackdropFilter: 'blur(16px)',
                                                border: isSelected
                                                    ? isDarkMode
                                                        ? '2px solid rgba(107,154,196,0.5)'
                                                        : '2px solid rgba(107,154,196,0.4)'
                                                    : isDarkMode
                                                        ? '2px solid rgba(255,255,255,0.15)'
                                                        : '2px solid rgba(255,255,255,0.5)',
                                                boxShadow: isSelected
                                                    ? isDarkMode
                                                        ? '0 8px 32px rgba(107,154,196,0.35), inset 0 1px 0 rgba(255,255,255,0.2), 0 0 25px rgba(107,154,196,0.25)'
                                                        : '0 8px 32px rgba(107,154,196,0.25), inset 0 1px 0 rgba(255,255,255,0.5), 0 0 20px rgba(107,154,196,0.15)'
                                                    : isDarkMode
                                                        ? '0 4px 20px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.1)'
                                                        : '0 4px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.8)'
                                            }}
                                        >
                                            {/* Top shine effect */}
                                            <span
                                                className="absolute top-0 left-0 right-0 h-8 pointer-events-none"
                                                style={{
                                                    background: isDarkMode
                                                        ? 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, transparent 100%)'
                                                        : 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, transparent 100%)',
                                                    borderRadius: 'inherit'
                                                }}
                                            />
                                            {/* Hover glass effect */}
                                            <span
                                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                                style={{
                                                    background: isDarkMode
                                                        ? 'linear-gradient(135deg, rgba(107,154,196,0.2) 0%, rgba(45,212,191,0.15) 100%)'
                                                        : 'linear-gradient(135deg, rgba(107,154,196,0.1) 0%, rgba(45,212,191,0.08) 100%)',
                                                    boxShadow: isDarkMode
                                                        ? 'inset 0 0 25px rgba(107,154,196,0.2), 0 0 15px rgba(107,154,196,0.15)'
                                                        : 'inset 0 0 20px rgba(107,154,196,0.1)'
                                                }}
                                            />
                                            <input
                                                type="radio"
                                                name={`question-${currentQuestion.id}`}
                                                value={option.value}
                                                checked={isSelected}
                                                onChange={() => handleOptionSelect(option.value)}
                                                className="sr-only"
                                            />

                                            <div className="flex items-center w-full gap-3 sm:gap-4 z-10">
                                                {option.icon && (
                                                    <div className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors ${isSelected
                                                        ? 'bg-assessment-secondary text-white'
                                                        : 'bg-gray-100 dark:bg-gray-700 text-gray-400 group-hover:bg-gray-200 dark:group-hover:bg-gray-600'
                                                        }`}>
                                                        <span className="material-icons text-sm sm:text-base">{option.icon}</span>
                                                    </div>
                                                )}

                                                <div className="flex flex-col text-left flex-1 min-w-0">
                                                    <span className={`text-sm sm:text-lg font-semibold transition-colors truncate ${isSelected
                                                        ? 'text-assessment-secondary'
                                                        : 'text-gray-800 dark:text-gray-100 group-hover:text-assessment-secondary'
                                                        }`}>
                                                        {currentLanguage === 'kn' ? option.kannadaLabel :
                                                            currentLanguage === 'hi' ? option.hindiLabel :
                                                                option.label}
                                                    </span>
                                                    {option.description && (
                                                        <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
                                                            {currentLanguage === 'kn' ? option.kannadaDescription :
                                                                currentLanguage === 'hi' ? option.hindiDescription :
                                                                    option.description}
                                                        </span>
                                                    )}
                                                    {/* Show translated label based on language - hidden on mobile */}
                                                    {(currentLanguage === 'kn' || currentLanguage === 'hi') && (
                                                        <span className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1 italic font-display hidden sm:block">
                                                            {option.label}
                                                        </span>
                                                    )}
                                                </div>

                                                <div className={`ml-auto self-center transition-opacity ${isSelected ? 'opacity-100' : 'opacity-0'
                                                    } text-assessment-secondary`}>
                                                    <span className="material-icons text-lg sm:text-xl">check_circle</span>
                                                </div>
                                            </div>
                                        </label>
                                    );
                                })}
                            </div>

                            {/* Navigation */}
                            <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-100 dark:border-gray-700/50">
                                <button
                                    onClick={handleBack}
                                    disabled={state.currentQuestionIndex === 0}
                                    className={`px-3 sm:px-6 py-2 rounded-full transition-colors flex items-center gap-1 sm:gap-2 font-medium text-sm sm:text-base ${state.currentQuestionIndex === 0
                                        ? 'text-gray-300 dark:text-gray-600 cursor-not-allowed'
                                        : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                                        }`}
                                >
                                    <span className="material-icons text-base sm:text-lg">arrow_back</span>
                                    <span className="hidden sm:inline">Back</span>
                                </button>

                                <button
                                    onClick={handleNext}
                                    disabled={!hasAnswer && !currentResponse?.skipped}
                                    className={`font-semibold py-2.5 sm:py-3 px-5 sm:px-8 rounded-full shadow-lg transition-all duration-300 flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base ${hasAnswer || currentResponse?.skipped
                                        ? 'bg-gradient-to-r from-assessment-secondary to-teal-400 hover:to-teal-500 text-white shadow-teal-200/50 dark:shadow-none hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0'
                                        : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                                        }`}
                                >
                                    {state.currentQuestionIndex === TOTAL_QUESTIONS - 1 ? (
                                        <>
                                            <span className="hidden sm:inline">View Results</span>
                                            <span className="sm:hidden">Results</span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="hidden sm:inline">Next Question</span>
                                            <span className="sm:hidden">Next</span>
                                        </>
                                    )}
                                    <span className="material-icons text-base sm:text-lg">arrow_forward</span>
                                </button>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Decorative blobs - Calming colors */}
                    <div className="hidden sm:block absolute -top-10 -right-10 w-48 h-48 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 dark:opacity-10 pointer-events-none" />
                    <div className="hidden sm:block absolute -bottom-10 -left-10 w-64 h-64 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 dark:opacity-10 pointer-events-none" />
                </div>
            </main>

            {/* Crisis Modal */}
            <AnimatePresence>
                {state.showCrisisModal && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 z-50"
                            onClick={hideCrisisModal}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
                        >
                            <div className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
                                <div className="bg-gradient-to-r from-primary to-teal-500 p-4 sm:p-6 text-white">
                                    <div className="flex items-center gap-3 sm:gap-4">
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/20 flex items-center justify-center">
                                            <span className="material-icons text-2xl sm:text-3xl">favorite</span>
                                        </div>
                                        <div>
                                            <h3 className="text-xl sm:text-2xl font-bold">Your Life Is Valuable</h3>
                                            <p className="text-teal-100 text-sm sm:text-base">आपकी जिंदगी अनमोल है</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                                    <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-lg">
                                        Thank you for your honesty. We're glad you shared this with us.
                                        Please know that help is available and you don't have to face this alone.
                                    </p>

                                    <div className="space-y-2 sm:space-y-3">
                                        {CRISIS_RESOURCES.map((resource, index) => (
                                            <a
                                                key={index}
                                                href={`tel:${resource.phone.replace(/[^0-9]/g, '')}`}
                                                className="block p-3 sm:p-4 rounded-xl border-2 border-primary/20 hover:border-primary hover:bg-primary/5 transition-all group"
                                            >
                                                <div className="flex items-center gap-3 sm:gap-4">
                                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                                        <span className="material-icons text-lg sm:text-xl">call</span>
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <div className="font-bold text-gray-800 dark:text-white text-sm sm:text-base truncate">
                                                            {resource.name}
                                                        </div>
                                                        <div className="text-primary font-bold text-base sm:text-lg">
                                                            {resource.phone}
                                                        </div>
                                                        <div className="text-xs sm:text-sm text-gray-500">{resource.available}</div>
                                                    </div>
                                                </div>
                                            </a>
                                        ))}
                                    </div>

                                    <div className="pt-3 sm:pt-4 flex justify-end">
                                        <button
                                            onClick={hideCrisisModal}
                                            className="bg-primary hover:bg-teal-700 text-white font-bold py-2.5 sm:py-3 px-6 sm:px-8 rounded-full transition-colors text-sm sm:text-base"
                                        >
                                            I Understand, Continue
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Gentle Check-in Modal */}
            <AnimatePresence>
                {state.showGentleCheckIn && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/40 z-50"
                            onClick={hideGentleCheckIn}
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-3 sm:px-4"
                        >
                            <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 border border-gray-100 dark:border-gray-700">
                                <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 flex-shrink-0">
                                        <span className="material-icons text-lg sm:text-xl">emoji_emotions</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-gray-800 dark:text-white mb-1 sm:mb-2 text-sm sm:text-base">
                                            Taking a moment 💚
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm mb-3 sm:mb-4">
                                            We noticed this might be bringing up some feelings.
                                            Would you like to take a break? Your progress is automatically saved.
                                        </p>
                                        <div className="flex gap-2 sm:gap-3">
                                            <button
                                                onClick={() => navigate('/')}
                                                className="text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                            >
                                                Take a break
                                            </button>
                                            <button
                                                onClick={hideGentleCheckIn}
                                                className="text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary text-white hover:bg-teal-700 transition-colors"
                                            >
                                                I'm okay, continue
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Footer */}
            <footer className="relative z-10 py-4 sm:py-8 text-center">
                <div className="flex justify-center space-x-4 sm:space-x-6 mb-3 sm:mb-4 text-gray-400">
                    <a href="/privacy" className="hover:text-primary transition-colors text-xs sm:text-sm">Privacy</a>
                    <span className="text-gray-300">•</span>
                    <a href="/terms" className="hover:text-primary transition-colors text-xs sm:text-sm">Terms</a>
                    <span className="text-gray-300">•</span>
                    <a href="/contact" className="hover:text-primary transition-colors text-xs sm:text-sm">Support</a>
                </div>
                <p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 px-4">
                    © {new Date().getFullYear()} Sattva Wellness. Your responses are confidential.
                </p>
            </footer>
        </div>
    );
}
