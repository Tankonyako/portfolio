import { CONTACT } from '@/constants';
import type { ContactRequest } from './validate';

export type SendFailure = 'captcha' | 'rateLimited' | 'failed';

export type SendResult = { ok: true } | { ok: false; reason: SendFailure };

export async function sendContact(payload: ContactRequest): Promise<SendResult>
{
    try
    {
        const response = await fetch(CONTACT.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });

        if (response.ok)
        {
            return { ok: true };
        }

        if (response.status === 429)
        {
            return { ok: false, reason: 'rateLimited' };
        }

        if (response.status === 403)
        {
            return { ok: false, reason: 'captcha' };
        }

        return { ok: false, reason: 'failed' };
    }
    catch
    {
        return { ok: false, reason: 'failed' };
    }
}

type StatusResponse = {
    sent?: boolean;
};

export async function hasSentRecently(): Promise<boolean>
{
    try
    {
        const response = await fetch(CONTACT.endpoint, { cache: 'no-store' });
        const status = (await response.json()) as StatusResponse;

        return status.sent === true;
    }
    catch
    {
        return false;
    }
}
