import type { MetadataRoute } from 'next';
import { SITE } from '@/constants';
import { getMessages } from '@/i18n';
import { defaultLocale } from '@/i18n/config';

export default function manifest(): MetadataRoute.Manifest
{
    const { meta } = getMessages(defaultLocale);

    return {
        name: meta.title,
        short_name: SITE.domain,
        description: meta.description,
        start_url: '/',
        display: 'standalone',
        background_color: SITE.themeColor,
        theme_color: SITE.themeColor,
        icons: [
            { src: '/icons/app/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icons/app/icon-512.png', sizes: '512x512', type: 'image/png' },
            {
                src: '/icons/app/icon-maskable-512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'maskable',
            },
        ],
    };
}
