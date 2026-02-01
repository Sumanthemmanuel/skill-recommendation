import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { getUserAssessmentHistory, type AssessmentResultWithUser } from '../lib/assessmentService';
import { Timestamp } from 'firebase/firestore';
import { DOMAIN_LABELS } from '../lib/questions';
import type { RiskLevel } from '../lib/types';

const riskColors: Record<RiskLevel, { bg: string; text: string; bar: string }> = {
    low: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-600 dark:text-green-400', bar: 'bg-green-500' },
    moderate: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-600 dark:text-yellow-400', bar: 'bg-yellow-500' },
    elevated: { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-600 dark:text-orange-400', bar: 'bg-orange-500' },
    high: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-600 dark:text-red-400', bar: 'bg-red-500' }
};

// Floating orb component for magical effect
function FloatingOrb({ delay = 0, size = 100, color = 'primary' }: { delay?: number; size?: number; color?: string }) {
    const colorClasses: Record<string, string> = {
        primary: 'from-teal-400/30 to-cyan-500/20',
        secondary: 'from-purple-400/30 to-pink-500/20',
        accent: 'from-amber-400/30 to-orange-500/20'
    };

    return (
        <motion.div
            className={`absolute rounded-full bg-gradient-to-br ${colorClasses[color]} blur-3xl pointer-events-none`}
            style={{ width: size, height: size }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.2, 1],
                y: [0, -30, 0],
                x: [0, 20, 0]
            }}
            transition={{
                duration: 8,
                delay,
                repeat: Infinity,
                ease: 'easeInOut'
            }}
        />
    );
}

// Sparkle particle effect
function SparkleParticle({ delay = 0 }: { delay?: number }) {
    return (
        <motion.div
            className="absolute w-1 h-1 bg-white rounded-full"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                y: [0, -50]
            }}
            transition={{
                duration: 2,
                delay,
                repeat: Infinity,
                ease: 'easeOut'
            }}
            style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
            }}
        />
    );
}

export default function AssessmentDashboard() {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { user } = useAuth();
    const [assessmentHistory, setAssessmentHistory] = useState<AssessmentResultWithUser[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchHistory() {
            setIsLoading(true);
            try {
                const history = await getUserAssessmentHistory(user?.id || null);
                setAssessmentHistory(history);
            } catch (error) {
                console.error('Error fetching assessment history:', error);
            } finally {
                setIsLoading(false);
            }
        }
        fetchHistory();
    }, [user]);

    const formatDate = (date: Timestamp | string | undefined) => {
        if (!date) return '';
        const d = date instanceof Timestamp ? date.toDate() : new Date(date);
        return d.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const latestAssessment = assessmentHistory[0];
    const hasHistory = assessmentHistory.length > 0;

    // Calculate statistics
    const totalAssessments = assessmentHistory.length;
    const avgScore = hasHistory
        ? Math.round(assessmentHistory.reduce((sum, a) => sum + (a.profile?.overallScore || 0), 0) / totalAssessments)
        : 0;

    // Score trend (compare last two assessments)
    const getTrend = () => {
        if (assessmentHistory.length < 2) return 'neutral';
        const latest = assessmentHistory[0]?.profile?.overallScore || 0;
        const previous = assessmentHistory[1]?.profile?.overallScore || 0;
        if (latest > previous + 5) return 'up';
        if (latest < previous - 5) return 'down';
        return 'neutral';
    };
    const trend = getTrend();

    const handleStartAssessment = () => {
        navigate('/disclaimer');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-20 pb-12 px-4 overflow-hidden relative">
            {/* Magical floating orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <FloatingOrb delay={0} size={300} color="primary" />
                <div className="absolute right-0 top-20">
                    <FloatingOrb delay={2} size={200} color="secondary" />
                </div>
                <div className="absolute left-1/4 bottom-20">
                    <FloatingOrb delay={4} size={150} color="accent" />
                </div>
                {/* Sparkle particles */}
                {[...Array(8)].map((_, i) => (
                    <SparkleParticle key={i} delay={i * 0.5} />
                ))}
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10"
                >
                    <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest rounded-full mb-4"
                    >
                        <span className="material-icons text-sm">psychology</span>
                        {t('assessmentDashboard.badge') || 'Wellness Journey'}
                    </motion.span>
                    <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-gray-900 dark:text-white font-bold mb-4">
                        {t('assessmentDashboard.title') || 'Your Wellness Journey'}
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        {t('assessmentDashboard.subtitle') || 'Track your mental health progress over time'}
                    </p>
                </motion.div>

                {isLoading ? (
                    <div className="flex items-center justify-center py-20">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-12 h-12 rounded-full border-t-2 border-primary"
                        />
                    </div>
                ) : hasHistory ? (
                    <>
                        {/* Stats Cards */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="grid grid-cols-3 gap-4 mb-8"
                        >
                            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl p-4 text-center border border-white/20 shadow-lg">
                                <span className="material-icons text-primary text-2xl mb-1">assignment_turned_in</span>
                                <p className="text-2xl font-bold text-gray-800 dark:text-white">{totalAssessments}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{t('assessmentDashboard.totalAssessments') || 'Total Assessments'}</p>
                            </div>
                            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl p-4 text-center border border-white/20 shadow-lg">
                                <span className="material-icons text-green-500 text-2xl mb-1">trending_up</span>
                                <p className="text-2xl font-bold text-gray-800 dark:text-white">{avgScore}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{t('assessmentDashboard.avgScore') || 'Average Score'}</p>
                            </div>
                            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl p-4 text-center border border-white/20 shadow-lg">
                                <span className={`material-icons text-2xl mb-1 ${trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-gray-400'}`}>
                                    {trend === 'up' ? 'arrow_upward' : trend === 'down' ? 'arrow_downward' : 'remove'}
                                </span>
                                <p className="text-2xl font-bold text-gray-800 dark:text-white capitalize">
                                    {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{t('assessmentDashboard.trend') || 'Trend'}</p>
                            </div>
                        </motion.div>

                        {/* Latest Score Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 mb-8 border border-white/20 relative overflow-hidden"
                        >
                            {/* Decorative gradient circles */}
                            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/20 to-transparent rounded-full -mr-20 -mt-20 blur-2xl" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500/20 to-transparent rounded-full -ml-16 -mb-16 blur-2xl" />

                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                                {/* Animated Score Circle */}
                                <div className="relative flex-shrink-0">
                                    <svg className="w-36 h-36 sm:w-44 sm:h-44 transform -rotate-90">
                                        <circle
                                            cx="50%"
                                            cy="50%"
                                            r="45%"
                                            stroke="currentColor"
                                            strokeWidth="10"
                                            fill="none"
                                            className="text-gray-200 dark:text-gray-700"
                                        />
                                        <motion.circle
                                            cx="50%"
                                            cy="50%"
                                            r="45%"
                                            stroke="url(#scoreGradient)"
                                            strokeWidth="10"
                                            fill="none"
                                            strokeLinecap="round"
                                            initial={{ strokeDasharray: '0 283' }}
                                            animate={{ strokeDasharray: `${((latestAssessment?.profile?.overallScore || 0) / 100) * 283} 283` }}
                                            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
                                        />
                                        <defs>
                                            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor="#0D9488" />
                                                <stop offset="100%" stopColor="#06B6D4" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <motion.span
                                            initial={{ opacity: 0, scale: 0.5 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.8 }}
                                            className="text-4xl sm:text-5xl font-bold text-gray-800 dark:text-white"
                                        >
                                            {latestAssessment?.profile?.overallScore || 0}
                                        </motion.span>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">out of 100</span>
                                    </div>
                                </div>

                                {/* Score Info */}
                                <div className="flex-1 text-center md:text-left">
                                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white mb-2">
                                        {t('assessmentDashboard.recentScore') || 'Your Latest Score'}
                                    </h2>
                                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                                        {t('assessmentDashboard.lastTaken') || 'Last taken'}: {formatDate(latestAssessment?.completedAt)}
                                    </p>

                                    {/* Strength & Risk areas */}
                                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                        {latestAssessment?.profile?.strengthAreas?.slice(0, 2).map(area => (
                                            <span key={area} className="px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-medium">
                                                ✨ {DOMAIN_LABELS[area] || area}
                                            </span>
                                        ))}
                                        {latestAssessment?.profile?.riskAreas?.slice(0, 2).map(area => (
                                            <span key={area} className="px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-medium">
                                                {DOMAIN_LABELS[area] || area}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Assessment History Timeline */}
                        {assessmentHistory.length > 1 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl p-6 mb-8 border border-white/20 shadow-lg"
                            >
                                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                                    <span className="material-icons text-primary">timeline</span>
                                    {t('assessmentDashboard.history') || 'Assessment History'}
                                </h3>
                                <div className="space-y-3">
                                    {assessmentHistory.slice(0, 5).map((assessment, index) => (
                                        <motion.div
                                            key={assessment.id || index}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.6 + index * 0.1 }}
                                            className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                        >
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${(assessment.profile?.overallScore || 0) >= 70 ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400' :
                                                (assessment.profile?.overallScore || 0) >= 40 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-400' :
                                                    'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400'
                                                }`}>
                                                {assessment.profile?.overallScore || 0}
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-medium text-gray-800 dark:text-white">
                                                    {formatDate(assessment.completedAt)}
                                                </p>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                                    {assessment.profile?.answeredQuestions || 0} questions answered
                                                </p>
                                            </div>
                                            {index === 0 && (
                                                <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                                                    Latest
                                                </span>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Domain Summary */}
                        {latestAssessment?.profile?.domainScores && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl p-6 mb-8 border border-white/20 shadow-lg"
                            >
                                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                                    <span className="material-icons text-primary">insights</span>
                                    Domain Summary
                                </h3>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {latestAssessment.profile.domainScores.slice(0, 6).map((domain, index) => (
                                        <motion.div
                                            key={domain.domain}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.7 + index * 0.05 }}
                                            className={`p-3 rounded-xl ${riskColors[domain.riskLevel].bg}`}
                                        >
                                            <p className="text-xs font-medium text-gray-600 dark:text-gray-300 truncate">
                                                {DOMAIN_LABELS[domain.domain] || domain.domain}
                                            </p>
                                            <div className="mt-2 h-1.5 bg-white/50 dark:bg-gray-700 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${Math.min(domain.normalized, 100)}%` }}
                                                    transition={{ duration: 0.8, delay: 0.8 + index * 0.05 }}
                                                    className={`h-full rounded-full ${riskColors[domain.riskLevel].bar}`}
                                                />
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </>
                ) : (
                    /* Empty State for New Users - Enhanced with Quotes */
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 sm:p-12 text-center border border-white/20 relative overflow-hidden"
                    >
                        {/* Decorative elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-full -mr-32 -mt-32 blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full -ml-24 -mb-24 blur-3xl" />

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', delay: 0.5 }}
                            className="relative z-10"
                        >
                            {/* Animated Icon */}
                            <motion.div
                                className="w-28 h-28 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary via-teal-500 to-cyan-500 flex items-center justify-center shadow-2xl shadow-primary/40"
                                animate={{
                                    boxShadow: ['0 20px 40px rgba(13, 148, 136, 0.3)', '0 30px 60px rgba(13, 148, 136, 0.5)', '0 20px 40px rgba(13, 148, 136, 0.3)']
                                }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                <motion.span
                                    className="material-icons text-white text-5xl"
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    self_improvement
                                </motion.span>
                            </motion.div>

                            {/* Main Title */}
                            <h2 className="text-2xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4">
                                {t('assessmentDashboard.noHistory') || 'Begin Your Wellness Journey'}
                            </h2>

                            {/* Inspirational Quote Section */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                                className="mb-8 px-4"
                            >
                                <div className="bg-gradient-to-r from-primary/5 via-teal-50 to-cyan-50 dark:from-primary/10 dark:via-gray-700/50 dark:to-gray-700/50 rounded-2xl p-6 border border-primary/10">
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.9 }}
                                    >
                                        <span className="text-4xl mb-4 block">🌸</span>
                                        <p className="text-lg sm:text-xl font-medium text-gray-700 dark:text-gray-200 italic leading-relaxed">
                                            "The greatest wealth is health. In a nation of young minds, mental wellness is our most precious treasure."
                                        </p>
                                        <p className="text-sm text-primary mt-3 font-medium">
                                            — Ancient Wisdom, Modern Understanding
                                        </p>
                                    </motion.div>
                                </div>
                            </motion.div>

                            {/* Description */}
                            <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto mb-6 text-lg leading-relaxed">
                                {t('assessmentDashboard.noHistoryDesc') || 'Understanding yourself is the first step to growth. Take 5 minutes to discover your mental wellness profile.'}
                            </p>

                            {/* Benefits List */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.0 }}
                                    className="bg-white/60 dark:bg-gray-700/40 rounded-xl p-4 border border-white/30"
                                >
                                    <span className="text-2xl mb-2 block">🔒</span>
                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">100% Private & Confidential</p>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.1 }}
                                    className="bg-white/60 dark:bg-gray-700/40 rounded-xl p-4 border border-white/30"
                                >
                                    <span className="text-2xl mb-2 block">⏱️</span>
                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Only 5 Minutes</p>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.2 }}
                                    className="bg-white/60 dark:bg-gray-700/40 rounded-xl p-4 border border-white/30"
                                >
                                    <span className="text-2xl mb-2 block">🎯</span>
                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Personalized Insights</p>
                                </motion.div>
                            </div>

                            {/* CTA Button inside empty state */}
                            <motion.button
                                onClick={handleStartAssessment}
                                whileHover={{ scale: 1.05, boxShadow: '0 25px 50px rgba(13, 148, 136, 0.4)' }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative px-12 py-5 bg-gradient-to-r from-primary via-teal-500 to-cyan-500 text-white font-bold text-xl rounded-full shadow-2xl shadow-primary/40 overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-3 justify-center">
                                    <motion.span
                                        className="material-icons text-2xl"
                                        animate={{ x: [0, 5, 0] }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                    >
                                        play_arrow
                                    </motion.span>
                                    {t('assessmentDashboard.startAssessment') || 'Start Your Assessment Now'}
                                </span>
                                {/* Shimmer effect */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                                    initial={{ x: '-100%' }}
                                    animate={{ x: '100%' }}
                                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                                />
                            </motion.button>

                            {/* Secondary motivational text */}
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.4 }}
                                className="text-sm text-gray-500 dark:text-gray-400 mt-6"
                            >
                                💚 Join thousands of students who've taken the first step
                            </motion.p>
                        </motion.div>
                    </motion.div>
                )}

                {/* CTA Button - Only shown when user HAS history */}
                {hasHistory && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="text-center mt-8"
                    >
                        <motion.button
                            onClick={handleStartAssessment}
                            whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(13, 148, 136, 0.3)' }}
                            whileTap={{ scale: 0.98 }}
                            className="group relative px-10 py-4 bg-gradient-to-r from-primary to-cyan-500 text-white font-bold text-lg rounded-full shadow-xl shadow-primary/30 overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                <span className="material-icons">refresh</span>
                                {t('assessmentDashboard.startAssessment') || 'Take New Assessment'}
                            </span>
                            {/* Shimmer effect */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                initial={{ x: '-100%' }}
                                animate={{ x: '100%' }}
                                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                            />
                        </motion.button>
                    </motion.div>
                )}

                {/* Encouragement message - Only shown when user HAS history */}
                {hasHistory && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="text-center text-gray-500 dark:text-gray-400 text-sm mt-6 max-w-md mx-auto"
                    >
                        ✨ Your mental wellness matters. Take a few minutes to check in with yourself.
                    </motion.p>
                )}
            </div>
        </div>
    );
}

