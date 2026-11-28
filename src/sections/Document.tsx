import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/config';
import { mono } from '@/styles/fonts';
import '@/styles/globals.css';

type Props = {
    locale: Locale;
    children: ReactNode;
};

export function Document({ locale, children }: Props)
{
    return (
        <html lang={locale} className={mono.variable}>
            <body>{children}</body>
        </html>
    );
}
