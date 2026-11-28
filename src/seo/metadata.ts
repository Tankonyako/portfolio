import type { Metadata, Viewport } from 'next';
import { PROFILE, SITE } from '@/constants';
import { getMessages } from '@/i18n';
import { localePaths, ogLocales, type Locale } from '@/i18n/config';

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: SITE.themeColor,
    colorScheme: 'dark',
};

export function buildMetadata(locale: Locale): Metadata
{
    const { meta } = getMessages(locale);
    const image = {
        url: SITE.ogImage.path,
        width: SITE.ogImage.width,
        height: SITE.ogImage.height,
        alt: meta.ogImageAlt,
    };

    return {
        metadataBase: new URL(SITE.url),
        title: meta.title,
        description: meta.description,
        keywords: meta.keywords,
        applicationName: SITE.domain,
        authors: [{ name: meta.personName, url: SITE.url }],
        creator: meta.personName,
        publisher: meta.personName,
        category: 'technology',
        alternates: {
            canonical: localePaths[locale],
            languages: {
                'en': localePaths.en,
                'uk': localePaths.uk,
                'x-default': localePaths.en,
            },
        },
        openGraph: {
            type: 'profile',
            url: localePaths[locale],
            alternateLocale: Object.values(ogLocales).filter((og) => og !== ogLocales[locale]),
            siteName: SITE.domain,
            title: meta.title,
            description: meta.description,
            locale: ogLocales[locale],
            firstName: PROFILE.givenName,
            lastName: PROFILE.familyName,
            username: PROFILE.alias,
            images: [image],
        },
        twitter: {
            card: 'summary_large_image',
            title: meta.title,
            description: meta.description,
            images: [image],
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                'index': true,
                'follow': true,
                'max-image-preview': 'large',
                'max-snippet': -1,
                'max-video-preview': -1,
            },
        },
        icons: {
            icon: [
                { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
                { url: '/icons/app/favicon-32.png', type: 'image/png', sizes: '32x32' },
                { url: '/icons/app/icon-192.png', type: 'image/png', sizes: '192x192' },
            ],
            apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
        },
        manifest: '/manifest.webmanifest',
        formatDetection: {
            telephone: false,
            address: false,
            email: false,
        },
    };
}
