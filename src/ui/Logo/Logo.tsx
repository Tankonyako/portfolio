import { useId } from 'react';
import styles from './Logo.module.css';

type Props = {
    href: string;
    title: string;
};

const GLYPH = 'M27.06 0V-299.3H123.41Q168.92 -299.3 195.98 -278.59Q223.04 -257.89 223.04 -222.63Q223.04 -202.95 213.81 -188.19Q204.59 -173.43 189.21 -165.23Q173.84 -157.03 155.8 -157.03V-155.8Q175.89 -156.21 192.5 -148.42Q209.1 -140.63 219.35 -125.05Q229.6 -109.47 229.6 -86.51Q229.6 -60.27 217.09 -40.8Q204.59 -21.32 181.63 -10.66Q158.67 0 127.1 0ZM86.51 -49.61H124.64Q144.73 -49.61 156.21 -60.27Q167.69 -70.93 167.69 -89.79Q167.69 -108.65 156.21 -119.51Q144.73 -130.38 124.64 -130.38H86.51ZM86.51 -178.76H122.59Q140.63 -178.76 150.88 -188.39Q161.13 -198.03 161.13 -214.43Q161.13 -231.24 150.88 -240.46Q140.63 -249.69 122.59 -249.69H86.51Z';

export function Logo({ href, title }: Props)
{
    const id = useId();
    const glyph = `${id}-glyph`;
    const band = `${id}-band`;

    return (
        <a href={href} aria-label={title} className={styles.home}>
            <svg className={styles.logo} viewBox="0 0 512 512" aria-hidden="true">
                <defs>
                    <path id={glyph} d={GLYPH} />
                    <clipPath id={band}>
                        <rect x="0" y="226" width="512" height="34" />
                    </clipPath>
                </defs>

                <rect width="512" height="512" rx="96" fill="#030603" />
                <use href={`#${glyph}`} x="52.9" y="406" fill="#FF3D7F" opacity="0.9" />
                <use href={`#${glyph}`} x="76.9" y="406" fill="#3DE1FF" opacity="0.9" />
                <use href={`#${glyph}`} x="64.9" y="406" fill="#8CFF9E" />
                <rect x="60" y="226" width="300" height="34" fill="#030603" />

                <g clipPath={`url(#${band})`}>
                    <use href={`#${glyph}`} x="90.9" y="406" fill="#FFFFFF" />
                </g>

                <rect x="319" y="362" width="104" height="44" fill="#8CFF9E" />
            </svg>
        </a>
    );
}
