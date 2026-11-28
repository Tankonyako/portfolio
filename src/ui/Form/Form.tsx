import type { FormHTMLAttributes, ReactNode } from 'react';
import styles from './Form.module.css';

type Props = FormHTMLAttributes<HTMLFormElement> & {
    children: ReactNode;
};

export function Form({ children, ...props }: Props)
{
    return (
        <form {...props} noValidate className={styles.form}>
            {children}
        </form>
    );
}

export function FormRow({ children }: { children: ReactNode })
{
    return <div className={styles.row}>{children}</div>;
}
