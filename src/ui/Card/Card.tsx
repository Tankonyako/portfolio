import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Card.module.css';

type Props = HTMLAttributes<HTMLDivElement> & {
    variant: 'card' | 'panel' | 'empty' | 'row';
    children: ReactNode;
};

export function Card({ variant, children, ...props }: Props)
{
    return (
        <div {...props} className={styles.card} data-variant={variant}>
            {children}
        </div>
    );
}
