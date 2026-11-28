'use client';

import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { NBSP } from '@/lib/glyphs';
import { MOTION } from '@/constants';
import { prefersReducedMotion } from '@/lib/motion';
import { createBurst, decodeDuration, decodeFrame, type Burst, type Glyph } from './decode';
import styles from './GlitchText.module.css';

type Tag = 'h1' | 'h2' | 'h3' | 'p';

type Variant = 'display' | 'tagline' | 'section' | 'card';

type Props = {
    text: string;
    as?: Tag;
    variant: Variant;
    gap?: number;
    startAt?: 'load' | 'visible';
    delay?: number;
    bursts?: boolean;
};

type Frame = {
    glyphs: Glyph[];
    skew: number;
    shift: number;
};

const BURST_MEAN_INTERVAL = 2000;
const REPLAY_OFFSET = 300;

function settled(text: string): Glyph[]
{
    return [...text].map((char) => ({
        char: char === ' ' ? NBSP : char,
        phase: 'done',
        x: 0,
        y: 0,
    }));
}

export function GlitchText({
    text,
    as: Element = 'p',
    variant,
    gap = 55,
    startAt = 'visible',
    delay = 0,
    bursts = false,
}: Props)
{
    const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
    const replay = useRef<() => void>(() =>
    {});
    const [frame, setFrame] = useState<Frame | null>(null);

    useEffect(() =>
    {
        const element = ref.current;

        if (!element || prefersReducedMotion())
        {
            return;
        }

        const duration = decodeDuration(text, gap);
        let start: number | null = null;
        let burst: Burst | null = null;
        let loop: number | undefined;
        let burstTimer: number | undefined;

        const render = () =>
        {
            const now = Date.now();

            if (burst && now > burst.until)
            {
                burst = null;
            }

            setFrame({
                glyphs: start === null ? settled(text) : decodeFrame(text, start, gap, now, burst),
                skew: burst?.skew ?? 0,
                shift: burst?.shift ?? 0,
            });

            const decoding = start !== null && now < start + duration;

            if (!decoding && !burst)
            {
                window.clearInterval(loop);
                loop = undefined;
            }
        };

        const run = () =>
        {
            if (loop === undefined)
            {
                loop = window.setInterval(render, MOTION.frameMs);
            }

            render();
        };

        const scheduleBurst = () =>
        {
            const wait = -Math.log(1 - Math.random()) * BURST_MEAN_INTERVAL;

            burstTimer = window.setTimeout(() =>
            {
                if (start === null || Date.now() > start + duration)
                {
                    burst = createBurst(text.length, Date.now());
                    run();
                }

                scheduleBurst();
            }, wait);
        };

        const begin = (at: number) =>
        {
            start = at;
            run();

            if (bursts)
            {
                scheduleBurst();
            }
        };

        replay.current = () =>
        {
            const now = Date.now();

            if (start !== null && now < start + duration)
            {
                return;
            }

            start = now - REPLAY_OFFSET;

            if (bursts)
            {
                burst = createBurst(text.length, now);
            }

            run();
        };

        let observer: IntersectionObserver | undefined;

        if (startAt === 'load')
        {
            begin(performance.timeOrigin + delay);
        }
        else
        {
            observer = new IntersectionObserver(
                ([entry]) =>
                {
                    if (!entry?.isIntersecting)
                    {
                        return;
                    }

                    observer?.disconnect();
                    begin(Date.now() + delay);
                },
                { rootMargin: '0px 0px -12% 0px' },
            );
            observer.observe(element);
        }

        return () =>
        {
            observer?.disconnect();
            window.clearInterval(loop);
            window.clearTimeout(burstTimer);

            replay.current = () =>
            {};
        };
    }, [text, gap, startAt, delay, bursts]);

    const { glyphs, skew, shift } = frame ?? { glyphs: settled(text), skew: 0, shift: 0 };
    const isHeading = Element !== 'p';

    return (
        <Element
            ref={ref}
            className={styles.text}
            data-variant={variant}
            aria-label={isHeading ? text : undefined}
            onMouseEnter={() => replay.current()}
        >
            {!isHeading && <span className="sr-only">{text}</span>}
            <span
                aria-hidden="true"
                className={styles.word}
                style={{ '--skew': `${skew}deg`, '--shift': `${shift}px` } as CSSProperties}
            >
                {glyphs.map((glyph, i) => (
                    <span
                        key={i}
                        className={styles.glyph}
                        data-phase={glyph.phase}
                        style={
                            {
                                '--x': `${glyph.x}px`,
                                '--y': `${glyph.y}px`,
                                '--hit': glyph.color,
                            } as CSSProperties
                        }
                    >
                        {glyph.char}
                    </span>
                ))}
            </span>
        </Element>
    );
}
