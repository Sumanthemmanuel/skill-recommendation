import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useIQTest } from '../context/IQTestContext';
import { TOTAL_IQ_QUESTIONS, IQ_DOMAIN_COLORS } from '../lib/iqQuestions';
import VideoLoadingScreen from '../components/ui/VideoLoadingScreen';

export default function IQTest() {
    const navigate = useNavigate();
    const { state, currentQuestion, progress, startTest, answerQuestion, nextQuestion } = useIQTest();

    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [timeLeft, setTimeLeft] = useState(60);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [showLoading, setShowLoading] = useState(true);

    useEffect(() => {
        if (!sessionStorage.getItem('iqDisclaimerAccepted')) navigate('/iq-disclaimer');
    }, [navigate]);

    useEffect(() => {
        if (!state.startedAt) startTest();
        const timer = setTimeout(() => setShowLoading(false), 3000);
        return () => clearTimeout(timer);
    }, [state.startedAt, startTest]);

    useEffect(() => {
        if (state.isComplete) {
            setIsTransitioning(true);
            const timer = setTimeout(() => navigate('/iq-results'), 3500);
            return () => clearTimeout(timer);
        }
    }, [state.isComplete, navigate]);

    useEffect(() => {
        if (!currentQuestion || showLoading || isTransitioning) return;
        setTimeLeft(currentQuestion.timeLimit);
        setSelectedOption(null);
        const interval = setInterval(() => {
            setTimeLeft(prev => prev <= 1 ? (clearInterval(interval), 0) : prev - 1);
        }, 1000);
        return () => clearInterval(interval);
    }, [currentQuestion?.id, showLoading, isTransitioning]);

    const handleTimeout = useCallback(() => {
        if (!currentQuestion) return;
        answerQuestion(currentQuestion.id, null, false, currentQuestion.timeLimit, true);
        setTimeout(() => nextQuestion(), 500);
    }, [currentQuestion, answerQuestion, nextQuestion]);

    useEffect(() => {
        if (timeLeft === 0 && currentQuestion && !isTransitioning) handleTimeout();
    }, [timeLeft, currentQuestion, isTransitioning, handleTimeout]);

    const handleSelect = (optionId: string) => {
        if (!currentQuestion || selectedOption) return;
        setSelectedOption(optionId);
        const isCorrect = optionId === currentQuestion.correctOptionId;
        answerQuestion(currentQuestion.id, optionId, isCorrect, currentQuestion.timeLimit - timeLeft, false);
        setTimeout(() => nextQuestion(), 1000);
    };

    if (showLoading || isTransitioning) {
        return <VideoLoadingScreen message={isTransitioning ? "Calculating your IQ score..." : "Preparing your cognitive assessment..."} />;
    }
    if (!currentQuestion) return <VideoLoadingScreen message="Loading questions..." />;

    const domainColor = IQ_DOMAIN_COLORS[currentQuestion.domain];
    const timerPct = (timeLeft / currentQuestion.timeLimit) * 100;

    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col"
            style={{
                background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 40%, #24243e 100%)',
            }}
        >
            {/* Animated background orbs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    className="absolute w-[500px] h-[500px] rounded-full opacity-20"
                    style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)', top: '-10%', right: '-10%' }}
                    animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute w-[400px] h-[400px] rounded-full opacity-15"
                    style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)', bottom: '-5%', left: '-5%' }}
                    animate={{ x: [0, -20, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute w-[300px] h-[300px] rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)', top: '40%', left: '30%' }}
                    animate={{ x: [0, 40, 0], y: [0, -40, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Grid pattern */}
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }}
                />
            </div>

            {/* Top bar */}
            <div className="relative z-20 px-4 sm:px-8 pt-6 sm:pt-8 pb-2">
                <div className="max-w-3xl mx-auto flex items-center justify-between">
                    {/* Left - Progress info */}
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${domainColor.gradient}`} />
                            <span className="text-white/50 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em]">
                                {currentQuestion.category}
                            </span>
                        </div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-white text-2xl sm:text-3xl font-display font-bold">
                                {currentQuestion.number}
                            </span>
                            <span className="text-white/30 text-sm font-medium">/ {TOTAL_IQ_QUESTIONS}</span>
                        </div>
                    </div>

                    {/* Right - Timer */}
                    <div className="relative">
                        <motion.div
                            animate={timeLeft <= 10 ? { scale: [1, 1.08, 1] } : {}}
                            transition={{ duration: 0.6, repeat: timeLeft <= 10 ? Infinity : 0 }}
                            className="relative"
                        >
                            <svg className="w-16 h-16 sm:w-20 sm:h-20 -rotate-90" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
                                <motion.circle
                                    cx="50" cy="50" r="40" fill="none" strokeWidth="5" strokeLinecap="round"
                                    strokeDasharray={251} strokeDashoffset={251 - (251 * timerPct) / 100}
                                    stroke={timeLeft > 30 ? '#34d399' : timeLeft > 10 ? '#fbbf24' : '#ef4444'}
                                    style={{ filter: `drop-shadow(0 0 8px ${timeLeft > 30 ? 'rgba(52,211,153,0.5)' : timeLeft > 10 ? 'rgba(251,191,36,0.5)' : 'rgba(239,68,68,0.5)'})` }}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className={`text-lg sm:text-xl font-bold font-mono ${timeLeft > 10 ? 'text-white' : 'text-red-400'}`}>
                                    {timeLeft}
                                </span>
                                <span className="text-white/30 text-[8px] uppercase tracking-wider">sec</span>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Progress bar */}
                <div className="max-w-3xl mx-auto mt-3">
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden backdrop-blur-sm">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className={`h-full bg-gradient-to-r ${domainColor.gradient} rounded-full`}
                            style={{ boxShadow: '0 0 20px rgba(139,92,246,0.5)' }}
                        />
                    </div>
                </div>
            </div>

            {/* Question Card */}
            <main className="relative z-10 flex-grow flex items-center justify-center px-4 sm:px-8 py-4 sm:py-8">
                <div className="w-full max-w-3xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentQuestion.id}
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -30, scale: 0.95 }}
                            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="relative rounded-3xl overflow-hidden"
                            style={{
                                background: 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
                                backdropFilter: 'blur(40px)',
                                WebkitBackdropFilter: 'blur(40px)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                boxShadow: '0 25px 50px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
                            }}
                        >
                            {/* Top accent line */}
                            <div className={`h-1 w-full bg-gradient-to-r ${domainColor.gradient}`}
                                style={{ boxShadow: `0 0 20px rgba(139,92,246,0.3)` }}
                            />

                            <div className="p-6 sm:p-10">
                                {/* Category + Difficulty */}
                                <div className="flex items-center justify-center gap-3 mb-6">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest"
                                        style={{
                                            background: 'rgba(255,255,255,0.08)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            color: 'rgba(255,255,255,0.8)',
                                        }}
                                    >
                                        <span className="material-icons text-xs sm:text-sm" style={{ color: 'rgba(139,92,246,0.8)' }}>
                                            {currentQuestion.categoryIcon}
                                        </span>
                                        {currentQuestion.category}
                                    </span>
                                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${currentQuestion.difficulty === 'easy' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                                            currentQuestion.difficulty === 'medium' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                                                'bg-red-500/20 text-red-300 border border-red-500/30'
                                        }`}>
                                        {currentQuestion.difficulty}
                                    </span>
                                </div>

                                {/* Question */}
                                <h2 className="text-center font-display text-xl sm:text-2xl md:text-3xl text-white font-bold leading-snug mb-3">
                                    {currentQuestion.title}
                                </h2>
                                <p className="text-center text-white/40 text-sm sm:text-lg font-mono mb-8 max-w-lg mx-auto">
                                    {currentQuestion.description}
                                </p>

                                {/* Options Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {currentQuestion.options.map((option, index) => {
                                        const isSelected = selectedOption === option.id;
                                        const isCorrect = option.id === currentQuestion.correctOptionId;
                                        const showResult = selectedOption !== null;
                                        const letters = ['A', 'B', 'C', 'D'];

                                        return (
                                            <motion.button
                                                key={option.id}
                                                initial={{ opacity: 0, y: 15 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.1 + index * 0.06 }}
                                                onClick={() => handleSelect(option.id)}
                                                disabled={selectedOption !== null}
                                                className="relative group text-left overflow-hidden rounded-2xl transition-all duration-300"
                                                style={{
                                                    background: showResult
                                                        ? isCorrect
                                                            ? 'linear-gradient(135deg, rgba(16,185,129,0.25) 0%, rgba(16,185,129,0.1) 100%)'
                                                            : isSelected
                                                                ? 'linear-gradient(135deg, rgba(239,68,68,0.25) 0%, rgba(239,68,68,0.1) 100%)'
                                                                : 'rgba(255,255,255,0.03)'
                                                        : 'rgba(255,255,255,0.05)',
                                                    border: showResult
                                                        ? isCorrect
                                                            ? '1px solid rgba(16,185,129,0.5)'
                                                            : isSelected
                                                                ? '1px solid rgba(239,68,68,0.5)'
                                                                : '1px solid rgba(255,255,255,0.05)'
                                                        : '1px solid rgba(255,255,255,0.08)',
                                                    boxShadow: showResult && (isCorrect || isSelected)
                                                        ? isCorrect
                                                            ? '0 0 30px rgba(16,185,129,0.2), inset 0 1px 0 rgba(16,185,129,0.2)'
                                                            : '0 0 30px rgba(239,68,68,0.2), inset 0 1px 0 rgba(239,68,68,0.2)'
                                                        : 'inset 0 1px 0 rgba(255,255,255,0.05)',
                                                }}
                                                whileHover={!showResult ? {
                                                    scale: 1.02,
                                                    transition: { duration: 0.2 }
                                                } : undefined}
                                                whileTap={!showResult ? { scale: 0.98 } : undefined}
                                            >
                                                {/* Hover glow */}
                                                {!showResult && (
                                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                                        style={{
                                                            background: `linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(59,130,246,0.1) 100%)`,
                                                            border: '1px solid rgba(139,92,246,0.2)',
                                                            borderRadius: 'inherit',
                                                        }}
                                                    />
                                                )}

                                                <div className="relative p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
                                                    {/* Letter badge */}
                                                    <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all duration-300 ${showResult
                                                            ? isCorrect
                                                                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                                                                : isSelected
                                                                    ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                                                                    : 'bg-white/5 text-white/20'
                                                            : 'bg-white/5 text-white/60 group-hover:bg-violet-500/20 group-hover:text-violet-300'
                                                        }`}>
                                                        {showResult ? (
                                                            isCorrect ? <span className="material-icons text-lg">check</span> :
                                                                isSelected ? <span className="material-icons text-lg">close</span> :
                                                                    letters[index]
                                                        ) : letters[index]}
                                                    </div>

                                                    <span className={`text-sm sm:text-base font-semibold transition-colors duration-300 ${showResult
                                                            ? isCorrect ? 'text-emerald-300' :
                                                                isSelected ? 'text-red-300' : 'text-white/20'
                                                            : 'text-white/80 group-hover:text-white'
                                                        }`}>
                                                        {option.label}
                                                    </span>
                                                </div>
                                            </motion.button>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 py-4 text-center">
                <p className="text-white/15 text-[10px] px-4 font-medium tracking-wider">
                    © {new Date().getFullYear()} Sattva · Beta IQ Assessment · Inspired by NIMHANS
                </p>
            </footer>
        </div>
    );
}
