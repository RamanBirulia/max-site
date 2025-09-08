import { en } from './locales/en';
import { ru } from './locales/ru';
import { ruGenz } from './locales/ru-genz';

export const languages = {
  en: 'English',
  ru: 'Русский',
  'ru-genz': 'Русский GenZ',
} as const;

export const defaultLang = 'en';

export const translations = {
  en,
  ru,
  'ru-genz': ruGenz,
} as const;

export type Language = keyof typeof languages;
export type TranslationKey = keyof typeof translations.en;

// Utility function to get nested translation values
export function getNestedValue(obj: any, path: string): string {
  return path.split('.').reduce((current, key) => current?.[key], obj) || path;
}

// Main translation function
export function useTranslations(lang: Language = defaultLang) {
  const t = (key: string): string => {
    const translation = translations[lang];
    return getNestedValue(translation, key);
  };

  return { t, lang };
}

// Get language from URL or localStorage
export function getLangFromUrl(url: URL): Language {
  const pathname = url.pathname;
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length > 0) {
    const possibleLang = segments[0] as Language;
    if (possibleLang in languages) {
      return possibleLang;
    }
  }

  return defaultLang;
}

// Get stored language preference
export function getStoredLanguage(): Language {
  if (typeof window === 'undefined') return defaultLang;

  const stored = localStorage.getItem('preferred-language') as Language;
  return stored && stored in languages ? stored : defaultLang;
}

// Store language preference
export function setStoredLanguage(lang: Language) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('preferred-language', lang);
}

// Get current language considering URL and stored preference
export function getCurrentLanguage(url?: URL): Language {
  if (url) {
    const urlLang = getLangFromUrl(url);
    if (urlLang !== defaultLang) return urlLang;
  }

  return getStoredLanguage();
}

// Generate localized URL
export function getLocalizedUrl(path: string, lang: Language): string {
  if (lang === defaultLang) {
    return path;
  }
  return `/${lang}${path === '/' ? '' : path}`;
}

// Remove language prefix from pathname
export function getPathnameWithoutLang(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && segments[0] in languages) {
    return '/' + segments.slice(1).join('/') || '/';
  }
  return pathname;
}
