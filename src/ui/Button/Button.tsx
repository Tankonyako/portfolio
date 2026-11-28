import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type Variant = 'outline' | 'solid' | 'dashed' | 'primary';

type Size = 'sm' | 'md' | 'lg';

type Common = {
    variant?: Variant;
    size?: Size;
    block?: boolean;
    children: ReactNode;
};

type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
};

type AsLink = Common & {
    href: string;
    rel?: string;
};

type Props = AsButton | AsLink;

export function Button({ variant = 'outline', size = 'md', block = false, children, ...props }: Props)
{
    const look = {
        'className': styles.button,
        'data-variant': variant,
        'data-size': size,
        'data-block': block || undefined,
    };

    if (props.href !== undefined)
    {
        return (
            <a {...look} href={props.href} rel={props.rel}>
                {children}
            </a>
        );
    }

    return (
        <button type="button" {...props} {...look}>
            {children}
        </button>
    );
}
