export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export type SkillData = {
    id: string;
    years: number;
    level: SkillLevel;
    aliases: string;
};

export type SkillCategoryData = {
    id: string;
    aliases: string;
    skills: readonly SkillData[];
};
