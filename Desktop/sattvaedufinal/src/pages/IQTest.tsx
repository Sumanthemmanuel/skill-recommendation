import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useIQTest } from '../context/IQTestContext';
import { TOTAL_IQ_QUESTIONS } from '../lib/iqQuestions';
import VideoLoadingScreen from '../components/ui/VideoLoadingScreen';

export default function IQTest() {
    const navigate = useNavigate();
    const {
        state,
        currentQuestion,
        progress,
        startTest,
        answerQuestion,
        nextQuestion,
    } = useIQTest();

    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [timeLeft, setTimeLeft] = useState(60);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [showLoading, setShowLoading] = useState(true);

    // Check disclaimer
    useEffect(() => {
        const accepted = sessionStorage.getItem('iqDisclaimerAccepted');
        if (!accepted) {
            navigate('/iq-disclaimer');
        }
    }, [navigate]);

    // Start test
    useEffect(() => {
        if (!state.startedAt) {
            startTest();
        }
        const timer = setTimeout(() => setShowLoading(false), 3000);
        return () => clearTimeout(timer);
    }, [state.startedAt, startTest]);

    // Navigate to results when complete
    useEffect(() => {
        if (state.isComplete) {
            setIsTransitioning(true);
            const timer = setTimeout(() => {
                navigate('/iq-results');
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [state.isComplete, navigate]);

    // Timer
    useEffect(() => {
        if (!currentQuestion || showLoading || isTransitioning) return;
        setTimeLeft(currentQuestion.timeLimit);
        setSelectedOption(null);

        const interval = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [currentQuestion?.id, showLoading, isTransitioning]);

    // Auto-submit on timeout
    const handleTimeout = useCallback(() => {
        if (!currentQuestion) return;
        answerQuestion(currentQuestion.id, null, false, currentQuestion.timeLimit, true);
        setTimeout(() => nextQuestion(), 500);
    }, [currentQuestion, answerQuestion, nextQuestion]);

    useEffect(() => {
        if (timeLeft === 0 && currentQuestion && !isTransitioning) {
            handleTimeout();
        }
    }, [timeLeft, currentQuestion, isTransitioning, handleTimeout]);

    const handleSelect = (optionId: string) => {
        if (!currentQuestion || selectedOption) return;
        setSelectedOption(optionId);

        const isCorrect = optionId === currentQuestion.correctOptionId;
        const timeTaken = currentQuestion.timeLimit - timeLeft;

        answerQuestion(currentQuestion.id, optionId, isCorrect, timeTaken, false);

        setTimeout(() => {
            nextQuestion();
        }, 800);
    };

    if (showLoading || isTransitioning) {
        return <VideoLoadingScreen message={isTransitioning ? "Calculating your IQ score..." : "Preparing your cognitive assessment..."} />;
    }

    if (!currentQuestion) {
        return <VideoLoadingScreen message="Loading questions..." />;
    }

    const timerPercentage = (timeLeft / currentQuestion.timeLimit) * 100;
    const timerColor = timeLeft > 30 ? 'from-green-400 to-emerald-500' : timeLeft > 10 ? 'from-yellow-400 to-orange-500' : 'from-red-400 to-rose-500';

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-indigo-950 dark:to-gray-900 flex flex-col pt-4 sm:pt-8">
            {/* Background decorations */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 right-10 w-72 h-72 bg-indigo-200/20 dark:bg-indigo-900/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-3xl" />
            </div>

            <main className="relative z-10 flex-grow flex flex-col items-center px-3 sm:px-6 py-4 sm:py-8">
                {/* Header */}
                <div className="w-full max-w-xl mb-4 sm:mb-6">
                    <div className="flex justify-between items-center mb-3">
                        <div>
                            <span className="block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-0.5">
                                IQ Assessment
                            </span>
                            <span className="text-xl sm:text-2xl font-display text-gray-700 dark:text-gray-200">
                                Question {currentQuestion.number}
                            </span>
                            <span className="text-xs sm:text-sm text-gray-400 ml-1">
                                of {TOTAL_IQ_QUESTIONS}
                            </span>
                        </div>
                        {/* Timer */}
                        <motion.div
                            className="relative flex items-center justify-center"
                            animate={timeLeft <= 10 ? { scale: [1, 1.05, 1] } : {}}
                            transition={{ duration: 0.5, repeat: timeLeft <= 10 ? Infinity : 0 }}
                        >
                            <svg className="w-14 h-14 sm:w-16 sm:h-16 -rotate-90" viewBox="0 0 100 100">
                                <circle
                                    cx="50" cy="50" r="42"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="6"
                                    className="text-gray-200 dark:text-gray-700"
                                />
                                <motion.circle
                                    cx="50" cy="50" r="42"
                                    fill="none"
                                    strokeWidth="6"
                                    strokeLinecap="round"
                                    strokeDasharray={264}
                                    strokeDashoffset={264 - (264 * timerPercentage) / 100}
                                    className={`${timeLeft > 30 ? 'text-green-500' : timeLeft > 10 ? 'text-yellow-500' : 'text-red-500'}`}
                                    stroke="currentColor"
                                    transition={{ duration: 0.5 }}
                                />
                            </svg>
                            <span className={`absolute text-sm sm:text-base font-bold ${timeLeft > 10 ? 'text-gray-700 dark:text-gray-200' : 'text-red-500'}`}>
                                {timeLeft}s
                            </span>
                        </motion.div>
                    </div>

                    {/* Progress bar */}
                    <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className={`h-full bg-gradient-to-r ${timerColor} rounded-full`}
                        />
                    </div>
                </div>

                {/* Question Card */}
                <div className="w-full max-w-3xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentQuestion.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 dark:border-gray-700/50 p-5 sm:p-10 relative overflow-hidden"
                        >
                            {/* Top gradient */}
                            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500" />

                            {/* Category badge */}
                            <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-xs font-bold uppercase tracking-widest rounded-full mb-4 border border-indigo-100 dark:border-indigo-800/30">
                                    <span className="material-icons text-sm">{currentQuestion.categoryIcon}</span>
                                    {currentQuestion.category}
                                </span>

                                <h2 className="font-display text-lg sm:text-2xl md:text-3xl text-gray-800 dark:text-white leading-snug mb-3">
                                    {currentQuestion.title}
                                </h2>

                                <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-lg max-w-lg leading-relaxed font-mono">
                                    {currentQuestion.description}
                                </p>

                                {/* Difficulty badge */}
                                <span className={`mt-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' :
                                        currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                            'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                                    }`}>
                                    <span className="material-icons text-[10px]">
                                        {currentQuestion.difficulty === 'easy' ? 'sentiment_satisfied' : currentQuestion.difficulty === 'medium' ? 'sentiment_neutral' : 'local_fire_department'}
                                    </span>
                                    {currentQuestion.difficulty}
                                </span>
                            </div>

                            {/* Options */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                {currentQuestion.options.map((option, index) => {
                                    const isSelected = selectedOption === option.id;
                                    const isCorrect = option.id === currentQuestion.correctOptionId;
                                    const showResult = selectedOption !== null;

                                    return (
                                        <motion.button
                                            key={option.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            onClick={() => handleSelect(option.id)}
                                            disabled={selectedOption !== null}
                                            className={`relative p-4 sm:p-5 rounded-2xl text-left font-semibold transition-all duration-300 border-2 ${showResult
                                                    ? isCorrect
                                                        ? 'bg-green-50 dark:bg-green-900/30 border-green-400 text-green-700 dark:text-green-300'
                                                        : isSelected
                                                            ? 'bg-red-50 dark:bg-red-900/30 border-red-400 text-red-700 dark:text-red-300'
                                                            : 'bg-gray-50 dark:bg-gray-700/30 border-gray-200 dark:border-gray-600 text-gray-400 dark:text-gray-500'
                                                    : 'bg-white dark:bg-gray-700/50 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:shadow-lg transform hover:-translate-y-0.5'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${showResult
                                                        ? isCorrect
                                                            ? 'bg-green-500 text-white'
                                                            : isSelected
                                                                ? 'bg-red-500 text-white'
                                                                : 'bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-400'
                                                        : 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                                                    }`}>
                                                    {showResult ? (
                                                        isCorrect ? <span className="material-icons text-sm">check</span> :
                                                            isSelected ? <span className="material-icons text-sm">close</span> :
                                                                String.fromCharCode(65 + index)
                                                    ) : String.fromCharCode(65 + index)}
                                                </span>
                                                <span className="text-sm sm:text-base">{option.label}</span>
                                            </div>
                                        </motion.button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Decorative blobs */}
                <div className="hidden sm:block absolute -top-10 -right-10 w-48 h-48 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 dark:opacity-10 pointer-events-none" />
                <div className="hidden sm:block absolute -bottom-10 -left-10 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 dark:opacity-10 pointer-events-none" />
            </main>

            {/* Footer */}
            <footer className="relative z-10 py-4 text-center">
                <p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 px-4">
                    © {new Date().getFullYear()} Sattva Wellness · Beta IQ Assessment · Inspired by NIMHANS Research
                </p>
            </footer>
        </div>
    );
}
