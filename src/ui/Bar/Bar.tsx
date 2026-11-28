import type { ReactNode } from 'react';
import styles from './Bar.module.css';

type Props = {
    as: 'header' | 'footer';
    edge: 'top' | 'bottom';
    children: ReactNode;
};

export function Bar({ as: Element, edge, children }: Props)
{
    return (
        <Element className={styles.bar} data-edge={edge}>
            {children}
        </Element>
    );
}
