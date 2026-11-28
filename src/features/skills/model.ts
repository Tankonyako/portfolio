import { skillCategories, type SkillCategoryId, type SkillId } from '@/content/skills';
import type { SkillLevel } from '@/content/types';
import type { Messages } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { format, plural } from '@/i18n/format';
import { en } from '@/i18n/messages/en';

export type SkillItem = {
    id: SkillId;
    name: string;
    note: string | null;
    years: number;
    level: SkillLevel;
    yearsLabel: string;
    levelLabel: string;
    terms: string[];
    aliases: string;
};

export type SkillGroup = {
    id: SkillCategoryId;
    title: string;
    terms: string[];
    aliases: string;
    skills: SkillItem[];
};

export function buildSkillGroups(locale: Locale, messages: Messages): SkillGroup[]
{
    const copy = messages.skills;

    return skillCategories.map((category) => ({
        id: category.id,
        title: copy.categories[category.id],
        terms: [copy.categories[category.id], en.skills.categories[category.id]],
        aliases: category.aliases,
        skills: category.skills.map((skill) =>
        {
            const note = copy.notes[skill.id] ?? null;

            return {
                id: skill.id,
                name: copy.names[skill.id],
                note,
                years: skill.years,
                level: skill.level,
                yearsLabel: plural(locale, skill.years, copy.years),
                levelLabel: format(copy.proficiency, { level: skill.level }),
                terms: [copy.names[skill.id], en.skills.names[skill.id], note ?? ''],
                aliases: skill.aliases,
            };
        }),
    }));
}
