import type { CSSProperties } from 'react';
import { pick, RAIN, seeded } from '@/lib/glyphs';
import styles from './MatrixRain.module.css';

const COLUMNS = 22;
const GLYPHS_PER_COLUMN = 46;
const SEED = 20260;

function createColumns()
{
    const random = seeded(SEED);

    return Array.from({ length: COLUMNS }, (_, i) =>
    {
        const text = Array.from({ length: GLYPHS_PER_COLUMN }, () => pick(RAIN, random)).join('\n');

        return {
            text,
            style: {
                '--left': `${(i * 4.6 + random() * 2).toFixed(1)}%`,
                '--duration': `${(9 + random() * 12).toFixed(1)}s`,
                '--delay': `${(-random() * 20).toFixed(1)}s`,
            } as CSSProperties,
        };
    });
}

const columns = createColumns();

export function MatrixRain()
{
    return (
        <div className={styles.rain} aria-hidden="true">
            {columns.map((column, i) => (
                <span key={i} className={styles.column} style={column.style}>
                    {column.text}
                </span>
            ))}
        </div>
    );
}
