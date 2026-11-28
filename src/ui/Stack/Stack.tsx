import { createElement, type HTMLAttributes, type ReactNode, type Ref } from 'react';
import type { Space } from '../tokens';
import styles from './Stack.module.css';

type Props = HTMLAttributes<HTMLElement> & {
    as?: 'div' | 'section' | 'header' | 'footer' | 'nav' | 'main' | 'ul' | 'ol' | 'li' | 'dl' | 'label' | 'span';
    direction?: 'row' | 'column';
    gap?: Space;
    align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
    justify?: 'start' | 'center' | 'end' | 'between';
    wrap?: boolean;
    grow?: boolean;
    span?: 'full';
    ref?: Ref<HTMLElement>;
    children?: ReactNode;
};

export function Stack({
    as = 'div',
    direction = 'column',
    gap = 'none',
    align,
    justify,
    wrap = false,
    grow = false,
    span,
    className,
    children,
    ...props
}: Props)
{
    return createElement(
        as,
        {
            ...props,
            'className': className ? `${styles.stack} ${className}` : styles.stack,
            'data-direction': direction,
            'data-gap': gap,
            'data-align': align,
            'data-justify': justify,
            'data-wrap': wrap || undefined,
            'data-grow': grow || undefined,
            'data-span': span,
        },
        children,
    );
}
