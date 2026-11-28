import type { ReactNode } from 'react';
import styles from './Notice.module.css';

type Props = {
    log?: readonly string[];
    title: string;
    children: ReactNode;
};

export function Notice({ log = [], title, children }: Props)
{
    return (
        <div role="status" className={styles.notice}>
            {log.map((line) => (
                <span key={line} className={styles.log}>
                    {line}
                </span>
            ))}

            <span className={styles.title}>{title}</span>
            <span>{children}</span>
        </div>
    );
}

export function Highlight({ children }: { children: ReactNode })
{
    return <span className={styles.highlight}>{children}</span>;
}
