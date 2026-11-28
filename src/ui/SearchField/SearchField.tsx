import type { InputHTMLAttributes } from 'react';
import styles from './SearchField.module.css';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> & {
    label: string;
};

export function SearchField({ label, ...props }: Props)
{
    return (
        <label className={styles.search}>
            <svg
                className={styles.icon}
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="m21 21-4.34-4.34" />
                <circle cx="11" cy="11" r="8" />
            </svg>
            <span className="sr-only">{label}</span>
            <input {...props} type="search" className={styles.input} />
        </label>
    );
}
