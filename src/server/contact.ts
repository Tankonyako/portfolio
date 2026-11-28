import 'server-only';
import { CONTACT, SITE } from '@/constants';
import { parseContact, type ContactFields } from '@/features/contact/validate';
import { getMessages } from '@/i18n';
import { defaultLocale } from '@/i18n/config';
import { format } from '@/i18n/format';
import { ATTEMPT_LIMIT, DELIVERY_LIMIT } from './constants';
import { serverEnv } from './env';
import { createRateLimiter } from './rate-limit';
import { escapeHtml, sendToUsers } from './telegram';
import { verifyTurnstile } from './turnstile';

const attempts = createRateLimiter(ATTEMPT_LIMIT);
const deliveries = createRateLimiter(DELIVERY_LIMIT);

function reply(status: number, body: Record<string, unknown> = {}): Response
{
    return Response.json(
        { ok: status === 200, ...body },
        {
            status,
            headers: { 'Cache-Control': 'no-store' },
        },
    );
}

function clientIp(headers: Headers): string | null
{
    const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim();

    return headers.get('x-real-ip') ?? forwarded ?? null;
}

async function readBody(request: Request): Promise<unknown>
{
    const body = await request.text();

    if (body.length > CONTACT.maxBodyBytes)
    {
        return null;
    }

    try
    {
        return JSON.parse(body);
    }
    catch
    {
        return null;
    }
}

function compose(fields: ContactFields): string
{
    const { bot, contact } = getMessages(defaultLocale);
    const line = (label: string, value: string) => `<b>${escapeHtml(label)}</b> ${escapeHtml(value)}`;

    return [
        `<b>${escapeHtml(format(bot.title, { domain: SITE.domain }))}</b>`,
        '',
        line(bot.name, fields.name),
        line(bot.email, fields.email),
        line(bot.topic, contact.form.topics[fields.topic]),
        '',
        escapeHtml(fields.message),
    ].join('\n');
}

export async function handleContact(request: Request): Promise<Response>
{
    const ip = clientIp(request.headers);

    if (Number(request.headers.get('content-length') ?? 0) > CONTACT.maxBodyBytes)
    {
        return reply(413);
    }

    const client = ip ?? 'unknown';

    if (!attempts.consume(client))
    {
        return reply(429);
    }

    if (!deliveries.allows(client))
    {
        return reply(429, { sent: true });
    }

    const contact = parseContact(await readBody(request));

    if (!contact)
    {
        return reply(422);
    }

    if (contact.website)
    {
        return reply(200);
    }

    const env = serverEnv();

    if (env.turnstileSecretKey && !(await verifyTurnstile(env.turnstileSecretKey, contact.token, ip)))
    {
        return reply(403);
    }

    if (!env.telegramBotToken || !env.telegramUserIds.length)
    {
        return reply(503);
    }

    const delivered = await sendToUsers(env.telegramBotToken, env.telegramUserIds, compose(contact));

    if (!delivered)
    {
        return reply(502);
    }

    deliveries.consume(client);

    return reply(200);
}

export function contactStatus(request: Request): Response
{
    const client = clientIp(request.headers) ?? 'unknown';

    return reply(200, { sent: !deliveries.allows(client) });
}
