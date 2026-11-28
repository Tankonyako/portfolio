'use client';

import { useEffect, useId, useRef, useState } from 'react';
import styles from './Dropdown.module.css';

type Option<Value extends string> = {
    value: Value;
    label: string;
};

type Props<Value extends string> = {
    label: string;
    title: string;
    options: readonly Option<Value>[];
    value: Value;
    onChange: (value: Value) => void;
};

export function Dropdown<Value extends string>({ label, title, options, value, onChange }: Props<Value>)
{
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLDivElement>(null);
    const menu = useId();

    useEffect(() =>
    {
        if (!open)
        {
            return;
        }

        const close = (event: Event) =>
        {
            const outside = event instanceof PointerEvent && !root.current?.contains(event.target as Node);
            const escape = event instanceof KeyboardEvent && event.key === 'Escape';

            if (outside || escape)
            {
                setOpen(false);
            }
        };

        document.addEventListener('pointerdown', close);
        document.addEventListener('keydown', close);

        return () =>
        {
            document.removeEventListener('pointerdown', close);
            document.removeEventListener('keydown', close);
        };
    }, [open]);

    return (
        <div ref={root} className={styles.dropdown}>
            <button
                type="button"
                className={styles.trigger}
                aria-label={title}
                aria-expanded={open}
                aria-controls={menu}
                onClick={() => setOpen((current) => !current)}
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                >
                    <path d="M3 6h18" />
                    <path d="M7 12h10" />
                    <path d="M10 18h4" />
                </svg>
                <span className={styles.label}>{label}</span>
            </button>

            <ul id={menu} className={styles.menu} hidden={!open}>
                {options.map((option) => (
                    <li key={option.value}>
                        <button
                            type="button"
                            className={styles.option}
                            aria-pressed={option.value === value}
                            onClick={() =>
                            {
                                setOpen(false);
                                onChange(option.value);
                            }}
                        >
                            {option.label}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
