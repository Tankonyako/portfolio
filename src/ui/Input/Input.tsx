import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import styles from './Input.module.css';

export function Input(props: InputHTMLAttributes<HTMLInputElement>)
{
    return <input {...props} className={styles.input} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>)
{
    return <select {...props} className={styles.input} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>)
{
    return <textarea {...props} className={`${styles.input} ${styles.area}`} />;
}

export function Honeypot(props: InputHTMLAttributes<HTMLInputElement>)
{
    return <input {...props} type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className={styles.trap} />;
}
