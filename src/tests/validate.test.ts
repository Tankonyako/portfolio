import { describe, expect, it } from 'vitest';
import { parseContact, validateContact } from '@/features/contact/validate';

describe('validateContact', () =>
{
    it('accepts a complete message', () =>
    {
        expect(validateContact({
            name: 'Ada',
            email: 'ada@example.com',
            topic: 'project',
            message: 'Hello',
        })).toEqual([]);
    });

    it('reports every missing field', () =>
    {
        expect(validateContact({
            name: ' ',
            email: 'not-an-email',
            topic: 'hi',
            message: '',
        })).toEqual(['name', 'email', 'message']);
    });
});

describe('parseContact', () =>
{
    const valid = {
        name: 'Ada',
        email: 'ada@example.com',
        topic: 'job',
        message: 'Hello',
        token: 'abc',
        website: '',
    };

    it('accepts a valid payload', () =>
    {
        expect(parseContact(valid)).toEqual(valid);
    });

    it('rejects unknown topics, oversized fields and non-objects', () =>
    {
        expect(parseContact({ ...valid, topic: 'spam' })).toBeNull();
        expect(parseContact({ ...valid, message: 'x'.repeat(4001) })).toBeNull();
        expect(parseContact('text')).toBeNull();
    });
});
