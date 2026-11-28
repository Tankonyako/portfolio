import type { ReactNode } from 'react';
import { buildMetadata, viewport as siteViewport } from '@/seo/metadata';
import { Document } from '@/sections/Document';

export const metadata = buildMetadata('en');

export const viewport = siteViewport;

type Props = {
    children: ReactNode;
};

export default function Layout({ children }: Props)
{
    return <Document locale="en">{children}</Document>;
}
