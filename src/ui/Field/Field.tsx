import type { ReactNode } from 'react';
import styles from './Field.module.css';

type Props = {
    label: string;
    required?: boolean;
    wide?: boolean;
    error?: string | null;
    children: ReactNode;
};

export function Field({ label, required = false, wide = false, error, children }: Props)
{
    return (
        <label className={styles.field} data-wide={wide || undefined}>
            <span className={styles.label} data-required={required || undefined}>
                {label}
            </span>
            {children}
            {error && <span className={styles.error}>{error}</span>}
        </label>
    );
}
