import type { MetadataRoute } from 'next';
import { SITE } from '@/constants';
import { localePaths, locales } from '@/i18n/config';

export default function sitemap(): MetadataRoute.Sitemap
{
    const url = (path: string) => new URL(path, SITE.url).toString();
    const languages = Object.fromEntries(locales.map((locale) => [locale, url(localePaths[locale])]));

    return locales.map((locale) => ({
        url: url(localePaths[locale]),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: locale === 'en' ? 1 : 0.8,
        alternates: { languages },
    }));
}
