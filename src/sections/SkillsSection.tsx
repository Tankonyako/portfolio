import { buildSkillGroups } from '@/features/skills/model';
import { SkillsExplorer } from '@/features/skills/SkillsExplorer';
import type { Messages } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { GlitchText, Section, Stack, Text } from '@/ui';

type Props = {
    locale: Locale;
    messages: Messages;
};

export function SkillsSection({ locale, messages }: Props)
{
    const copy = messages.skills;

    return (
        <Section id="skills">
            <Stack direction="row" gap="sm" align="center" justify="between">
                <GlitchText as="h2" variant="section" text={copy.title} />
                <Text as="span" variant="summary">{copy.summary}</Text>
            </Stack>

            <SkillsExplorer
                groups={buildSkillGroups(locale, messages)}
                copy={{
                    searchLabel: copy.searchLabel,
                    searchPlaceholder: copy.searchPlaceholder,
                    sortLabel: copy.sortLabel,
                    sort: copy.sort,
                    sortButton: copy.sortButton,
                    showAll: copy.showAll,
                    showLess: copy.showLess,
                    noMatch: copy.noMatch,
                    hint: copy.hint,
                }}
            />
        </Section>
    );
}
