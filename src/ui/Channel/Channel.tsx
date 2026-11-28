import type { ReactNode } from 'react';
import styles from './Channel.module.css';

type Props = {
    icon: ReactNode;
    label: string;
    value: ReactNode;
} & (
    | { href: string; onClick?: undefined; title?: undefined }
    | { href?: undefined; onClick: () => void; title: string }
);

export function Channel({ icon, label, value, ...action }: Props)
{
    const content = (
        <>
            <span className={styles.icon} aria-hidden="true">
                {icon}
            </span>
            <strong className={styles.label}>{label}</strong>
            <span className={styles.value} aria-live={action.href ? undefined : 'polite'}>
                {value}
            </span>
        </>
    );

    if (action.href !== undefined)
    {
        return (
            <a href={action.href} rel="me noopener" className={styles.channel}>
                {content}
            </a>
        );
    }

    return (
        <button type="button" title={action.title} className={styles.channel} onClick={action.onClick}>
            {content}
        </button>
    );
}
