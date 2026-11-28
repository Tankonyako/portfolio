import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react';
import type { Space } from '../tokens';
import styles from './Grid.module.css';

type Props = HTMLAttributes<HTMLDivElement> & {
    min: number;
    gap?: Space;
    as?: 'div' | 'form';
    ref?: Ref<HTMLDivElement>;
    children: ReactNode;
};

export function Grid({ min, gap = 'lg', className, style, children, ...props }: Props)
{
    return (
        <div
            {...props}
            className={className ? `${styles.grid} ${className}` : styles.grid}
            style={{ ...style, '--grid-min': `${min}px` } as CSSProperties}
            data-gap={gap}
        >
            {children}
        </div>
    );
}
