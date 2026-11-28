import 'server-only';

export const ATTEMPT_LIMIT = {
    requests: 10,
    windowMs: 10 * 60 * 1000,
    maxKeys: 10_000,
} as const;

export const DELIVERY_LIMIT = {
    requests: 1,
    windowMs: 3 * 60 * 60 * 1000,
    maxKeys: 10_000,
} as const;

export const SERVICES = {
    turnstileVerify: 'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    telegramApi: 'https://api.telegram.org',
    timeoutMs: 8000,
} as const;
