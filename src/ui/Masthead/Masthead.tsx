import type { ReactNode } from 'react';
import styles from './Masthead.module.css';

type Props = {
    id: string;
    backdrop: ReactNode;
    children: ReactNode;
};

export function Masthead({ id, backdrop, children }: Props)
{
    return (
        <section id={id} className={styles.masthead}>
            {backdrop}
            <div className={styles.titles}>{children}</div>
        </section>
    );
}
