import { describe, expect, it } from 'vitest';
import { createIndex, editDistance, searchSkills, swapLayout, transliterate } from '@/features/skills/search';

const index = createIndex([
    {
        id: 'nextjs',
        terms: ['Next.js'],
        aliases: 'next nextjs некст',
        categoryTerms: ['Frontend'],
        categoryAliases: 'фронтенд front',
    },
    {
        id: 'docker',
        terms: ['Docker'],
        aliases: 'докер контейнеры',
        categoryTerms: ['DevOps & Cloud'],
        categoryAliases: 'девопс devops',
    },
    {
        id: 'payments',
        terms: ['Payments', 'WayForPay · LiqPay · Stripe'],
        aliases: 'платежі оплата stripe',
        categoryTerms: ['Backend'],
        categoryAliases: 'бекенд backend',
    },
]);

describe('searchSkills', () =>
{
    it('finds skills by exact name', () =>
    {
        const result = searchSkills(index, 'docker');

        expect([...result.scores.keys()]).toEqual(['docker']);
        expect(result.conversion).toBeNull();
    });

    it('finds skills by Cyrillic aliases', () =>
    {
        expect([...searchSkills(index, 'платежі').scores.keys()]).toEqual(['payments']);
    });

    it('tolerates typos', () =>
    {
        expect(searchSkills(index, 'dokcer').scores.has('docker')).toBe(true);
    });

    it('fixes a wrong keyboard layout', () =>
    {
        const result = searchSkills(index, 'вщслук');

        expect(result.scores.has('docker')).toBe(true);
        expect(result.conversion).toEqual({ kind: 'layout', from: 'вщслук', to: 'docker' });
    });

    it('matches by category', () =>
    {
        expect(searchSkills(index, 'frontend').scores.has('nextjs')).toBe(true);
    });

    it('returns nothing for unknown words', () =>
    {
        expect(searchSkills(index, 'cobol').scores.size).toBe(0);
    });
});

describe('helpers', () =>
{
    it('swaps keyboard layouts both ways', () =>
    {
        expect(swapLayout('вщслук')).toBe('docker');
        expect(swapLayout('docker')).toBe('вщслук');
    });

    it('transliterates Cyrillic', () =>
    {
        expect(transliterate('докер')).toBe('doker');
    });

    it('counts transpositions as one edit', () =>
    {
        expect(editDistance('dokcer', 'docker')).toBe(1);
    });
});
