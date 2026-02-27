import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useIQTest } from '../context/IQTestContext';
import { IQ_DOMAIN_COLORS, getQuestionText, getOptionsForQuestion } from '../lib/iqQuestions';
import type { IQLanguage } from '../lib/iqTypes';
import VideoLoadingScreen from '../components/ui/VideoLoadingScreen';

const MIN_QUESTIONS_TO_FINISH = 5;

const LANGUAGES: { code: IQLanguage; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
    { code: 'kn', label: 'ಕನ್ನಡ', flag: '🇮🇳' },
];

const UI_TRANSLATIONS: Record<IQLanguage, {
    loading: string;
    preparing: string;
    calculating: string;
    question: string;
    sec: string;
    finish: string;
    streak: string;
    accuracy: string;
    minQuestions: string;
}> = {
    en: { loading: 'Loading questions...', preparing: 'Preparing your cognitive assessment...', calculating: 'Calculating your IQ score...', question: 'Question', sec: 'sec', finish: 'Finish Test', streak: 'Streak', accuracy: 'Accuracy', minQuestions: `Answer at least ${MIN_QUESTIONS_TO_FINISH} questions` },
    hi: { loading: 'प्रश्न लोड हो रहे हैं...', preparing: 'आपका संज्ञानात्मक मूल्यांकन तैयार हो रहा है...', calculating: 'आपका IQ स्कोर गिना जा रहा है...', question: 'प्रश्न', sec: 'सेकंड', finish: 'परीक्षा समाप्त', streak: 'लय', accuracy: 'सटीकता', minQuestions: `कम से कम ${MIN_QUESTIONS_TO_FINISH} प्रश्नों के उत्तर दें` },
    kn: { loading: 'ಪ್ರಶ್ನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...', preparing: 'ನಿಮ್ಮ ಅರಿವಿನ ಮೌಲ್ಯಮಾಪನವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...', calculating: 'ನಿಮ್ಮ IQ ಸ್ಕೋರ್ ಲೆಕ್ಕಹಾಕಲಾಗುತ್ತಿದೆ...', question: 'ಪ್ರಶ್ನೆ', sec: 'ಸೆಕೆಂಡುಗಳು', finish: 'ಪರೀಕ್ಷೆ ಮುಗಿಸಿ', streak: 'ಸರಣಿ', accuracy: 'ನಿಖರತೆ', minQuestions: `ಕನಿಷ್ಠ ${MIN_QUESTIONS_TO_FINISH} ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ` }
};

export default function IQTest() {
    const navigate = useNavigate();
    const { state, currentQuestion, startTest, answerQuestion, nextQuestion, completeTest } = useIQTest();

    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [timeLeft, setTimeLeft] = useState(60);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [showLoading, setShowLoading] = useState(true);
    const [lang, setLang] = useState<IQLanguage>('en');
    const [showLangMenu, setShowLangMenu] = useState(false);
    const [showFinishConfirm, setShowFinishConfirm] = useState(false);

    const canFinish = state.answers.length >= MIN_QUESTIONS_TO_FINISH;
    const correctCount = state.answers.filter(a => a.isCorrect).length;
    const accuracyPct = state.answers.length > 0 ? Math.round((correctCount / state.answers.length) * 100) : 0;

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

    const handleSelect = (optionIndex: number) => {
        if (!currentQuestion || selectedOption !== null) return;
        setSelectedOption(optionIndex);
        const isCorrect = optionIndex === currentQuestion.correctOptionIndex;
        answerQuestion(currentQuestion.id, optionIndex, isCorrect, currentQuestion.timeLimit - timeLeft, false);
        setTimeout(() => nextQuestion(), 600);
    };

    const handleFinish = async () => {
        setShowFinishConfirm(false);
        await completeTest();
    };

    const t = UI_TRANSLATIONS[lang];

    if (showLoading || isTransitioning) {
        return <VideoLoadingScreen message={isTransitioning ? t.calculating : t.preparing} />;
    }
    if (!currentQuestion) return <VideoLoadingScreen message={t.loading} />;

    const domainColor = IQ_DOMAIN_COLORS[currentQuestion.domain];
    const timerPct = (timeLeft / currentQuestion.timeLimit) * 100;
    const questionText = getQuestionText(currentQuestion, lang);
    const options = getOptionsForQuestion(currentQuestion, lang);
    const currentLang = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];

    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col"
            style={{
                background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1035 30%, #0d1b2a 60%, #162447 100%)',
            }}
        >
            {/* Animated background orbs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    className="absolute w-[600px] h-[600px] rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)', top: '-15%', right: '-10%' }}
                    animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute w-[500px] h-[500px] rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)', bottom: '-10%', left: '-8%' }}
                    animate={{ x: [0, -20, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute w-[350px] h-[350px] rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)', top: '40%', left: '30%' }}
                    animate={{ x: [0, 40, 0], y: [0, -40, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Grid pattern */}
                <div className="absolute inset-0 opacity-[0.02]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
                />
            </div>

            {/* Top bar */}
            <div className="relative z-20 px-4 sm:px-8 pt-5 sm:pt-7 pb-2">
                <div className="max-w-3xl mx-auto flex items-center justify-between">
                    {/* Left - Question number + Stats */}
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${domainColor.gradient}`} />
                            <span className="text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em]">
                                {currentQuestion.category}
                            </span>
                        </div>
                        <div className="flex items-baseline gap-3">
                            <span className="text-white text-2xl sm:text-3xl font-display font-bold">
                                #{currentQuestion.number}
                            </span>
                            {/* Live stats */}
                            <div className="flex items-center gap-2">
                                {state.streak > 0 && (
                                    <motion.span
                                        key={state.streak}
                                        initial={{ scale: 1.5, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full"
                                        style={{
                                            background: 'linear-gradient(135deg, rgba(251,191,36,0.2), rgba(245,158,11,0.1))',
                                            color: 'rgba(251,191,36,0.9)',
                                            border: '1px solid rgba(251,191,36,0.2)',
                                        }}
                                    >
                                        🔥 {state.streak}
                                    </motion.span>
                                )}
                                {state.answers.length > 0 && (
                                    <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full"
                                        style={{
                                            background: 'linear-gradient(135deg, rgba(52,211,153,0.15), rgba(16,185,129,0.08))',
                                            color: accuracyPct >= 70 ? 'rgba(52,211,153,0.9)' : accuracyPct >= 40 ? 'rgba(251,191,36,0.9)' : 'rgba(239,68,68,0.9)',
                                            border: '1px solid rgba(52,211,153,0.15)',
                                        }}
                                    >
                                        {accuracyPct}%
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Center - Language + Finish */}
                    <div className="flex items-center gap-2">
                        {/* Language Switcher */}
                        <div className="relative">
                            <button
                                onClick={() => setShowLangMenu(!showLangMenu)}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 hover:scale-105"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
                                    backdropFilter: 'blur(20px)',
                                    WebkitBackdropFilter: 'blur(20px)',
                                    border: '1px solid rgba(255,255,255,0.12)',
                                    boxShadow: '0 4px 16px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.08)',
                                    color: 'rgba(255,255,255,0.7)',
                                }}
                            >
                                <span className="text-sm">{currentLang.flag}</span>
                                <span className="hidden sm:inline">{currentLang.label}</span>
                                <span className="material-icons text-xs text-white/40" style={{ fontSize: '14px' }}>
                                    {showLangMenu ? 'expand_less' : 'expand_more'}
                                </span>
                            </button>
                            <AnimatePresence>
                                {showLangMenu && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute top-full mt-2 right-0 z-50 rounded-xl overflow-hidden min-w-[140px]"
                                        style={{
                                            background: 'linear-gradient(145deg, rgba(30,20,60,0.95) 0%, rgba(15,10,35,0.98) 100%)',
                                            backdropFilter: 'blur(40px)',
                                            WebkitBackdropFilter: 'blur(40px)',
                                            border: '1px solid rgba(255,255,255,0.12)',
                                            boxShadow: '0 12px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
                                        }}
                                    >
                                        {LANGUAGES.map((l) => (
                                            <button
                                                key={l.code}
                                                onClick={() => { setLang(l.code); setShowLangMenu(false); }}
                                                className={`w-full px-4 py-2.5 text-left text-xs font-medium flex items-center gap-2 transition-all duration-200 ${lang === l.code ? 'text-violet-300' : 'text-white/50 hover:text-white/80 hover:bg-white/5'}`}
                                            >
                                                <span className="text-sm">{l.flag}</span>
                                                {l.label}
                                                {lang === l.code && <span className="material-icons text-violet-400 ml-auto" style={{ fontSize: '14px' }}>check</span>}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Finish Test Button */}
                        <button
                            onClick={() => canFinish ? setShowFinishConfirm(true) : null}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 ${canFinish ? 'hover:scale-105' : 'opacity-40 cursor-not-allowed'}`}
                            style={{
                                background: canFinish
                                    ? 'linear-gradient(135deg, rgba(139,92,246,0.25) 0%, rgba(99,102,241,0.15) 100%)'
                                    : 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                                border: canFinish
                                    ? '1px solid rgba(139,92,246,0.4)'
                                    : '1px solid rgba(255,255,255,0.08)',
                                color: canFinish ? 'rgba(196,181,253,0.95)' : 'rgba(255,255,255,0.3)',
                                backdropFilter: 'blur(20px)',
                            }}
                            title={canFinish ? t.finish : t.minQuestions}
                        >
                            <span className="material-icons" style={{ fontSize: '14px' }}>flag</span>
                            <span className="hidden sm:inline">{t.finish}</span>
                        </button>
                    </div>

                    {/* Right - Timer */}
                    <div className="relative">
                        <motion.div
                            animate={timeLeft <= 10 ? { scale: [1, 1.08, 1] } : {}}
                            transition={{ duration: 0.6, repeat: timeLeft <= 10 ? Infinity : 0 }}
                            className="relative"
                        >
                            <svg className="w-16 h-16 sm:w-20 sm:h-20 -rotate-90" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
                                <motion.circle
                                    cx="50" cy="50" r="40" fill="none" strokeWidth="4" strokeLinecap="round"
                                    strokeDasharray={251} strokeDashoffset={251 - (251 * timerPct) / 100}
                                    stroke={timeLeft > 30 ? '#34d399' : timeLeft > 10 ? '#fbbf24' : '#ef4444'}
                                    style={{ filter: `drop-shadow(0 0 10px ${timeLeft > 30 ? 'rgba(52,211,153,0.4)' : timeLeft > 10 ? 'rgba(251,191,36,0.4)' : 'rgba(239,68,68,0.4)'})` }}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className={`text-lg sm:text-xl font-bold font-mono ${timeLeft > 10 ? 'text-white' : 'text-red-400'}`}>
                                    {timeLeft}
                                </span>
                                <span className="text-white/25 text-[7px] uppercase tracking-wider">{t.sec}</span>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Infinite indicator bar */}
                <div className="max-w-3xl mx-auto mt-3">
                    <div className="h-[3px] w-full rounded-full overflow-hidden"
                        style={{ background: 'rgba(255,255,255,0.04)' }}
                    >
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                            className={`h-full bg-gradient-to-r ${domainColor.gradient} rounded-full`}
                            style={{ boxShadow: '0 0 20px rgba(139,92,246,0.4)', opacity: 0.3 }}
                        />
                    </div>
                    <div className="flex justify-between items-center mt-1">
                        <span className="text-white/20 text-[9px] font-medium tracking-wider">
                            ∞ INFINITE MODE
                        </span>
                        <span className="text-white/20 text-[9px] font-medium">
                            {state.answers.length} answered
                        </span>
                    </div>
                </div>
            </div>

            {/* Question Card — Liquid Glass */}
            <main className="relative z-10 flex-grow flex items-center justify-center px-4 sm:px-8 py-4 sm:py-8">
                <div className="w-full max-w-3xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentQuestion.id}
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -30, scale: 0.95 }}
                            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="relative rounded-[28px] overflow-hidden"
                            style={{
                                background: 'linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.04) 100%)',
                                backdropFilter: 'blur(60px) saturate(1.5)',
                                WebkitBackdropFilter: 'blur(60px) saturate(1.5)',
                                border: '1px solid rgba(255,255,255,0.12)',
                                boxShadow: '0 32px 64px rgba(0,0,0,0.4), 0 0 0 0.5px rgba(255,255,255,0.08) inset, 0 1px 0 rgba(255,255,255,0.1) inset',
                            }}
                        >
                            {/* Top accent — liquid gradient line */}
                            <div className={`h-[2px] w-full bg-gradient-to-r ${domainColor.gradient}`}
                                style={{ boxShadow: `0 0 20px rgba(139,92,246,0.3)` }}
                            />

                            <div className="p-6 sm:p-10">
                                {/* Category + Difficulty */}
                                <div className="flex items-center justify-center gap-3 mb-6">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest"
                                        style={{
                                            background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                                            border: '1px solid rgba(255,255,255,0.08)',
                                            color: 'rgba(255,255,255,0.7)',
                                            backdropFilter: 'blur(10px)',
                                        }}
                                    >
                                        <span className="material-icons text-xs sm:text-sm" style={{ color: 'rgba(139,92,246,0.8)' }}>
                                            {currentQuestion.categoryIcon}
                                        </span>
                                        {currentQuestion.category}
                                    </span>
                                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${currentQuestion.difficulty === 'easy' ? 'bg-emerald-500/15 text-emerald-300/80 border border-emerald-500/20' :
                                        currentQuestion.difficulty === 'medium' ? 'bg-amber-500/15 text-amber-300/80 border border-amber-500/20' :
                                            'bg-red-500/15 text-red-300/80 border border-red-500/20'
                                        }`}>
                                        {currentQuestion.difficulty}
                                    </span>
                                </div>

                                {/* Question */}
                                <h2 className="text-center font-display text-xl sm:text-2xl md:text-3xl text-white font-bold leading-snug mb-3">
                                    {questionText.title}
                                </h2>
                                <p className="text-center text-white/35 text-sm sm:text-lg font-mono mb-8 max-w-lg mx-auto">
                                    {questionText.description}
                                </p>

                                {/* Options Grid — Liquid Glass */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {options.map((option, index) => {
                                        const isSelected = selectedOption === option.index;
                                        const letters = ['A', 'B', 'C', 'D'];

                                        return (
                                            <motion.button
                                                key={option.id}
                                                initial={{ opacity: 0, y: 15 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.1 + index * 0.06 }}
                                                onClick={() => handleSelect(option.index)}
                                                disabled={selectedOption !== null}
                                                className="relative group text-left overflow-hidden rounded-2xl transition-all duration-300"
                                                style={{
                                                    background: isSelected
                                                        ? 'linear-gradient(135deg, rgba(139,92,246,0.2) 0%, rgba(99,102,241,0.12) 100%)'
                                                        : 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
                                                    border: isSelected
                                                        ? '1px solid rgba(139,92,246,0.4)'
                                                        : '1px solid rgba(255,255,255,0.06)',
                                                    backdropFilter: 'blur(20px)',
                                                    WebkitBackdropFilter: 'blur(20px)',
                                                    boxShadow: isSelected
                                                        ? '0 0 30px rgba(139,92,246,0.15), inset 0 1px 0 rgba(139,92,246,0.15)'
                                                        : 'inset 0 1px 0 rgba(255,255,255,0.04)',
                                                }}
                                                whileHover={selectedOption === null ? {
                                                    scale: 1.02,
                                                    transition: { duration: 0.2 }
                                                } : undefined}
                                                whileTap={selectedOption === null ? { scale: 0.98 } : undefined}
                                            >
                                                {/* Hover glow — liquid glass effect */}
                                                {selectedOption === null && (
                                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                                        style={{
                                                            background: 'linear-gradient(135deg, rgba(139,92,246,0.12) 0%, rgba(59,130,246,0.08) 100%)',
                                                            border: '1px solid rgba(139,92,246,0.15)',
                                                            borderRadius: 'inherit',
                                                        }}
                                                    />
                                                )}

                                                <div className="relative p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
                                                    <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all duration-300 ${isSelected
                                                        ? 'bg-violet-500/30 text-violet-200'
                                                        : 'text-white/50 group-hover:text-violet-300'
                                                        }`}
                                                        style={{
                                                            background: isSelected
                                                                ? 'linear-gradient(135deg, rgba(139,92,246,0.3) 0%, rgba(99,102,241,0.2) 100%)'
                                                                : 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                                                            border: `1px solid ${isSelected ? 'rgba(139,92,246,0.3)' : 'rgba(255,255,255,0.06)'}`,
                                                        }}
                                                    >
                                                        {isSelected ? <span className="material-icons text-lg">check</span> : letters[index]}
                                                    </div>

                                                    <span className={`text-sm sm:text-base font-semibold transition-colors duration-300 ${isSelected
                                                        ? 'text-violet-200'
                                                        : 'text-white/70 group-hover:text-white/90'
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
                <p className="text-white/10 text-[10px] px-4 font-medium tracking-wider">
                    © {new Date().getFullYear()} Sattva · ∞ Infinite IQ Assessment · Inspired by NIMHANS
                </p>
            </footer>

            {/* Click outside to close language menu */}
            {showLangMenu && (
                <div className="fixed inset-0 z-30" onClick={() => setShowLangMenu(false)} />
            )}

            {/* Finish Confirmation Modal */}
            <AnimatePresence>
                {showFinishConfirm && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center px-4"
                        style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
                        onClick={() => setShowFinishConfirm(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="max-w-sm w-full rounded-3xl p-8 text-center"
                            style={{
                                background: 'linear-gradient(145deg, rgba(30,20,60,0.95) 0%, rgba(15,10,35,0.98) 100%)',
                                border: '1px solid rgba(255,255,255,0.15)',
                                boxShadow: '0 32px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
                            }}
                        >
                            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                                style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(99,102,241,0.1))', border: '1px solid rgba(139,92,246,0.3)' }}
                            >
                                <span className="material-icons text-3xl text-violet-300">flag</span>
                            </div>
                            <h3 className="text-white text-xl font-bold mb-2">{t.finish}?</h3>
                            <p className="text-white/50 text-sm mb-6">
                                {state.answers.length} questions answered · {accuracyPct}% accuracy · 🔥 Best streak: {state.bestStreak}
                            </p>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowFinishConfirm(false)}
                                    className="flex-1 py-3 rounded-xl text-sm font-semibold text-white/60 transition-all hover:text-white/80"
                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                                >
                                    Keep Going
                                </button>
                                <button
                                    onClick={handleFinish}
                                    className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition-all hover:scale-105"
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(139,92,246,0.6) 0%, rgba(99,102,241,0.4) 100%)',
                                        border: '1px solid rgba(139,92,246,0.5)',
                                        boxShadow: '0 4px 16px rgba(139,92,246,0.3)',
                                    }}
                                >
                                    {t.finish}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
