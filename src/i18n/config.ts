export const locales = ['en', 'uk'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const ogLocales: Record<Locale, string> = {
    en: 'en_US',
    uk: 'uk_UA',
};

export const localePaths: Record<Locale, string> = {
    en: '/',
    uk: '/uk',
};
