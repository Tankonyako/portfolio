import type { ReactNode } from 'react';
import styles from './TextLink.module.css';

type Props = {
    href: string;
    rel?: string;
    strong?: boolean;
    children: ReactNode;
};

export function TextLink({ href, rel, strong = false, children }: Props)
{
    return (
        <a href={href} rel={rel} className={styles.link} data-strong={strong || undefined}>
            {children}
        </a>
    );
}
