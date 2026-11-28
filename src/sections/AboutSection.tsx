import type { Messages } from '@/i18n';
import { Card, GlitchText, Grid, Section, Stack, Text } from '@/ui';

type Props = {
    copy: Messages['about'];
};

export function AboutSection({ copy }: Props)
{
    return (
        <Section id="about">
            <Grid min={320} gap="xl">
                <Stack gap="md">
                    <GlitchText as="h2" variant="section" text={copy.title} />
                    <Text variant="body">{copy.body}</Text>
                </Stack>

                <Stack gap="sm">
                    <Text as="h3" variant="muted">{copy.languagesTitle}</Text>

                    <Stack as="dl" gap="sm">
                        {copy.languages.map((language) => (
                            <Card key={language.name} variant="row">
                                <Text as="dt" variant="strong">{language.name}</Text>
                                <Text as="dd">{language.level}</Text>
                            </Card>
                        ))}
                    </Stack>
                </Stack>
            </Grid>
        </Section>
    );
}
