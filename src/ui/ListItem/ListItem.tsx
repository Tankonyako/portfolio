import type { ComponentType, HTMLAttributes, ReactNode, SVGProps } from 'react';
import styles from './ListItem.module.css';

type Props = Omit<HTMLAttributes<HTMLLIElement>, 'title'> & {
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    title: ReactNode;
    note?: string | null;
    aside?: ReactNode;
    meta?: ReactNode;
};

export function ListItem({ icon: Icon, title, note, aside, meta, ...props }: Props)
{
    return (
        <li {...props} className={styles.item}>
            <Icon className={styles.icon} width={22} height={22} aria-hidden="true" />

            <span className={styles.body}>
                <span className={styles.title}>{title}</span>
                {note && <span className={styles.note}>{note}</span>}
            </span>

            {aside}
            {meta && <span className={styles.meta}>{meta}</span>}
        </li>
    );
}

export function Mark({ children }: { children: ReactNode })
{
    return <mark className={styles.mark}>{children}</mark>;
}
