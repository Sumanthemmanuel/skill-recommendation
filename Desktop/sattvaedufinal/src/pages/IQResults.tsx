import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useIQTest } from '../context/IQTestContext';
import { IQ_DOMAIN_ICONS } from '../lib/iqQuestions';

export default function IQResults() {
    const navigate = useNavigate();
    const { state, resetTest } = useIQTest();
    const result = state.result;

    useEffect(() => {
        if (!result) {
            navigate('/iq-disclaimer');
        }
    }, [result, navigate]);

    if (!result) return null;

    const getScoreColor = (score: number) => {
        if (score >= 130) return 'from-yellow-400 to-amber-500';
        if (score >= 110) return 'from-green-400 to-emerald-500';
        if (score >= 90) return 'from-blue-400 to-indigo-500';
        return 'from-orange-400 to-red-500';
    };

    const getScoreGlow = (score: number) => {
        if (score >= 130) return 'shadow-yellow-400/30';
        if (score >= 110) return 'shadow-green-400/30';
        if (score >= 90) return 'shadow-blue-400/30';
        return 'shadow-orange-400/30';
    };

    const handleRetake = () => {
        resetTest();
        sessionStorage.removeItem('iqDisclaimerAccepted');
        navigate('/iq-disclaimer');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-indigo-950 dark:to-gray-900 py-8 sm:py-12 px-4">
            {/* Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200/20 dark:bg-indigo-900/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-8"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                        <span className="material-icons text-sm">psychology</span>
                        IQ Assessment Results
                    </span>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white">
                        Your Cognitive Profile
                    </h1>
                </motion.div>

                {/* Main Score Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className={`bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl ${getScoreGlow(result.iqScore)} border border-white/50 dark:border-gray-700/50 p-6 sm:p-10 mb-6 text-center relative overflow-hidden`}
                >
                    {/* Top gradient */}
                    <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${getScoreColor(result.iqScore)}`} />

                    {/* IQ Score Circle */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
                        className="relative mx-auto w-40 h-40 sm:w-48 sm:h-48 mb-6"
                    >
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                            <circle cx="100" cy="100" r="85" fill="none" stroke="currentColor" strokeWidth="8" className="text-gray-200 dark:text-gray-700" />
                            <motion.circle
                                cx="100" cy="100" r="85"
                                fill="none"
                                strokeWidth="8"
                                strokeLinecap="round"
                                strokeDasharray={534}
                                initial={{ strokeDashoffset: 534 }}
                                animate={{ strokeDashoffset: 534 - (534 * Math.min(result.iqScore, 145)) / 145 }}
                                transition={{ delay: 0.6, duration: 1.5, ease: 'easeOut' }}
                                className={`${result.iqScore >= 110 ? 'text-green-500' : result.iqScore >= 90 ? 'text-blue-500' : 'text-orange-500'}`}
                                stroke="currentColor"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="text-4xl sm:text-5xl font-bold font-display text-gray-800 dark:text-white"
                            >
                                {result.iqScore}
                            </motion.span>
                            <span className="text-xs text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider">IQ Score</span>
                        </div>
                    </motion.div>

                    {/* Classification */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                    >
                        <span className={`inline-block px-5 py-2 rounded-full bg-gradient-to-r ${getScoreColor(result.iqScore)} text-white font-bold text-sm uppercase tracking-wider shadow-lg mb-4`}>
                            {result.classification}
                        </span>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">
                            Top {(100 - result.percentile).toFixed(1)}% · {result.percentile}th percentile
                        </p>
                    </motion.div>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="grid grid-cols-3 gap-3 sm:gap-4 mb-6"
                >
                    {[
                        { icon: 'check_circle', label: 'Correct', value: `${result.totalCorrect}/${result.totalQuestions}`, color: 'green' },
                        { icon: 'percent', label: 'Accuracy', value: `${result.accuracy}%`, color: 'blue' },
                        { icon: 'timer', label: 'Avg Time', value: `${result.avgTimePerQuestion}s`, color: 'purple' },
                    ].map((stat) => (
                        <div key={stat.label} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-4 text-center border border-white/50 dark:border-gray-700/50 shadow-lg">
                            <span className={`material-icons text-${stat.color}-500 text-2xl mb-1 block`}>{stat.icon}</span>
                            <span className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white block">{stat.value}</span>
                            <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">{stat.label}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Domain Breakdown */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 dark:border-gray-700/50 p-6 sm:p-8 mb-6"
                >
                    <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-5 flex items-center gap-2">
                        <span className="material-icons text-indigo-500">insights</span>
                        Domain Breakdown
                    </h3>

                    <div className="space-y-4">
                        {result.domainScores.map((domain, index) => (
                            <motion.div
                                key={domain.domain}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1 + index * 0.1 }}
                            >
                                <div className="flex items-center justify-between mb-1.5">
                                    <div className="flex items-center gap-2">
                                        <span className="material-icons text-indigo-400 text-base">
                                            {IQ_DOMAIN_ICONS[domain.domain]}
                                        </span>
                                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                                            {domain.label}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-gray-400">{domain.avgTime}s avg</span>
                                        <span className={`text-sm font-bold ${domain.percentage >= 67 ? 'text-green-500' :
                                                domain.percentage >= 34 ? 'text-yellow-500' : 'text-red-500'
                                            }`}>
                                            {domain.correct}/{domain.total}
                                        </span>
                                    </div>
                                </div>
                                <div className="h-2.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${domain.percentage}%` }}
                                        transition={{ delay: 1.2 + index * 0.1, duration: 0.8 }}
                                        className={`h-full rounded-full ${domain.percentage >= 67 ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                                                domain.percentage >= 34 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                                                    'bg-gradient-to-r from-red-400 to-rose-500'
                                            }`}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Disclaimer */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                    className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/30 rounded-2xl p-4 mb-6"
                >
                    <div className="flex items-start gap-3">
                        <span className="material-icons text-amber-500 mt-0.5 text-base">info</span>
                        <p className="text-xs text-amber-800 dark:text-amber-200">
                            <strong>Beta Assessment:</strong> This is a screening tool inspired by NIMHANS cognitive assessment frameworks. Results are indicative only. For accurate cognitive evaluation, consult a certified psychologist.
                        </p>
                    </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 }}
                    className="flex flex-col sm:flex-row gap-3"
                >
                    <Link
                        to="/"
                        className="flex-1 px-6 py-3 rounded-full border-2 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 font-semibold transition-all text-sm text-center"
                    >
                        ← Back to Home
                    </Link>
                    <button
                        onClick={handleRetake}
                        className="flex-1 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm shadow-lg shadow-indigo-200/50 dark:shadow-none hover:shadow-xl transition-all flex items-center justify-center gap-2"
                    >
                        <span className="material-icons text-base">replay</span>
                        Retake Assessment
                    </button>
                </motion.div>

                {/* Footer */}
                <div className="mt-8 text-center">
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">
                        © {new Date().getFullYear()} Sattva Wellness · Beta IQ Assessment · Inspired by NIMHANS Research
                    </p>
                </div>
            </div>
        </div>
    );
}
