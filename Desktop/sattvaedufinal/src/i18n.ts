import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import kn from './locales/kn.json';
import en from './locales/en.json';
import hi from './locales/hi.json';

// Get stored language or default to English
const storedLanguage = typeof window !== 'undefined'
    ? localStorage.getItem('sattva-language') || 'en'
    : 'en';

i18n
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: en },
            hi: { translation: hi },
            kn: { translation: kn }
        },
        lng: storedLanguage,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;

// Language options - English first
export const languages = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' }
];

