import en from './en.json';
import ar from './ar.json';

export const LOCALES = ['en', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_STORAGE_KEY = 'portfolio-locale';
export const THEME_STORAGE_KEY = 'portfolio-theme';

const messages = { en, ar } as const;

export type Messages = typeof en;

export function isLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'ar';
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === 'ar' ? 'en' : 'ar';
}

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
