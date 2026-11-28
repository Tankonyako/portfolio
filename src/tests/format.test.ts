import { describe, expect, it } from 'vitest';
import { format, plural } from '@/i18n/format';

describe('format', () =>
{
    it('fills placeholders and keeps unknown ones', () =>
    {
        expect(format('{a} and {b}', { a: 1 })).toBe('1 and {b}');
    });
});

describe('plural', () =>
{
    const skill = { one: '{count} skill', other: '{count} skills' };
    const skillUk = {
        one: '{count} навичка',
        few: '{count} навички',
        many: '{count} навичок',
        other: '{count} навички',
    };

    it('uses English forms', () =>
    {
        expect(plural('en', 1, skill)).toBe('1 skill');
        expect(plural('en', 52, skill)).toBe('52 skills');
    });

    it('uses Ukrainian forms', () =>
    {
        expect(plural('uk', 1, skillUk)).toBe('1 навичка');
        expect(plural('uk', 3, skillUk)).toBe('3 навички');
        expect(plural('uk', 5, skillUk)).toBe('5 навичок');
    });
});
