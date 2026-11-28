import 'server-only';
import { SERVICES } from './constants';

const ENTITIES: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
};

export function escapeHtml(value: string): string
{
    return value.replace(/[&<>"]/g, (char) => ENTITIES[char] ?? char);
}

export async function sendToUsers(token: string, userIds: string[], html: string): Promise<boolean>
{
    const deliveries = await Promise.allSettled(
        userIds.map((userId) =>
            fetch(`${SERVICES.telegramApi}/bot${token}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: userId,
                    text: html,
                    parse_mode: 'HTML',
                    link_preview_options: { is_disabled: true },
                }),
                signal: AbortSignal.timeout(SERVICES.timeoutMs),
            })),
    );

    return deliveries.some((delivery) => delivery.status === 'fulfilled' && delivery.value.ok);
}
