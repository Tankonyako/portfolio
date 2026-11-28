import styles from './LevelMeter.module.css';

type Props = {
    value: number;
    max?: number;
    label: string;
};

export function LevelMeter({ value, max = 5, label }: Props)
{
    return (
        <span role="img" aria-label={label} className={styles.meter}>
            {Array.from({ length: max }, (_, i) => (
                <span key={i} className={styles.dot} data-on={i < value} />
            ))}
        </span>
    );
}
