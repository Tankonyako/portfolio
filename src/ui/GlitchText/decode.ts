import { KANA, NBSP, pick } from '@/lib/glyphs';

export type GlyphPhase = 'hidden' | 'falling' | 'flash' | 'done' | 'hit';

export type Glyph = {
    char: string;
    phase: GlyphPhase;
    x: number;
    y: number;
    color?: string;
};

export type Burst = {
    hits: (BurstHit | null)[];
    skew: number;
    shift: number;
    until: number;
};

type BurstHit = {
    x: number;
    y: number;
    color: string;
    kana: boolean;
};

const LOCK_DELAY = 500;
const FLASH = 120;
const HIT_COLORS = ['#FF3D7F', '#3DE1FF', '#FFFFFF'];

const between = (min: number, max: number) => Math.round(min + Math.random() * (max - min));

export function decodeDuration(text: string, gap: number): number
{
    return LOCK_DELAY + Math.max(0, text.length - 1) * gap + FLASH;
}

export function decodeFrame(text: string, start: number, gap: number, now: number, burst?: Burst | null): Glyph[]
{
    return [...text].map((char, i) =>
    {
        if (char === ' ')
        {
            return {
                char: NBSP,
                phase: 'done',
                x: 0,
                y: 0,
            };
        }

        const hit = burst?.hits[i];

        if (hit)
        {
            return {
                char: hit.kana ? pick(KANA) : char,
                phase: 'hit',
                x: hit.x,
                y: hit.y,
                color: hit.color,
            };
        }

        const born = start + i * gap * 0.5;
        const lock = start + LOCK_DELAY + i * gap;

        if (now < born)
        {
            return {
                char: pick(KANA),
                phase: 'hidden',
                x: 0,
                y: -20,
            };
        }

        if (now < lock)
        {
            return {
                char: pick(KANA),
                phase: 'falling',
                x: 0,
                y: Math.max(0, Math.round((born + 160 - now) / 8)),
            };
        }

        if (now < lock + FLASH)
        {
            return {
                char,
                phase: 'flash',
                x: 0,
                y: 0,
            };
        }

        return {
            char,
            phase: 'done',
            x: 0,
            y: 0,
        };
    });
}

export function createBurst(length: number, now: number): Burst
{
    const hits = Array.from({ length }, () =>
        Math.random() < 0.5
            ? {
                x: between(-12, 12),
                y: between(-6, 6),
                color: HIT_COLORS[Math.floor(Math.random() * HIT_COLORS.length)]!,
                kana: Math.random() < 0.6,
            }
            : null);

    return {
        hits,
        skew: between(-8, 8),
        shift: between(-10, 10),
        until: now + 110 + Math.random() * 200,
    };
}
