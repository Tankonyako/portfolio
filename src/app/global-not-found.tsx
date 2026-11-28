import type { Metadata } from 'next';
import { getMessages } from '@/i18n';
import { defaultLocale } from '@/i18n/config';
import { Document } from '@/sections/Document';
import { Button, Splash, Text } from '@/ui';

const { notFound } = getMessages(defaultLocale);

export const metadata: Metadata = {
    title: notFound.title,
    description: notFound.description,
    robots: { index: false },
};

export default function GlobalNotFound()
{
    return (
        <Document locale={defaultLocale}>
            <Splash>
                <Text variant="code">{notFound.code}</Text>
                <Text as="h1" variant="subtitle">{notFound.message}</Text>
                <Button href="/">{notFound.back}</Button>
            </Splash>
        </Document>
    );
}
