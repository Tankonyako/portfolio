import type { ReactNode } from 'react';
import styles from './Section.module.css';

type Props = {
    id: string;
    children: ReactNode;
};

export function Section({ id, children }: Props)
{
    return (
        <section id={id} className={styles.section}>
            {children}
        </section>
    );
}
