import { describe, expect, it } from 'vitest';
import { createRateLimiter } from '@/server/rate-limit';

describe('createRateLimiter', () =>
{
    const options = { requests: 2, windowMs: 1000, maxKeys: 100 };

    it('blocks a key after the limit', () =>
    {
        const limiter = createRateLimiter(options);

        expect(limiter.consume('a', 0)).toBe(true);
        expect(limiter.consume('a', 10)).toBe(true);
        expect(limiter.consume('a', 20)).toBe(false);
        expect(limiter.consume('b', 20)).toBe(true);
    });

    it('allows the key again after the window', () =>
    {
        const limiter = createRateLimiter(options);

        limiter.consume('a', 0);
        limiter.consume('a', 10);

        expect(limiter.consume('a', 1011)).toBe(true);
    });

    it('checks without recording', () =>
    {
        const limiter = createRateLimiter({ ...options, requests: 1 });

        expect(limiter.allows('a', 0)).toBe(true);
        expect(limiter.allows('a', 0)).toBe(true);
        limiter.consume('a', 0);
        expect(limiter.allows('a', 5)).toBe(false);
    });
});
