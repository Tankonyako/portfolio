import 'server-only';
import { SERVICES } from './constants';

type VerifyResponse = {
    success?: boolean;
};

export async function verifyTurnstile(secret: string, token: string, ip: string | null): Promise<boolean>
{
    if (!token)
    {
        return false;
    }

    const body = new URLSearchParams({ secret, response: token });

    if (ip)
    {
        body.set('remoteip', ip);
    }

    try
    {
        const response = await fetch(SERVICES.turnstileVerify, {
            method: 'POST',
            body,
            signal: AbortSignal.timeout(SERVICES.timeoutMs),
        });
        const result = (await response.json()) as VerifyResponse;

        return result.success === true;
    }
    catch
    {
        return false;
    }
}
