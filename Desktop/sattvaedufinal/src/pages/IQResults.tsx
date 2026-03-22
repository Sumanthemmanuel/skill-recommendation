import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useIQTest } from '../context/IQTestContext';
import { IQ_DOMAIN_ICONS, IQ_DOMAIN_COLORS, TOTAL_QUESTION_BANK, getQuestionText, getOptionsForQuestion } from '../lib/iqQuestions';
import type { IQLanguage } from '../lib/iqTypes';

const LANGUAGES: { code: IQLanguage; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
    { code: 'kn', label: 'ಕನ್ನಡ', flag: '🇮🇳' },
];

export default function IQResults() {
    const navigate = useNavigate();
    const { state, resetTest } = useIQTest();
    const result = state.result;
    const [reviewLang, setReviewLang] = useState<IQLanguage>('en');
    const [showMistakesOnly, setShowMistakesOnly] = useState(true);
    const [showReview, setShowReview] = useState(false);

    useEffect(() => {
        if (!result) navigate('/iq-disclaimer');
    }, [result, navigate]);

    if (!result) return null;

    const getScoreColor = (s: number) =>
        s >= 130 ? '#fbbf24' : s >= 110 ? '#34d399' : s >= 90 ? '#818cf8' : '#fb923c';
    const getScoreGlow = (s: number) =>
        s >= 130 ? 'rgba(251,191,36,0.3)' : s >= 110 ? 'rgba(52,211,153,0.3)' : s >= 90 ? 'rgba(129,140,248,0.3)' : 'rgba(251,146,60,0.3)';

    const handleRetake = () => {
        resetTest();
        sessionStorage.removeItem('iqDisclaimerAccepted');
        navigate('/iq-disclaimer');
    };

    const scoreColor = getScoreColor(result.iqScore);
    const scoreGlow = getScoreGlow(result.iqScore);

    // Build review data
    const reviewItems = state.questions.map((q, idx) => {
        const answer = state.answers[idx];
        const selectedIdx = answer?.selectedOptionId !== null && answer?.selectedOptionId !== undefined ? parseInt(answer.selectedOptionId) : null;
        return { question: q, answer, selectedIdx, isCorrect: answer?.isCorrect ?? false, timedOut: answer?.timedOut ?? false };
    });
    const filteredReview = showMistakesOnly ? reviewItems.filter(r => !r.isCorrect) : reviewItems;

    // Liquid glass card style
    const glassCard = {
        background: 'linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.04) 100%)',
        backdropFilter: 'blur(60px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(60px) saturate(1.5)',
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 25px 50px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
    };

    return (
        <div className="min-h-screen relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1035 30%, #0d1b2a 60%, #162447 100%)' }}
        >
            {/* Animated background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <motion.div className="absolute w-[600px] h-[600px] rounded-full"
                    style={{ background: `radial-gradient(circle, ${scoreGlow} 0%, transparent 70%)`, top: '-15%', right: '-15%' }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div className="absolute w-[400px] h-[400px] rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)', bottom: '-5%', left: '-5%' }}
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <div className="absolute inset-0 opacity-[0.02]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
                />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-4 py-8 sm:py-12">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] mb-4"
                        style={{ ...glassCard, color: 'rgba(255,255,255,0.7)' }}>
                        <span className="material-icons text-sm" style={{ color: scoreColor }}>psychology</span>
                        Cognitive Profile
                    </span>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Your IQ Results</h1>
                </motion.div>

                {/* Score Card — Liquid Glass */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}
                    className="rounded-[28px] overflow-hidden mb-6"
                    style={{ ...glassCard, boxShadow: `0 25px 50px rgba(0,0,0,0.4), 0 0 80px ${scoreGlow}` }}
                >
                    <div className="h-[2px] w-full" style={{ background: `linear-gradient(90deg, ${scoreColor}, rgba(139,92,246,0.8))` }} />
                    <div className="p-8 sm:p-12 text-center">
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                            className="relative mx-auto w-44 h-44 sm:w-52 sm:h-52 mb-6">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                                <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="5" />
                                <motion.circle cx="100" cy="100" r="85" fill="none" strokeWidth="5" strokeLinecap="round"
                                    strokeDasharray={534}
                                    initial={{ strokeDashoffset: 534 }}
                                    animate={{ strokeDashoffset: 534 - (534 * Math.min(result.iqScore, 145)) / 145 }}
                                    transition={{ delay: 0.8, duration: 1.5, ease: 'easeOut' }}
                                    stroke={scoreColor}
                                    style={{ filter: `drop-shadow(0 0 12px ${scoreGlow})` }}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
                                    className="text-5xl sm:text-6xl font-bold font-display text-white"
                                    style={{ textShadow: `0 0 40px ${scoreGlow}` }}>
                                    {result.iqScore}
                                </motion.span>
                                <span className="text-white/25 text-[10px] font-bold uppercase tracking-[0.2em]">IQ Score</span>
                            </div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
                            <span className="inline-block px-6 py-2.5 rounded-full font-bold text-sm uppercase tracking-wider mb-3"
                                style={{
                                    background: `linear-gradient(135deg, ${scoreColor}25 0%, ${scoreColor}10 100%)`,
                                    border: `1px solid ${scoreColor}40`,
                                    color: scoreColor,
                                    boxShadow: `0 0 30px ${scoreGlow}`,
                                }}>
                                {result.classification}
                            </span>
                            <p className="text-white/25 text-sm">
                                Top {(100 - result.percentile).toFixed(1)}% · {result.percentile}th Percentile
                            </p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                    className="grid grid-cols-3 gap-3 mb-6">
                    {[
                        { icon: 'check_circle', label: 'Correct', value: `${result.totalCorrect}/${result.totalQuestions}`, color: '#34d399' },
                        { icon: 'percent', label: 'Accuracy', value: `${result.accuracy}%`, color: '#818cf8' },
                        { icon: 'timer', label: 'Avg Time', value: `${result.avgTimePerQuestion}s`, color: '#f472b6' },
                    ].map((stat) => (
                        <div key={stat.label} className="rounded-2xl p-4 text-center" style={glassCard}>
                            <span className="material-icons text-2xl mb-1 block" style={{ color: stat.color }}>{stat.icon}</span>
                            <span className="text-xl font-bold text-white block">{stat.value}</span>
                            <span className="text-white/25 text-[10px] uppercase tracking-wider font-bold">{stat.label}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Domain Breakdown */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
                    className="rounded-[28px] p-6 sm:p-8 mb-6" style={glassCard}>
                    <h3 className="font-bold text-lg text-white mb-6 flex items-center gap-2">
                        <span className="material-icons" style={{ color: '#818cf8' }}>insights</span>
                        Domain Breakdown
                    </h3>
                    <div className="space-y-5">
                        {result.domainScores.map((domain, index) => {
                            const domainStyle = IQ_DOMAIN_COLORS[domain.domain];
                            return (
                                <motion.div key={domain.domain}
                                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1.2 + index * 0.1 }}>
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${domainStyle.gradient} flex items-center justify-center`}>
                                                <span className="material-icons text-white text-sm">{IQ_DOMAIN_ICONS[domain.domain]}</span>
                                            </div>
                                            <span className="text-sm font-semibold text-white/70">{domain.label}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-white/25 text-xs">{domain.avgTime}s</span>
                                            <span className="text-sm font-bold" style={{
                                                color: domain.percentage >= 67 ? '#34d399' : domain.percentage >= 34 ? '#fbbf24' : '#ef4444'
                                            }}>
                                                {domain.correct}/{domain.total}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${domain.percentage}%` }}
                                            transition={{ delay: 1.4 + index * 0.1, duration: 0.8, ease: 'easeOut' }}
                                            className={`h-full rounded-full bg-gradient-to-r ${domainStyle.gradient}`}
                                            style={{ boxShadow: `0 0 10px rgba(139,92,246,0.3)` }}
                                        />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Review Your Answers */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }}>
                    <button
                        onClick={() => setShowReview(!showReview)}
                        className="w-full rounded-[28px] p-5 mb-4 flex items-center justify-between transition-all duration-300 hover:scale-[1.01]"
                        style={glassCard}
                    >
                        <div className="flex items-center gap-3">
                            <span className="material-icons text-violet-400">rate_review</span>
                            <span className="text-white font-bold">Review Your Answers</span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/15 text-red-300 border border-red-500/20">
                                {reviewItems.filter(r => !r.isCorrect).length} mistakes
                            </span>
                        </div>
                        <span className="material-icons text-white/30">{showReview ? 'expand_less' : 'expand_more'}</span>
                    </button>

                    <AnimatePresence>
                        {showReview && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden mb-6"
                            >
                                {/* Review controls */}
                                <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => setShowMistakesOnly(true)}
                                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${showMistakesOnly ? 'text-red-300' : 'text-white/40 hover:text-white/70'}`}
                                            style={showMistakesOnly ? { background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)' } : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                                        >
                                            Mistakes Only
                                        </button>
                                        <button
                                            onClick={() => setShowMistakesOnly(false)}
                                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${!showMistakesOnly ? 'text-violet-300' : 'text-white/40 hover:text-white/70'}`}
                                            style={!showMistakesOnly ? { background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)' } : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                                        >
                                            All Questions
                                        </button>
                                    </div>
                                    {/* Language switcher for review */}
                                    <div className="flex items-center gap-1">
                                        {LANGUAGES.map(l => (
                                            <button
                                                key={l.code}
                                                onClick={() => setReviewLang(l.code)}
                                                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${reviewLang === l.code ? 'text-violet-300' : 'text-white/30 hover:text-white/60'}`}
                                                style={reviewLang === l.code ? { background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.25)' } : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
                                            >
                                                {l.flag} {l.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Review cards */}
                                <div className="space-y-3">
                                    {filteredReview.map((item, idx) => {
                                        const text = getQuestionText(item.question, reviewLang);
                                        const opts = getOptionsForQuestion(item.question, reviewLang);
                                        return (
                                            <motion.div
                                                key={item.question.id}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: idx * 0.05 }}
                                                className="rounded-2xl overflow-hidden"
                                                style={{
                                                    ...glassCard,
                                                    borderColor: item.isCorrect ? 'rgba(52,211,153,0.15)' : 'rgba(239,68,68,0.15)',
                                                }}
                                            >
                                                <div className={`h-[2px] w-full ${item.isCorrect ? 'bg-emerald-500/40' : 'bg-red-500/40'}`} />
                                                <div className="p-4 sm:p-5">
                                                    <div className="flex items-start justify-between mb-3">
                                                        <div className="flex items-center gap-2">
                                                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${item.isCorrect ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
                                                                {item.isCorrect ? '✓' : '✗'}
                                                            </span>
                                                            <span className="text-white/40 text-xs font-medium">Q{state.questions.indexOf(item.question) + 1}</span>
                                                            <span className="text-white/20 text-[10px]">·</span>
                                                            <span className="text-white/30 text-[10px] uppercase tracking-wider">{item.question.category}</span>
                                                        </div>
                                                        <span className="text-white/20 text-[10px]">{item.answer?.timeTaken ?? 0}s</span>
                                                    </div>

                                                    <h4 className="text-white/90 text-sm font-semibold mb-1">{text.title}</h4>
                                                    <p className="text-white/30 text-xs font-mono mb-3">{text.description}</p>

                                                    <div className="grid grid-cols-2 gap-2">
                                                        {opts.map((opt) => {
                                                            const isCorrectOpt = opt.index === item.question.correctOptionIndex;
                                                            const isUserChoice = item.selectedIdx === opt.index;
                                                            return (
                                                                <div
                                                                    key={opt.id}
                                                                    className="px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-2"
                                                                    style={{
                                                                        background: isCorrectOpt
                                                                            ? 'rgba(52,211,153,0.1)'
                                                                            : isUserChoice && !isCorrectOpt
                                                                                ? 'rgba(239,68,68,0.1)'
                                                                                : 'rgba(255,255,255,0.03)',
                                                                        border: isCorrectOpt
                                                                            ? '1px solid rgba(52,211,153,0.3)'
                                                                            : isUserChoice && !isCorrectOpt
                                                                                ? '1px solid rgba(239,68,68,0.3)'
                                                                                : '1px solid rgba(255,255,255,0.05)',
                                                                        color: isCorrectOpt
                                                                            ? 'rgba(52,211,153,0.9)'
                                                                            : isUserChoice && !isCorrectOpt
                                                                                ? 'rgba(239,68,68,0.9)'
                                                                                : 'rgba(255,255,255,0.35)',
                                                                    }}
                                                                >
                                                                    {isCorrectOpt && <span className="material-icons text-emerald-400" style={{ fontSize: '12px' }}>check_circle</span>}
                                                                    {isUserChoice && !isCorrectOpt && <span className="material-icons text-red-400" style={{ fontSize: '12px' }}>cancel</span>}
                                                                    {opt.label}
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                    {item.timedOut && (
                                                        <div className="mt-2 text-amber-400/50 text-[10px] flex items-center gap-1">
                                                            <span className="material-icons" style={{ fontSize: '12px' }}>timer_off</span>
                                                            Timed out
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                    {filteredReview.length === 0 && (
                                        <div className="text-center py-8 text-white/30 text-sm">
                                            <span className="material-icons text-3xl text-emerald-400/30 block mb-2">celebration</span>
                                            No mistakes! Perfect score on all questions.
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Disclaimer */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
                    className="rounded-2xl p-4 mb-6"
                    style={{ background: 'rgba(251,191,36,0.06)', border: '1px solid rgba(251,191,36,0.12)' }}>
                    <div className="flex items-start gap-3">
                        <span className="material-icons text-amber-400/60 text-base mt-0.5">info</span>
                        <p className="text-xs text-amber-200/50">
                            <strong className="text-amber-200/70">Beta Assessment</strong> · Drawn from a bank of {TOTAL_QUESTION_BANK}+ questions. Inspired by NIMHANS cognitive frameworks. Results are indicative only.
                        </p>
                    </div>
                </motion.div>

                {/* Actions */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }}
                    className="flex flex-col sm:flex-row gap-3">
                    <Link to="/"
                        className="flex-1 px-6 py-3.5 rounded-full text-center text-sm font-semibold text-white/50 transition-all hover:text-white/80 hover:scale-[1.01]"
                        style={{ ...glassCard, boxShadow: '0 4px 16px rgba(0,0,0,0.2)' }}>
                        ← Back to Home
                    </Link>
                    <button onClick={handleRetake}
                        className="flex-1 px-6 py-3.5 rounded-full text-sm font-bold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                        style={{
                            background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                            boxShadow: '0 8px 30px rgba(139,92,246,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
                        }}>
                        <span className="material-icons text-base">replay</span>
                        Retake Assessment
                    </button>
                </motion.div>

                <div className="mt-8 text-center">
                    <p className="text-white/8 text-[10px] tracking-wider">
                        © {new Date().getFullYear()} Sattva · Beta IQ Assessment · Results saved
                    </p>
                </div>
            </div>
        </div>
    );
}
