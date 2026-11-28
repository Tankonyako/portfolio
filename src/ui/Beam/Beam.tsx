import type { Ref } from 'react';
import styles from './Beam.module.css';

type Props = {
    ref?: Ref<HTMLDivElement>;
};

export function Beam({ ref }: Props)
{
    return <div ref={ref} className={styles.beam} aria-hidden="true" />;
}
