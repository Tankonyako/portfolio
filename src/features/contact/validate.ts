import { CONTACT } from '@/constants';

export type Topic = (typeof CONTACT.topics)[number];

export type ContactFields = {
    name: string;
    email: string;
    topic: Topic;
    message: string;
};

export type ContactRequest = ContactFields & {
    token: string;
    website: string;
};

export type FieldError = 'name' | 'email' | 'message';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isTopic(value: unknown): value is Topic
{
    return CONTACT.topics.some((topic) => topic === value);
}

export function validateContact(fields: ContactFields): FieldError[]
{
    const errors: FieldError[] = [];

    if (!fields.name.trim())
    {
        errors.push('name');
    }

    if (!EMAIL.test(fields.email.trim()))
    {
        errors.push('email');
    }

    if (!fields.message.trim())
    {
        errors.push('message');
    }

    return errors;
}

function text(input: Record<string, unknown>, key: string): string
{
    const value = input[key];

    return typeof value === 'string' ? value.trim() : '';
}

export function parseContact(input: unknown): ContactRequest | null
{
    if (typeof input !== 'object' || input === null)
    {
        return null;
    }

    const record = input as Record<string, unknown>;
    const topic = text(record, 'topic');

    if (!isTopic(topic))
    {
        return null;
    }

    const request: ContactRequest = {
        name: text(record, 'name'),
        email: text(record, 'email'),
        topic,
        message: text(record, 'message'),
        token: text(record, 'token'),
        website: text(record, 'website'),
    };

    const tooLong = request.name.length > CONTACT.limits.name
        || request.email.length > CONTACT.limits.email
        || request.message.length > CONTACT.limits.message;

    if (tooLong || validateContact(request).length)
    {
        return null;
    }

    return request;
}
