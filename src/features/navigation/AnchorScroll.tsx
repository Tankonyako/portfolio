'use client';

import { useEffect } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

export function AnchorScroll()
{
    useEffect(() =>
    {
        const handle = (event: MouseEvent) =>
        {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey)
            {
                return;
            }

            const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
            const target = link && document.getElementById(link.hash.slice(1));

            if (!target)
            {
                return;
            }

            event.preventDefault();
            target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
        };

        document.addEventListener('click', handle);

        return () => document.removeEventListener('click', handle);
    }, []);

    return null;
}
