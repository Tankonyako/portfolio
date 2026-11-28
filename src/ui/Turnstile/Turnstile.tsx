'use client';

import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { TURNSTILE_SCRIPT } from '@/constants';

export type TurnstileHandle = {
    reset: () => void;
};

type Props = {
    siteKey: string;
    label: string;
    onToken: (token: string | null) => void;
    ref?: Ref<TurnstileHandle>;
};

let scriptPromise: Promise<void> | null = null;

function loadScript(): Promise<void>
{
    scriptPromise ??= new Promise((resolve, reject) =>
    {
        const script = document.createElement('script');

        script.src = TURNSTILE_SCRIPT;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('turnstile'));
        document.head.appendChild(script);
    });

    return scriptPromise;
}

export function Turnstile({ siteKey, label, onToken, ref }: Props)
{
    const container = useRef<HTMLDivElement>(null);
    const widget = useRef<string | null>(null);
    const handleToken = useRef(onToken);

    useEffect(() =>
    {
        handleToken.current = onToken;
    });

    useImperativeHandle(ref, () => ({
        reset: () =>
        {
            if (widget.current && window.turnstile)
            {
                window.turnstile.reset(widget.current);
            }

            handleToken.current(null);
        },
    }));

    useEffect(() =>
    {
        const element = container.current;

        if (!element)
        {
            return;
        }

        let cancelled = false;

        const mount = async () =>
        {
            await loadScript();

            if (cancelled || !window.turnstile)
            {
                return;
            }

            widget.current = window.turnstile.render(element, {
                'sitekey': siteKey,
                'theme': 'dark',
                'size': 'flexible',
                'callback': (token) => handleToken.current(token),
                'expired-callback': () => handleToken.current(null),
                'error-callback': () => handleToken.current(null),
            });
        };

        const observer = new IntersectionObserver(
            ([entry]) =>
            {
                if (entry?.isIntersecting)
                {
                    observer.disconnect();
                    mount().catch(() => handleToken.current(null));
                }
            },
            { rootMargin: '400px' },
        );

        observer.observe(element);

        return () =>
        {
            cancelled = true;
            observer.disconnect();

            if (widget.current && window.turnstile)
            {
                window.turnstile.remove(widget.current);
                widget.current = null;
            }
        };
    }, [siteKey]);

    return <div ref={container} aria-label={label} role="group" />;
}
