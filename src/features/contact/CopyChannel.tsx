'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Channel } from '@/ui';

type Props = {
    icon: ReactNode;
    label: string;
    value: string;
    copyHint: string;
    copiedHint: string;
};

const RESET_MS = 1800;

export function CopyChannel({ icon, label, value, copyHint, copiedHint }: Props)
{
    const [copied, setCopied] = useState(false);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    const copy = async () =>
    {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), RESET_MS);
    };

    return (
        <Channel
            icon={icon}
            label={label}
            value={copied ? copiedHint : value}
            title={copyHint}
            onClick={copy}
        />
    );
}
