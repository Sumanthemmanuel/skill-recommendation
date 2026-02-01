import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { languages } from '../i18n';

interface LanguageSwitcherProps {
    isHomePage?: boolean;
    isScrolled?: boolean;
}

export default function LanguageSwitcher({ isHomePage = false, isScrolled = true }: LanguageSwitcherProps) {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const currentLanguage = languages.find(l => l.code === i18n.language) || languages[0];

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const changeLanguage = (langCode: string) => {
        i18n.changeLanguage(langCode);
        localStorage.setItem('sattva-language', langCode);
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all ${isHomePage && !isScrolled
                    ? 'bg-white/20 hover:bg-white/30 text-white border border-white/40'
                    : 'bg-white/50 dark:bg-gray-800/50 hover:bg-white/80 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100 border border-white/20 dark:border-gray-600 shadow-sm'
                    }`}
                aria-label="Select language"
            >
                <span className="material-icons text-lg">translate</span>
                <span className="text-sm font-medium hidden sm:inline">{currentLanguage.nativeName}</span>
                <span className="material-icons text-sm">{isOpen ? 'expand_less' : 'expand_more'}</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50"
                    >
                        <div className="p-2">
                            <p className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                Select Language
                            </p>
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => changeLanguage(lang.code)}
                                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${i18n.language === lang.code
                                        ? 'bg-primary/10 text-primary dark:text-teal-400'
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                                        }`}
                                >
                                    <span className="text-lg">{lang.code === 'en' ? '🇬🇧' : '🇮🇳'}</span>
                                    <div className="text-left">
                                        <p className="font-medium">{lang.nativeName}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">{lang.name}</p>
                                    </div>
                                    {i18n.language === lang.code && (
                                        <span className="material-icons ml-auto text-sm">check</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
