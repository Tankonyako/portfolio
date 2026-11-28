import type { ReactNode } from 'react';
import { MatrixRain } from '../MatrixRain/MatrixRain';
import styles from './Page.module.css';

type Props = {
    children: ReactNode;
};

export function Page({ children }: Props)
{
    return (
        <div className={styles.page}>
            <MatrixRain />
            <div className={styles.vignette} aria-hidden="true" />
            {children}
        </div>
    );
}
