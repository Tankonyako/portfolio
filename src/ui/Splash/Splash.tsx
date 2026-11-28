import type { ReactNode } from 'react';
import styles from './Splash.module.css';

type Props = {
    children: ReactNode;
};

export function Splash({ children }: Props)
{
    return <main className={styles.splash}>{children}</main>;
}
