import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import TermsContentKannada from './terms/TermsContentKannada';
import TermsContentHindi from './terms/TermsContentHindi';
import TermsContentEnglish from './terms/TermsContentEnglish';

interface TermsConditionsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function TermsConditionsModal({ isOpen, onClose }: TermsConditionsModalProps) {
    const { i18n } = useTranslation();

    // Get the current language
    const currentLanguage = i18n.language;

    // Select the appropriate content component based on language
    const renderTermsContent = () => {
        switch (currentLanguage) {
            case 'kn':
                return <TermsContentKannada />;
            case 'hi':
                return <TermsContentHindi />;
            case 'en':
            default:
                return <TermsContentEnglish />;
        }
    };

    // Get localized title and close button text
    const getTitle = () => {
        switch (currentLanguage) {
            case 'kn':
                return 'ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು';
            case 'hi':
                return 'नियम और शर्तें';
            default:
                return 'Terms and Conditions';
        }
    };

    const getCloseText = () => {
        switch (currentLanguage) {
            case 'kn':
                return 'ಮುಚ್ಚಿ';
            case 'hi':
                return 'बंद करें';
            default:
                return 'Close';
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-4 md:inset-8 lg:inset-12 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-3">
                                <span className="material-icons text-white text-2xl">description</span>
                                <div>
                                    <h2 className="text-xl font-bold text-white">{getTitle()}</h2>
                                    <p className="text-blue-100 text-sm">smha.co.in</p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                            >
                                <span className="material-icons text-white">close</span>
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 md:p-8 prose prose-sm md:prose-base dark:prose-invert max-w-none">
                            {renderTermsContent()}
                        </div>

                        {/* Footer */}
                        <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-4 bg-gray-50 dark:bg-gray-800/50 shrink-0">
                            <button
                                onClick={onClose}
                                className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
                            >
                                <span className="material-icons">check_circle</span>
                                {getCloseText()}
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
