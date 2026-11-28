import type { Locale } from './config';
import { en, type Messages } from './messages/en';
import { uk } from './messages/uk';

const catalog: Record<Locale, Messages> = { en, uk };

export function getMessages(locale: Locale): Messages
{
    return catalog[locale];
}

export type { Messages };
