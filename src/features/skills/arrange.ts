import type { SkillGroup, SkillItem } from './model';

export const sortKeys = ['level', 'years', 'az'] as const;

export type SortKey = (typeof sortKeys)[number];

export type ArrangedGroup = Omit<SkillGroup, 'skills'> & {
    skills: SkillItem[];
    total: number;
    collapsible: boolean;
};

type ArrangeOptions = {
    sort: SortKey;
    scores: ReadonlyMap<string, number> | null;
    expanded: ReadonlySet<string>;
};

const COLLAPSED_SIZE = 6;
const COLLAPSE_AFTER = 8;

const comparators: Record<SortKey, (a: SkillItem, b: SkillItem) => number> = {
    level: (a, b) => b.level - a.level || b.years - a.years,
    years: (a, b) => b.years - a.years || b.level - a.level,
    az: (a, b) => a.name.localeCompare(b.name),
};

export function arrangeSkills(groups: SkillGroup[], { sort, scores, expanded }: ArrangeOptions)
{
    const compare = comparators[sort];
    const score = (skill: SkillItem) => scores?.get(skill.id) ?? 0;
    const arranged: ArrangedGroup[] = [];
    let count = 0;

    for (const group of groups)
    {
        const skills = group.skills
            .filter((skill) => !scores || score(skill) > 0)
            .sort((a, b) => score(b) - score(a) || compare(a, b));

        if (!skills.length)
        {
            continue;
        }

        count += skills.length;

        const collapsible = !scores && skills.length > COLLAPSE_AFTER;
        const visible = collapsible && !expanded.has(group.id) ? skills.slice(0, COLLAPSED_SIZE) : skills;

        arranged.push({
            ...group,
            skills: visible,
            total: skills.length,
            collapsible,
        });
    }

    return { groups: arranged, count };
}

export function splitMatch(name: string, highlights: readonly string[]): [string, string, string]
{
    const lower = name.toLowerCase();

    for (const highlight of highlights)
    {
        const at = highlight ? lower.indexOf(highlight) : -1;

        if (at >= 0)
        {
            return [name.slice(0, at), name.slice(at, at + highlight.length), name.slice(at + highlight.length)];
        }
    }

    return [name, '', ''];
}
