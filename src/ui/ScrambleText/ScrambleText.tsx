'use client';

import { useEffect, useRef, useState } from 'react';
import { MOTION } from '@/constants';
import { scramble } from '@/lib/glyphs';
import { prefersReducedMotion } from '@/lib/motion';

type Props = {
    text: string;
    duration?: number;
};

export function ScrambleText({ text, duration = 400 }: Props)
{
    const [shown, setShown] = useState(text);
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() =>
    {
        const trigger = ref.current?.parentElement;

        if (!trigger)
        {
            return;
        }

        let loop: number | undefined;

        const play = () =>
        {
            if (loop !== undefined || prefersReducedMotion())
            {
                return;
            }

            const start = Date.now();

            loop = window.setInterval(() =>
            {
                const progress = (Date.now() - start) / duration;

                setShown(scramble(text, progress));

                if (progress >= 1)
                {
                    window.clearInterval(loop);
                    loop = undefined;
                }
            }, MOTION.frameMs);
        };

        trigger.addEventListener('mouseenter', play);

        return () =>
        {
            trigger.removeEventListener('mouseenter', play);
            window.clearInterval(loop);
        };
    }, [text, duration]);

    return <span ref={ref}>{shown}</span>;
}
