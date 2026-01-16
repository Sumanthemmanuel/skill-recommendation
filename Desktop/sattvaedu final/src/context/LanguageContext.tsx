import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

export interface Language {
    code: string;
    name: string;
    nativeName: string;
    flag: string;
}

export const LANGUAGES: Language[] = [
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' }
];

interface LanguageContextType {
    currentLanguage: Language;
    changeLanguage: (languageCode: string) => void;
    languages: Language[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const { i18n } = useTranslation();
    const [currentLanguage, setCurrentLanguage] = useState<Language>(
        LANGUAGES.find(lang => lang.code === i18n.language) || LANGUAGES[0]
    );

    useEffect(() => {
        const savedLanguage = localStorage.getItem('sattva-language');
        if (savedLanguage) {
            const lang = LANGUAGES.find(l => l.code === savedLanguage);
            if (lang) {
                setCurrentLanguage(lang);
                i18n.changeLanguage(savedLanguage);
                document.documentElement.lang = savedLanguage;
            }
        }
    }, [i18n]);

    const changeLanguage = (languageCode: string) => {
        const language = LANGUAGES.find(lang => lang.code === languageCode);
        if (language) {
            setCurrentLanguage(language);
            i18n.changeLanguage(languageCode);
            document.documentElement.lang = languageCode;
            localStorage.setItem('sattva-language', languageCode);
        }
    };

    return (
        <LanguageContext.Provider value={{ currentLanguage, changeLanguage, languages: LANGUAGES }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
