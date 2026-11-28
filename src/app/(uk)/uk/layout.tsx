import type { ReactNode } from 'react';
import { buildMetadata, viewport as siteViewport } from '@/seo/metadata';
import { Document } from '@/sections/Document';

export const metadata = buildMetadata('uk');

export const viewport = siteViewport;

type Props = {
    children: ReactNode;
};

export default function Layout({ children }: Props)
{
    return <Document locale="uk">{children}</Document>;
}
