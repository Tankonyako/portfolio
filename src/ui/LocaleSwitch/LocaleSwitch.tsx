'use client';

import { useRouter } from 'next/navigation';
import { useState, type CSSProperties } from 'react';
import { prefersReducedMotion } from '@/lib/motion';
import styles from './LocaleSwitch.module.css';

type Option = {
    code: string;
    label: string;
    href: string;
};

type Props = {
    options: readonly Option[];
    current: string;
    title: string;
};

const ROLL_MS = 360;

export function LocaleSwitch({ options, current, title }: Props)
{
    const router = useRouter();
    const start = Math.max(0, options.findIndex((option) => option.code === current));
    const [index, setIndex] = useState(start);

    const roll = () =>
    {
        const next = (index + 1) % options.length;
        const target = options[next];

        if (!target)
        {
            return;
        }

        setIndex(next);
        router.prefetch(target.href);
        window.setTimeout(() => router.push(target.href, { scroll: false }), prefersReducedMotion() ? 0 : ROLL_MS);
    };

    return (
        <button
            type="button"
            className={styles.switch}
            aria-label={title}
            title={title}
            onClick={roll}
        >
            <span className={styles.window} aria-hidden="true">
                <span className={styles.drum} style={{ '--index': index } as CSSProperties}>
                    {options.map((option) => (
                        <span key={option.code} className={styles.face}>
                            {option.label}
                        </span>
                    ))}
                </span>
            </span>
            <span className="sr-only">{options[index]?.label}</span>
        </button>
    );
}
