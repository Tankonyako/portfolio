import 'server-only';

export type ServerEnv = {
    telegramBotToken: string;
    telegramUserIds: string[];
    turnstileSecretKey: string;
};

function read(key: string): string
{
    return process.env[key]?.trim() ?? '';
}

export function serverEnv(): ServerEnv
{
    return {
        telegramBotToken: read('TELEGRAM_BOT_TOKEN'),
        telegramUserIds: read('TELEGRAM_USER_IDS')
            .split(',')
            .map((id) => id.trim())
            .filter(Boolean),
        turnstileSecretKey: read('TURNSTILE_SECRET_KEY'),
    };
}
