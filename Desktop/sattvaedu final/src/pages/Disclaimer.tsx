import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import TermsConditionsModal from '../components/TermsConditionsModal';

export default function Disclaimer() {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [showTermsModal, setShowTermsModal] = useState(false);

    const handleAgreeAndContinue = () => {
        // Store agreement in sessionStorage so we know user came through disclaimer
        sessionStorage.setItem('disclaimerAccepted', 'true');
        navigate('/assessment');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-20 pb-12 px-4">
            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden"
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                                <span className="material-icons text-3xl">gavel</span>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">{t('disclaimer.title')}</h1>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 md:p-8 space-y-5">
                        {/* Terms Display (Read-only) */}
                        <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
                            {/* 1. Not Medical Advice */}
                            <div className="border-l-4 border-amber-500 pl-4 py-2">
                                <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                    <span className="material-icons text-amber-500 text-lg">medical_information</span>
                                    {t('disclaimer.notMedicalTitle')}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                    {t('disclaimer.notMedicalDesc')}
                                </p>
                            </div>

                            {/* 2. Data Privacy */}
                            <div className="border-l-4 border-blue-500 pl-4 py-2">
                                <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                    <span className="material-icons text-blue-500 text-lg">security</span>
                                    {t('disclaimer.dataPrivacyTitle')}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                    {t('disclaimer.dataPrivacyDesc')}
                                </p>
                            </div>

                            {/* 3. Voluntary Participation */}
                            <div className="border-l-4 border-green-500 pl-4 py-2">
                                <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                    <span className="material-icons text-green-500 text-lg">volunteer_activism</span>
                                    {t('disclaimer.voluntaryTitle')}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                    {t('disclaimer.voluntaryDesc')}
                                </p>
                            </div>

                            {/* 4. Age Confirmation */}
                            <div className="border-l-4 border-purple-500 pl-4 py-2">
                                <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                                    <span className="material-icons text-purple-500 text-lg">person</span>
                                    {t('disclaimer.ageConsentTitle')}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                    {t('disclaimer.ageConsentDesc')}
                                </p>
                            </div>
                        </div>

                        {/* Emergency Notice */}
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30 rounded-xl p-4">
                            <div className="flex items-start gap-3">
                                <span className="material-icons text-red-500 text-xl">emergency</span>
                                <div>
                                    <h3 className="font-bold text-red-700 dark:text-red-400 text-sm">{t('disclaimer.emergencyTitle')}</h3>
                                    <p className="text-sm text-red-600 dark:text-red-300">
                                        {t('disclaimer.emergencyDesc')}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Single Agreement Checkbox */}
                        <div className="bg-primary/5 dark:bg-primary/10 border-2 border-primary/30 rounded-xl p-4">
                            <label className="flex items-start gap-4 cursor-pointer">
                                <div className="relative mt-1">
                                    <input
                                        type="checkbox"
                                        checked={agreedToTerms}
                                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                                        className="sr-only"
                                    />
                                    <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${agreedToTerms
                                        ? 'bg-primary border-primary'
                                        : 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-500'
                                        }`}>
                                        {agreedToTerms && (
                                            <span className="material-icons text-white text-lg">check</span>
                                        )}
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-gray-800 dark:text-white">
                                        {t('disclaimer.agreeText')}{' '}
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                setShowTermsModal(true);
                                            }}
                                            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 underline font-bold transition-colors"
                                        >
                                            {t('disclaimer.termsAndConditions')}
                                        </button>
                                        {t('disclaimer.agreeTextEnd') && ` ${t('disclaimer.agreeTextEnd')}`}
                                    </p>
                                </div>
                            </label>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <button
                                onClick={() => navigate('/')}
                                className="flex-1 py-3 px-6 rounded-full border-2 border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    <span className="material-icons">arrow_back</span>
                                    {t('disclaimer.goBack')}
                                </span>
                            </button>
                            <button
                                onClick={handleAgreeAndContinue}
                                disabled={!agreedToTerms}
                                className={`flex-1 py-3 px-6 rounded-full font-bold transition-all ${agreedToTerms
                                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                                    : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                                    }`}
                            >
                                <span className="flex items-center justify-center gap-2">
                                    <span className="material-icons">check_circle</span>
                                    {t('disclaimer.agreeAndContinue')}
                                </span>
                            </button>
                        </div>

                        {/* Legal Reference */}
                        <p className="text-xs text-center text-gray-400 dark:text-gray-500">
                            {t('disclaimer.legalNote')}
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Terms and Conditions Modal */}
            <TermsConditionsModal
                isOpen={showTermsModal}
                onClose={() => setShowTermsModal(false)}
            />
        </div>
    );
}

