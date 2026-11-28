export const SITE = {
    url: 'https://bohdanchik.com',
    domain: 'bohdanchik.com',
    themeColor: '#030603',
    ogImage: {
        path: '/og.png',
        width: 1200,
        height: 630,
    },
} as const;

export const PROFILE = {
    givenName: 'Bohdan',
    familyName: 'Markov',
    alias: 'Bohdanchik',
    email: 'contact@bohdanchik.com',
    countryCode: 'UA',
} as const;

export const FULL_NAME = `${PROFILE.givenName} ${PROFILE.familyName}`;

export const LINKS = {
    github: 'https://github.com/Tankonyako/',
    linkedin: 'https://www.linkedin.com/in/bohdan-markov-a57710280/',
    telegram: 'https://t.me/AA_bhd',
    studio: 'https://bandy.sh',
} as const;

export const HANDLES = {
    github: 'Tankonyako',
    telegram: '@AA_bhd',
    discord: 'ftsu',
} as const;

export const CONTACT = {
    endpoint: '/api/contact',
    turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '',
    maxBodyBytes: 16_384,
    topics: ['project', 'collab', 'job', 'hi'],
    limits: {
        name: 100,
        email: 254,
        message: 4000,
    },
} as const;

export const MOTION = {
    frameMs: 60,
} as const;

export const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
