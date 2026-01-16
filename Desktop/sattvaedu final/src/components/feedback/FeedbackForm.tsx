import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { saveFeedback } from '../../lib/assessmentService';
import { useAuth } from '../../context/AuthContext';

interface FeedbackFormProps {
    assessmentId: string;
    onSubmitSuccess?: () => void;
}

export default function FeedbackForm({ assessmentId, onSubmitSuccess }: FeedbackFormProps) {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [rating, setRating] = useState<number>(0);
    const [feedback, setFeedback] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [hoveredRating, setHoveredRating] = useState<number>(0);

    const handleSubmit = async () => {
        if (rating === 0) return;

        setIsSubmitting(true);
        try {
            await saveFeedback({
                assessmentId,
                userId: user?.id || 'anonymous',
                userEmail: user?.email || '',
                userName: user?.name || 'Anonymous',
                rating,
                feedback: feedback.trim()
            });
            setIsSubmitted(true);
            onSubmitSuccess?.();
        } catch (error) {
            console.error('Failed to submit feedback:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSubmitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/30 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center"
            >
                <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-green-100 dark:bg-green-800/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-3 sm:mb-4">
                    <span className="material-icons text-2xl sm:text-3xl">check_circle</span>
                </div>
                <h4 className="font-bold text-gray-800 dark:text-white mb-1 sm:mb-2 text-base sm:text-lg">
                    {t('feedback.thankYou') || 'Thank You!'}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                    {t('feedback.submitted') || 'Your feedback helps us improve the assessment experience.'}
                </p>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-surface-dark rounded-2xl sm:rounded-3xl shadow-xl p-5 sm:p-8"
        >
            <h3 className="text-lg sm:text-2xl font-bold text-gray-800 dark:text-white mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">
                <span className="material-icons text-yellow-500 text-xl sm:text-2xl">rate_review</span>
                {t('feedback.title') || 'How was your experience?'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 sm:mb-6 text-sm sm:text-base">
                {t('feedback.subtitle') || 'Your feedback helps us improve our assessment and better support students.'}
            </p>

            {/* Star Rating */}
            <div className="mb-4 sm:mb-6">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">
                    {t('feedback.rateExperience') || 'Rate your experience'}
                </p>
                <div className="flex gap-1 sm:gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoveredRating(star)}
                            onMouseLeave={() => setHoveredRating(0)}
                            className="transition-transform hover:scale-110 focus:outline-none"
                        >
                            <span
                                className={`material-icons text-3xl sm:text-4xl transition-colors ${star <= (hoveredRating || rating)
                                        ? 'text-yellow-400'
                                        : 'text-gray-300 dark:text-gray-600'
                                    }`}
                            >
                                {star <= (hoveredRating || rating) ? 'star' : 'star_border'}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Feedback Text */}
            <div className="mb-4 sm:mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('feedback.additionalComments') || 'Additional comments (optional)'}
                </label>
                <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder={t('feedback.placeholder') || 'Share your thoughts about the assessment...'}
                    rows={3}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-transparent resize-none text-sm sm:text-base"
                />
            </div>

            {/* Submit Button */}
            <button
                onClick={handleSubmit}
                disabled={rating === 0 || isSubmitting}
                className={`w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold transition-all flex items-center justify-center gap-2 text-sm sm:text-base ${rating > 0 && !isSubmitting
                        ? 'bg-gradient-to-r from-primary to-teal-500 text-white hover:shadow-lg transform hover:-translate-y-0.5'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                    }`}
            >
                {isSubmitting ? (
                    <>
                        <span className="animate-spin material-icons text-sm">autorenew</span>
                        {t('feedback.submitting') || 'Submitting...'}
                    </>
                ) : (
                    <>
                        <span className="material-icons text-sm sm:text-base">send</span>
                        {t('feedback.submit') || 'Submit Feedback'}
                    </>
                )}
            </button>
        </motion.div>
    );
}
