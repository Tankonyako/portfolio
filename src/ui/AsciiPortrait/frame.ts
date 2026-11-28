import { NOISE, pick } from '@/lib/glyphs';

export type Glitch = {
    row: number;
    length: number;
    shift: number;
    until: number;
};

export type Pointer = {
    col: number;
    row: number;
};

export type PortraitRow = {
    before: string;
    hot: string;
    after: string;
    shift: number;
    tone: 'base' | 'pink' | 'cyan';
};

type FrameInput = {
    art: readonly string[];
    cols: number;
    reveal: number;
    glitch: Glitch | null;
    pointer: Pointer | null;
};

const SCAN_DEPTH = 6;
const POINTER_RADIUS = 6;
const CELL_ASPECT = 0.6;

const noisy = (line: string, keepSpace: number) =>
    line.replace(/./g, (char) => (char === ' ' && Math.random() < keepSpace ? ' ' : pick(NOISE)));

export function createGlitch(rows: number, now: number): Glitch
{
    return {
        row: Math.floor(Math.random() * rows),
        length: 1 + Math.floor(Math.random() * 4),
        shift: Math.floor(Math.random() * 9) - 4,
        until: now + 90 + Math.random() * 140,
    };
}

export function portraitFrame({ art, cols, reveal, glitch, pointer }: FrameInput): PortraitRow[]
{
    const front = reveal * (art.length + SCAN_DEPTH);

    return art.map((source, r) =>
    {
        let line = source.padEnd(cols, ' ');
        let shift = 0;
        let tone: PortraitRow['tone'] = 'base';

        if (r > front)
        {
            line = ' '.repeat(cols);
        }
        else if (r > front - SCAN_DEPTH)
        {
            line = noisy(line, 0.9);
        }

        if (glitch && r >= glitch.row && r < glitch.row + glitch.length)
        {
            shift = glitch.shift;
            tone = Math.random() < 0.5 ? 'cyan' : 'pink';
            line = line.replace(/[^ ]/g, (char) => (Math.random() < 0.35 ? pick(NOISE) : char));
        }

        if (pointer)
        {
            const dy = r - pointer.row;

            if (Math.abs(dy) < POINTER_RADIUS)
            {
                const half = Math.sqrt(POINTER_RADIUS ** 2 - dy ** 2) / CELL_ASPECT;
                const from = Math.max(0, Math.ceil(pointer.col - half));
                const to = Math.min(cols, Math.floor(pointer.col + half) + 1);

                if (to > from)
                {
                    return {
                        before: line.slice(0, from),
                        hot: noisy(line.slice(from, to), 0.8),
                        after: line.slice(to),
                        shift,
                        tone,
                    };
                }
            }
        }

        return {
            before: line,
            hot: '',
            after: '',
            shift,
            tone,
        };
    });
}
