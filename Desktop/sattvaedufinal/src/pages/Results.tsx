import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAssessment } from '../context/AssessmentContext';
import { getRecommendations, getMotivationalMessage } from '../lib/recommendations';
import FeedbackForm from '../components/feedback/FeedbackForm';
import { DOMAIN_LABELS, DOMAIN_LABELS_KANNADA, DOMAIN_LABELS_HINDI, SEVERITY_LABELS, SEVERITY_LABELS_KANNADA, SEVERITY_LABELS_HINDI, UNANSWERED_LABELS } from '../lib/questions';
import { useTranslation } from 'react-i18next';
import type { RiskLevel } from '../lib/types';
import { downloadPdf, openPdfForPrint } from '../lib/pdfGenerator';

const riskColors: Record<RiskLevel, { bg: string; text: string; bar: string }> = {
    low: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', bar: 'bg-green-500' },
    moderate: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', bar: 'bg-yellow-500' },
    elevated: { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400', bar: 'bg-orange-500' },
    high: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', bar: 'bg-red-500' }
};

export default function Results() {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const { state, resetAssessment } = useAssessment();
    const currentLanguage = i18n.language;

    // Helper function to get domain label in current language
    const getDomainLabel = (domain: string): string => {
        if (currentLanguage === 'kn') {
            return DOMAIN_LABELS_KANNADA[domain] || DOMAIN_LABELS[domain] || domain;
        } else if (currentLanguage === 'hi') {
            return DOMAIN_LABELS_HINDI[domain] || DOMAIN_LABELS[domain] || domain;
        }
        return DOMAIN_LABELS[domain] || domain;
    };

    // Helper function to get severity label in current language
    const getSeverityLabel = (level: string): string => {
        if (currentLanguage === 'kn') {
            return SEVERITY_LABELS_KANNADA[level] || SEVERITY_LABELS[level] || level;
        } else if (currentLanguage === 'hi') {
            return SEVERITY_LABELS_HINDI[level] || SEVERITY_LABELS[level] || level;
        }
        return SEVERITY_LABELS[level] || level;
    };

    // Helper function to get unanswered label in current language
    const getUnansweredLabel = (): string => {
        if (currentLanguage === 'kn') {
            return UNANSWERED_LABELS.kn;
        } else if (currentLanguage === 'hi') {
            return UNANSWERED_LABELS.hi;
        }
        return UNANSWERED_LABELS.en;
    };

    // Redirect if no profile
    useEffect(() => {
        if (!state.profile) {
            navigate('/assessment');
        }
    }, [state.profile, navigate]);

    if (!state.profile) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary" />
            </div>
        );
    }

    const { profile } = state;
    const recommendations = getRecommendations(profile);
    const motivationalMessage = getMotivationalMessage(profile);

    const handleRetake = () => {
        resetAssessment();
        navigate('/assessment');
    };

    // Check for high skip count (honesty check)
    if (profile.skippedQuestions > 11) {
        return (
            <div className="min-h-screen bg-background-light dark:bg-background-dark pt-20 sm:pt-24 pb-12 sm:pb-16 px-3 sm:px-4 flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-2xl mx-auto text-center p-6 sm:p-10 bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-xl border border-primary/20"
                >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4 sm:mb-6 text-primary">
                        <span className="material-icons text-3xl sm:text-4xl">visibility</span>
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-6 leading-relaxed italic">
                        "{t('results.honestyCheck')}"
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 text-sm sm:text-lg">
                        {t('results.honestyCheckDesc')}
                    </p>
                    <button
                        onClick={handleRetake}
                        className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-primary text-white hover:bg-teal-700 font-semibold transition-all shadow-lg flex items-center gap-2 mx-auto text-sm sm:text-base"
                    >
                        <span className="material-icons text-sm sm:text-base">refresh</span>
                        {t('results.retakeAssessment')}
                    </button>
                    <Link
                        to="/"
                        className="block mt-4 sm:mt-6 text-primary hover:text-teal-700 font-medium text-sm sm:text-base"
                    >
                        {t('results.backToHome')}
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark pt-20 sm:pt-24 pb-12 sm:pb-16 px-3 sm:px-4">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-8 sm:mb-12"
                >
                    <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 bg-primary/10 text-primary text-xs sm:text-sm font-bold uppercase tracking-widest rounded-full mb-3 sm:mb-4">
                        <span className="material-icons text-xs sm:text-sm">check_circle</span>
                        {t('results.assessmentComplete')}
                    </span>
                    <h1 className="font-display text-2xl sm:text-4xl md:text-5xl text-gray-900 dark:text-white font-bold mb-3 sm:mb-4">
                        {t('results.yourWellnessProfile')}
                    </h1>
                    <p className="text-sm sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed px-2">
                        {t('results.basedOnResponses')}
                    </p>
                </motion.div>

                {/* Main Score Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white dark:bg-surface-dark rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-8 md:p-12 mb-6 sm:mb-8 relative overflow-hidden"
                >
                    {/* Background decoration */}
                    <div className="hidden sm:block absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32" />
                    <div className="hidden sm:block absolute bottom-0 left-0 w-48 h-48 bg-assessment-secondary/5 rounded-full -ml-24 -mb-24" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 sm:gap-8">
                        {/* Score Circle */}
                        <div className="relative flex-shrink-0">
                            <svg className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 transform -rotate-90">
                                <circle
                                    cx="50%"
                                    cy="50%"
                                    r="45%"
                                    stroke="currentColor"
                                    strokeWidth="8"
                                    fill="none"
                                    className="text-gray-200 dark:text-gray-700"
                                />
                                <motion.circle
                                    cx="50%"
                                    cy="50%"
                                    r="45%"
                                    stroke="currentColor"
                                    strokeWidth="8"
                                    fill="none"
                                    strokeLinecap="round"
                                    className="text-primary"
                                    initial={{ strokeDasharray: '0 283' }}
                                    animate={{ strokeDasharray: `${(profile.overallScore / 100) * 283} 283` }}
                                    transition={{ duration: 1.5, ease: 'easeOut' }}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 dark:text-white"
                                >
                                    {profile.overallScore}
                                </motion.span>
                                <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{t('results.outOf')}</span>
                            </div>
                        </div>

                        {/* Score Info */}
                        <div className="flex-1 text-center md:text-left">
                            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-2">
                                {motivationalMessage.title}
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-lg mb-2 leading-relaxed">
                                {motivationalMessage.message}
                            </p>
                            <p className="text-gray-400 dark:text-gray-500 italic font-display text-sm sm:text-lg">
                                {motivationalMessage.hindiMessage}
                            </p>

                            <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-4 justify-center md:justify-start">
                                <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs sm:text-sm font-medium">
                                    <span className="material-icons text-xs sm:text-sm align-middle mr-1">check</span>
                                    {profile.answeredQuestions} {t('results.questionsAnswered')}
                                </div>
                                {profile.skippedQuestions > 0 && (
                                    <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs sm:text-sm font-medium">
                                        <span className="material-icons text-xs sm:text-sm align-middle mr-1">skip_next</span>
                                        {profile.skippedQuestions} {t('results.skipped')}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Methodology Explanation - shows when questions are skipped */}
                {profile.skippedQuestions > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/30 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8"
                    >
                        <div className="flex items-start gap-3 sm:gap-4">
                            <div className="p-1.5 sm:p-2 bg-blue-100 dark:bg-blue-800/30 rounded-full flex-shrink-0">
                                <span className="material-icons text-blue-600 dark:text-blue-400 text-lg sm:text-xl">info</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-blue-800 dark:text-blue-300 mb-1 sm:mb-2 text-sm sm:text-base">
                                    {t('results.understandingScore')}
                                </h3>
                                <p className="text-blue-700 dark:text-blue-400 text-xs sm:text-sm leading-relaxed mb-2 sm:mb-3">
                                    {t('results.scoreExplanation', { score: profile.overallScore, answered: profile.answeredQuestions })}
                                    {profile.skippedQuestions > 0 && (
                                        <> {t('results.skippedExplanation', { skipped: profile.skippedQuestions })}</>
                                    )}
                                </p>
                                <div className="bg-white dark:bg-gray-800/50 rounded-lg sm:rounded-xl p-3 sm:p-4 text-xs sm:text-sm shadow-sm">
                                    <p className="font-semibold text-gray-800 dark:text-gray-200 mb-1.5 sm:mb-2 flex items-center">
                                        <span className="material-icons text-xs sm:text-sm mr-1.5 sm:mr-2">science</span>
                                        {t('results.methodology')}
                                    </p>
                                    <ul className="space-y-1.5 sm:space-y-2 text-gray-600 dark:text-gray-400">
                                        <li className="flex items-start gap-1.5 sm:gap-2">
                                            <span className="text-primary">•</span>
                                            <span>{t('results.methodologyPoints.1')}</span>
                                        </li>
                                        <li className="flex items-start gap-1.5 sm:gap-2">
                                            <span className="text-primary">•</span>
                                            <span>{t('results.methodologyPoints.2')}</span>
                                        </li>
                                        <li className="flex items-start gap-1.5 sm:gap-2">
                                            <span className="text-primary">•</span>
                                            <span>{t('results.methodologyPoints.3')}</span>
                                        </li>
                                        <li className="flex items-start gap-1.5 sm:gap-2">
                                            <span className="text-primary">•</span>
                                            <span>{t('results.methodologyPoints.4')}</span>
                                        </li>
                                    </ul>
                                </div>
                                <button
                                    onClick={handleRetake}
                                    className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 sm:gap-2 text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium text-xs sm:text-sm transition-colors"
                                >
                                    <span className="material-icons text-xs sm:text-sm">refresh</span>
                                    {t('results.retakeForAccuracy')}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Domain Breakdown */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white dark:bg-surface-dark rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-8 mb-6 sm:mb-8"
                >
                    <h3 className="text-lg sm:text-2xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                        <span className="material-icons text-primary text-xl sm:text-2xl">insights</span>
                        {t('results.domainBreakdown')}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
                        {profile.domainScores.map((domain, index) => (
                            <motion.div
                                key={domain.domain}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + index * 0.05 }}
                                className={`p-3 sm:p-4 rounded-lg sm:rounded-xl ${riskColors[domain.riskLevel].bg}`}
                            >
                                <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                                    <span className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base truncate">
                                        {getDomainLabel(domain.domain)}
                                    </span>
                                    <span className={`text-xs sm:text-sm font-medium capitalize ${riskColors[domain.riskLevel].text}`}>
                                        {getSeverityLabel(domain.riskLevel)}
                                    </span>
                                </div>

                                {/* Progress bar */}
                                <div className="h-1.5 sm:h-2 bg-white/50 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${Math.min(domain.normalized, 100)}%` }}
                                        transition={{ duration: 0.8, delay: 0.4 + index * 0.05 }}
                                        className={`h-full rounded-full ${riskColors[domain.riskLevel].bar}`}
                                    />
                                </div>

                                {domain.questionsSkipped > 0 && (
                                    <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-1.5 sm:mt-2">
                                        {domain.questionsSkipped} {getUnansweredLabel()}
                                    </p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Risk Areas Alert */}
                {profile.riskAreas.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 border border-orange-200 dark:border-orange-800/30 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8"
                    >
                        <div className="flex items-start gap-3 sm:gap-4">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-orange-100 dark:bg-orange-800/30 flex items-center justify-center text-orange-600 dark:text-orange-400 flex-shrink-0">
                                <span className="material-icons text-lg sm:text-xl">priority_high</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="font-bold text-gray-800 dark:text-white mb-1 sm:mb-2 text-sm sm:text-base">
                                    {t('results.areasNeedAttention')}
                                </h4>
                                <p className="text-gray-600 dark:text-gray-300 mb-3 sm:mb-4 leading-relaxed text-xs sm:text-base">
                                    {t('results.areasNeedAttentionDesc')}
                                </p>
                                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                    {profile.riskAreas.map(area => (
                                        <span
                                            key={area}
                                            className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-orange-100 dark:bg-orange-800/30 text-orange-700 dark:text-orange-400 text-xs sm:text-sm font-medium"
                                        >
                                            {getDomainLabel(area)}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Recommendations */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white dark:bg-surface-dark rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-8 mb-6 sm:mb-8"
                >
                    <h3 className="text-lg sm:text-2xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                        <span className="material-icons text-assessment-secondary text-xl sm:text-2xl">lightbulb</span>
                        {t('results.recommendations')}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        {recommendations.slice(0, 6).map((rec, index) => (
                            <motion.div
                                key={rec.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + index * 0.05 }}
                                className="p-3 sm:p-4 rounded-lg sm:rounded-xl border border-gray-100 dark:border-gray-700 hover:border-primary hover:shadow-md transition-all group"
                            >
                                <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors flex-shrink-0">
                                        <span className="material-icons text-sm sm:text-base">{rec.icon}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-gray-800 dark:text-white mb-0.5 sm:mb-1 text-sm sm:text-base">
                                            {rec.title}
                                        </h4>
                                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                            {rec.description}
                                        </p>
                                        <span className={`inline-block mt-1.5 sm:mt-2 text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full ${rec.category === 'immediate' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                            rec.category === 'daily' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                                                rec.category === 'professional' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                                                    'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                                            }`}>
                                            {rec.category}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Strength Areas */}
                {
                    profile.strengthAreas.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 border border-green-200 dark:border-green-800/30 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8"
                        >
                            <div className="flex items-start gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-green-100 dark:bg-green-800/30 flex items-center justify-center text-green-600 dark:text-green-400 flex-shrink-0">
                                    <span className="material-icons text-lg sm:text-xl">stars</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-gray-800 dark:text-white mb-1 sm:mb-2 text-sm sm:text-base">
                                        {t('results.yourStrengths')}
                                    </h4>
                                    <p className="text-gray-600 dark:text-gray-300 mb-3 sm:mb-4 leading-relaxed text-xs sm:text-base">
                                        {t('results.yourStrengthsDesc')}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                        {profile.strengthAreas.map(area => (
                                            <span
                                                key={area}
                                                className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-green-100 dark:bg-green-800/30 text-green-700 dark:text-green-400 text-xs sm:text-sm font-medium"
                                            >
                                                {getDomainLabel(area)}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )
                }

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 flex-wrap"
                >
                    <button
                        onClick={handleRetake}
                        className="w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold transition-all shadow-sm hover:shadow-md text-sm sm:text-base"
                    >
                        <span className="material-icons align-middle mr-1.5 sm:mr-2 text-sm sm:text-base">refresh</span>
                        {t('results.retakeAssessment')}
                    </button>
                    <Link
                        to="/"
                        className="w-full sm:w-auto text-center px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-primary text-white hover:bg-teal-700 font-semibold transition-all shadow-lg shadow-teal-700/20 text-sm sm:text-base"
                    >
                        <span className="material-icons align-middle mr-1.5 sm:mr-2 text-sm sm:text-base">home</span>
                        {t('results.backToHome')}
                    </Link>
                </motion.div>

                {/* PDF Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.65 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-4"
                >
                    <button
                        onClick={async () => {
                            const resultData = {
                                userName: 'Student',
                                score: profile.overallScore,
                                answeredQuestions: profile.answeredQuestions,
                                skippedQuestions: profile.skippedQuestions,
                                totalAssessmentsTaken: 1,
                                domainScores: profile.domainScores.map(d => ({
                                    domain: DOMAIN_LABELS[d.domain] || d.domain,
                                    normalized: d.normalized,
                                    riskLevel: d.riskLevel,
                                    questionsSkipped: d.questionsSkipped
                                })),
                                strengthAreas: profile.strengthAreas.map(a => DOMAIN_LABELS[a] || a),
                                riskAreas: profile.riskAreas.map(a => DOMAIN_LABELS[a] || a),
                                recommendations: recommendations.slice(0, 6).map(r => ({
                                    title: r.title,
                                    description: r.description
                                }))
                            };
                            await downloadPdf(resultData);
                        }}
                        className="w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 font-semibold transition-all shadow-lg shadow-blue-500/20 text-sm sm:text-base flex items-center justify-center gap-2"
                    >
                        <span className="material-icons text-sm sm:text-base">download</span>
                        {t('results.downloadPdf') || 'Download PDF'}
                    </button>
                    <button
                        onClick={async () => {
                            const resultData = {
                                userName: 'Student',
                                score: profile.overallScore,
                                answeredQuestions: profile.answeredQuestions,
                                skippedQuestions: profile.skippedQuestions,
                                totalAssessmentsTaken: 1,
                                domainScores: profile.domainScores.map(d => ({
                                    domain: DOMAIN_LABELS[d.domain] || d.domain,
                                    normalized: d.normalized,
                                    riskLevel: d.riskLevel,
                                    questionsSkipped: d.questionsSkipped
                                })),
                                strengthAreas: profile.strengthAreas.map(a => DOMAIN_LABELS[a] || a),
                                riskAreas: profile.riskAreas.map(a => DOMAIN_LABELS[a] || a),
                                recommendations: recommendations.slice(0, 6).map(r => ({
                                    title: r.title,
                                    description: r.description
                                }))
                            };
                            await openPdfForPrint(resultData);
                        }}
                        className="w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 rounded-full border-2 border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-500 hover:text-white font-semibold transition-all shadow-sm hover:shadow-md text-sm sm:text-base flex items-center justify-center gap-2"
                    >
                        <span className="material-icons text-sm sm:text-base">print</span>
                        {t('results.printPdf') || 'Print PDF'}
                    </button>
                </motion.div>

                {/* Feedback Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.65 }}
                    className="mt-6 sm:mt-8"
                >
                    <FeedbackForm assessmentId={`assessment_${Date.now()}`} />
                </motion.div>

                {/* Disclaimer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="mt-8 sm:mt-12 text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-2xl mx-auto px-2"
                >
                    <p className="mb-1.5 sm:mb-2">
                        <strong>{t('results.disclaimerImportant')}</strong> {t('results.disclaimerText')}
                    </p>
                    <p>
                        {t('results.crisisHelp')}
                    </p>
                </motion.div>
            </div >
        </div >
    );
}
