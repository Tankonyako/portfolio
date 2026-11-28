import { describe, expect, it } from 'vitest';
import { arrangeSkills, splitMatch } from '@/features/skills/arrange';
import type { SkillGroup, SkillItem } from '@/features/skills/model';

function skill(id: string, level: number, years: number): SkillItem
{
    return {
        id: id as SkillItem['id'],
        name: id,
        note: null,
        years,
        level: level as SkillItem['level'],
        yearsLabel: `${years}`,
        levelLabel: `${level}`,
        terms: [id],
        aliases: '',
    };
}

const group: SkillGroup = {
    id: 'backend',
    title: 'Backend',
    terms: ['Backend'],
    aliases: '',
    skills: Array.from({ length: 10 }, (_, i) => skill(`s${i}`, (i % 5) + 1, i)),
};

describe('arrangeSkills', () =>
{
    it('collapses long groups to six items', () =>
    {
        const { groups, count } = arrangeSkills([group], { sort: 'level', scores: null, expanded: new Set() });

        expect(count).toBe(10);
        expect(groups[0]?.skills).toHaveLength(6);
        expect(groups[0]?.collapsible).toBe(true);
    });

    it('shows every item when expanded', () =>
    {
        const { groups } = arrangeSkills([group], { sort: 'level', scores: null, expanded: new Set(['backend']) });

        expect(groups[0]?.skills).toHaveLength(10);
    });

    it('sorts by years', () =>
    {
        const { groups } = arrangeSkills([group], { sort: 'years', scores: null, expanded: new Set(['backend']) });

        expect(groups[0]?.skills[0]?.id).toBe('s9');
    });

    it('keeps only scored skills and orders them by score', () =>
    {
        const scores = new Map([['s1', 2], ['s2', 5]]);
        const { groups, count } = arrangeSkills([group], { sort: 'az', scores, expanded: new Set() });

        expect(count).toBe(2);
        expect(groups[0]?.skills.map((item) => item.id)).toEqual(['s2', 's1']);
        expect(groups[0]?.collapsible).toBe(false);
    });
});

describe('splitMatch', () =>
{
    it('splits around the first highlight found', () =>
    {
        expect(splitMatch('Next.js', ['next'])).toEqual(['', 'Next', '.js']);
    });

    it('returns the whole name without a match', () =>
    {
        expect(splitMatch('Docker', ['vue'])).toEqual(['Docker', '', '']);
    });
});
