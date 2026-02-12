import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useIQTest } from '../context/IQTestContext';
import { IQ_DOMAIN_ICONS, IQ_DOMAIN_COLORS, TOTAL_QUESTION_BANK } from '../lib/iqQuestions';

export default function IQResults() {
    const navigate = useNavigate();
    const { state, resetTest } = useIQTest();
    const result = state.result;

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

    return (
        <div className="min-h-screen relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 40%, #24243e 100%)' }}
        >
            {/* Animated background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <motion.div className="absolute w-[600px] h-[600px] rounded-full opacity-15"
                    style={{ background: `radial-gradient(circle, ${scoreGlow} 0%, transparent 70%)`, top: '-15%', right: '-15%' }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div className="absolute w-[400px] h-[400px] rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)', bottom: '-5%', left: '-5%' }}
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }}
                />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-4 py-8 sm:py-12">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] mb-4"
                        style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)' }}
                    >
                        <span className="material-icons text-sm" style={{ color: scoreColor }}>psychology</span>
                        Cognitive Profile
                    </span>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Your IQ Results</h1>
                </motion.div>

                {/* Score Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}
                    className="rounded-3xl overflow-hidden mb-6"
                    style={{
                        background: 'linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
                        backdropFilter: 'blur(40px)', border: '1px solid rgba(255,255,255,0.1)',
                        boxShadow: `0 25px 50px rgba(0,0,0,0.4), 0 0 80px ${scoreGlow}`,
                    }}
                >
                    <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${scoreColor}, rgba(139,92,246,0.8))` }} />

                    <div className="p-8 sm:p-12 text-center">
                        {/* Score Circle */}
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                            className="relative mx-auto w-44 h-44 sm:w-52 sm:h-52 mb-6"
                        >
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                                <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                                <motion.circle cx="100" cy="100" r="85" fill="none" strokeWidth="6" strokeLinecap="round"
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
                                    style={{ textShadow: `0 0 40px ${scoreGlow}` }}
                                >
                                    {result.iqScore}
                                </motion.span>
                                <span className="text-white/30 text-[10px] font-bold uppercase tracking-[0.2em]">IQ Score</span>
                            </div>
                        </motion.div>

                        {/* Classification */}
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
                            <span className="inline-block px-6 py-2.5 rounded-full font-bold text-sm uppercase tracking-wider mb-3"
                                style={{
                                    background: `linear-gradient(135deg, ${scoreColor}33 0%, ${scoreColor}15 100%)`,
                                    border: `1px solid ${scoreColor}55`,
                                    color: scoreColor,
                                    boxShadow: `0 0 30px ${scoreGlow}`,
                                }}
                            >
                                {result.classification}
                            </span>
                            <p className="text-white/30 text-sm">
                                Top {(100 - result.percentile).toFixed(1)}% · {result.percentile}th Percentile
                            </p>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                    className="grid grid-cols-3 gap-3 mb-6"
                >
                    {[
                        { icon: 'check_circle', label: 'Correct', value: `${result.totalCorrect}/${result.totalQuestions}`, color: '#34d399' },
                        { icon: 'percent', label: 'Accuracy', value: `${result.accuracy}%`, color: '#818cf8' },
                        { icon: 'timer', label: 'Avg Time', value: `${result.avgTimePerQuestion}s`, color: '#f472b6' },
                    ].map((stat) => (
                        <div key={stat.label} className="rounded-2xl p-4 text-center"
                            style={{
                                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                                backdropFilter: 'blur(20px)',
                            }}
                        >
                            <span className="material-icons text-2xl mb-1 block" style={{ color: stat.color }}>{stat.icon}</span>
                            <span className="text-xl font-bold text-white block">{stat.value}</span>
                            <span className="text-white/30 text-[10px] uppercase tracking-wider font-bold">{stat.label}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Domain Breakdown */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
                    className="rounded-3xl p-6 sm:p-8 mb-6"
                    style={{
                        background: 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                        backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.08)',
                    }}
                >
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
                                    transition={{ delay: 1.2 + index * 0.1 }}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${domainStyle.gradient} flex items-center justify-center`}>
                                                <span className="material-icons text-white text-sm">{IQ_DOMAIN_ICONS[domain.domain]}</span>
                                            </div>
                                            <span className="text-sm font-semibold text-white/80">{domain.label}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-white/30 text-xs">{domain.avgTime}s</span>
                                            <span className="text-sm font-bold" style={{
                                                color: domain.percentage >= 67 ? '#34d399' : domain.percentage >= 34 ? '#fbbf24' : '#ef4444'
                                            }}>
                                                {domain.correct}/{domain.total}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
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

                {/* Disclaimer */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
                    className="rounded-2xl p-4 mb-6"
                    style={{ background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.15)' }}
                >
                    <div className="flex items-start gap-3">
                        <span className="material-icons text-amber-400/70 text-base mt-0.5">info</span>
                        <p className="text-xs text-amber-200/60">
                            <strong className="text-amber-200/80">Beta Assessment</strong> · Drawn from a bank of {TOTAL_QUESTION_BANK} questions. Inspired by NIMHANS cognitive frameworks. Results are indicative only.
                        </p>
                    </div>
                </motion.div>

                {/* Actions */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }}
                    className="flex flex-col sm:flex-row gap-3"
                >
                    <Link to="/"
                        className="flex-1 px-6 py-3.5 rounded-full text-center text-sm font-semibold text-white/60 transition-all hover:text-white/90"
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                    >
                        ← Back to Home
                    </Link>
                    <button onClick={handleRetake}
                        className="flex-1 px-6 py-3.5 rounded-full text-sm font-bold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
                        style={{
                            background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
                            boxShadow: '0 8px 30px rgba(139,92,246,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
                        }}
                    >
                        <span className="material-icons text-base">replay</span>
                        Retake Assessment
                    </button>
                </motion.div>

                <div className="mt-8 text-center">
                    <p className="text-white/10 text-[10px] tracking-wider">
                        © {new Date().getFullYear()} Sattva · Beta IQ Assessment · Results saved
                    </p>
                </div>
            </div>
        </div>
    );
}
