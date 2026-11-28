import 'server-only';

type Options = {
    requests: number;
    windowMs: number;
    maxKeys: number;
};

export type RateLimiter = {
    allows: (key: string, now?: number) => boolean;
    consume: (key: string, now?: number) => boolean;
};

export function createRateLimiter({ requests, windowMs, maxKeys }: Options): RateLimiter
{
    const hits = new Map<string, number[]>();

    const recent = (key: string, now: number) => (hits.get(key) ?? []).filter((time) => time > now - windowMs);

    const prune = (now: number) =>
    {
        for (const key of hits.keys())
        {
            if (!recent(key, now).length)
            {
                hits.delete(key);
            }
        }
    };

    return {
        allows: (key, now = Date.now()) => recent(key, now).length < requests,
        consume: (key, now = Date.now()) =>
        {
            const times = recent(key, now);
            const allowed = times.length < requests;

            if (allowed)
            {
                times.push(now);
            }

            hits.set(key, times);

            if (hits.size > maxKeys)
            {
                prune(now);
            }

            return allowed;
        },
    };
}
