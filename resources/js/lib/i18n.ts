import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

let isInitialized = false;

export function initI18n(locale: string, translations: Record<string, string>): void {
    if (isInitialized) {
        i18n.addResourceBundle(locale, 'translation', translations, true, true);
        i18n.changeLanguage(locale);
        return;
    }

    i18n.use(initReactI18next).init({
        lng: locale,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
        resources: {
            [locale]: {
                translation: translations,
            },
        },
    });

    isInitialized = true;
}

export function updateTranslations(locale: string, translations: Record<string, string>): void {
    i18n.addResourceBundle(locale, 'translation', translations, true, true);
    i18n.changeLanguage(locale);
}

export default i18n;
