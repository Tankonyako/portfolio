import type { NextConfig } from 'next';

const svgr = {
    loader: '@svgr/webpack',
    options: {
        icon: true,
        svgoConfig: {
            plugins: [
                {
                    name: 'preset-default',
                    params: {
                        overrides: {
                            removeViewBox: false,
                        },
                    },
                },
            ],
        },
    },
};

const securityHeaders = [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
];

const nextConfig: NextConfig = {
    output: 'standalone',
    agentRules: false,
    poweredByHeader: false,
    reactStrictMode: true,
    experimental: {
        globalNotFound: true,
    },
    turbopack: {
        root: import.meta.dirname,
        rules: {
            '*.svg': {
                loaders: [svgr],
                as: '*.js',
            },
        },
    },
    async headers()
    {
        return [
            {
                source: '/:path*',
                headers: securityHeaders,
            },
            {
                source: '/icons/:path*',
                headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }],
            },
        ];
    },
};

export default nextConfig;
