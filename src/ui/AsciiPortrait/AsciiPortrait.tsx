'use client';

import { type PointerEvent, useEffect, useRef } from 'react';
import { MOTION } from '@/constants';
import { prefersReducedMotion } from '@/lib/motion';
import { createGlitch, portraitFrame, type Glitch, type Pointer, type PortraitRow } from './frame';
import styles from './AsciiPortrait.module.css';

type RowNodes = {
    row: HTMLDivElement;
    before: HTMLSpanElement;
    hot: HTMLSpanElement;
    after: HTMLSpanElement;
};

type Props = {
    art: readonly string[];
    label: string;
};

const COLS = 90;
const INTRO_DELAY = 300;
const INTRO_DURATION = 1600;
const GLITCH_CHANCE = 0.07;
const PADDING = 12;

function paint(nodes: RowNodes[], frame: PortraitRow[]): void
{
    frame.forEach((line, i) =>
    {
        const node = nodes[i];

        if (!node)
        {
            return;
        }

        node.before.textContent = line.before;
        node.hot.textContent = line.hot;
        node.after.textContent = line.after;
        node.row.dataset.tone = line.tone;
        node.row.style.setProperty('--shift', `${line.shift}ch`);
    });
}

function collectRows(root: HTMLElement): RowNodes[]
{
    return Array.from(root.children, (row) =>
    {
        const [before, hot, after] = Array.from(row.children) as HTMLSpanElement[];

        return {
            row: row as HTMLDivElement,
            before: before!,
            hot: hot!,
            after: after!,
        };
    });
}

export function AsciiPortrait({ art, label }: Props)
{
    const root = useRef<HTMLDivElement>(null);
    const pointer = useRef<Pointer | null>(null);

    useEffect(() =>
    {
        const element = root.current;

        if (!element)
        {
            return;
        }

        const nodes = collectRows(element);

        if (prefersReducedMotion())
        {
            paint(nodes, portraitFrame({
                art,
                cols: COLS,
                reveal: 1,
                glitch: null,
                pointer: null,
            }));

            return;
        }

        const mountedAt = Date.now();
        let glitch: Glitch | null = null;
        let loop: number | undefined;

        const progress = (now: number) =>
        {
            const rect = element.getBoundingClientRect();
            const viewport = window.innerHeight;
            const scrolled = (viewport * 0.95 - rect.top) / (rect.height * 0.85);
            const timed = (now - mountedAt - INTRO_DELAY) / INTRO_DURATION;

            return Math.min(1, Math.max(0, scrolled), Math.max(0, timed));
        };

        const tick = () =>
        {
            const now = Date.now();

            if (glitch && now > glitch.until)
            {
                glitch = null;
            }

            if (!glitch && Math.random() < GLITCH_CHANCE)
            {
                glitch = createGlitch(art.length, now);
            }

            const frame = portraitFrame({
                art,
                cols: COLS,
                reveal: progress(now),
                glitch,
                pointer: pointer.current,
            });

            paint(nodes, frame);
        };

        const observer = new IntersectionObserver(([entry]) =>
        {
            window.clearInterval(loop);
            loop = entry?.isIntersecting ? window.setInterval(tick, MOTION.frameMs) : undefined;
        });

        observer.observe(element);

        return () =>
        {
            observer.disconnect();
            window.clearInterval(loop);
        };
    }, [art]);

    const track = (event: PointerEvent<HTMLDivElement>) =>
    {
        const rect = event.currentTarget.getBoundingClientRect();

        pointer.current = {
            col: ((event.clientX - rect.left - PADDING) / (rect.width - PADDING * 2)) * COLS,
            row: ((event.clientY - rect.top - PADDING) / (rect.height - PADDING * 2)) * art.length,
        };
    };

    const release = () =>
    {
        pointer.current = null;
    };

    return (
        <div className={styles.frame}>
            <div
                ref={root}
                role="img"
                aria-label={label}
                className={styles.art}
                onPointerMove={track}
                onPointerLeave={release}
                onPointerCancel={release}
            >
                {art.map((_, i) => (
                    <div key={i} className={styles.row}>
                        <span />
                        <span className={styles.hot} />
                        <span />
                    </div>
                ))}
            </div>
        </div>
    );
}
