import { Fragment, type ReactNode } from 'react';
import { format, type Values } from './format';

type Tags = Record<string, (chunk: string) => ReactNode>;

export function rich(template: string, tags: Tags, values: Values = {}): ReactNode
{
    const parts = format(template, values).split(/<(\w+)>(.*?)<\/\1>/g);
    const nodes: ReactNode[] = [];

    for (let i = 0; i < parts.length; i += 3)
    {
        const text = parts[i];
        const tag = parts[i + 1];
        const chunk = parts[i + 2];

        if (text)
        {
            nodes.push(text);
        }

        if (tag !== undefined && chunk !== undefined)
        {
            const render = tags[tag];

            nodes.push(<Fragment key={i}>{render ? render(chunk) : chunk}</Fragment>);
        }
    }

    return nodes;
}
