import type { ReactNode } from 'react';
import styles from './Text.module.css';

type Variant =
    | 'plain'
    | 'body'
    | 'lead'
    | 'soft'
    | 'summary'
    | 'muted'
    | 'small'
    | 'dim'
    | 'error'
    | 'strong'
    | 'subtitle'
    | 'code';

type Props = {
    as?: 'p' | 'span' | 'h1' | 'h3' | 'dt' | 'dd';
    variant?: Variant;
    role?: 'alert' | 'status';
    children: ReactNode;
};

export function Text({ as: Element = 'p', variant = 'plain', role, children }: Props)
{
    return (
        <Element className={styles.text} data-variant={variant} role={role}>
            {children}
        </Element>
    );
}
