import { PROFILE } from '@/constants';
import { portrait } from '@/content/portrait';
import type { Messages } from '@/i18n';
import { AsciiPortrait, GlitchText, Masthead } from '@/ui';

type Props = {
    copy: Messages['hero'];
};

export function HeroSection({ copy }: Props)
{
    return (
        <Masthead id="top" backdrop={<AsciiPortrait art={portrait} label={copy.portrait} />}>
            <GlitchText
                as="h1"
                variant="display"
                text={PROFILE.alias.toUpperCase()}
                startAt="load"
                delay={500}
                gap={130}
                bursts
            />
            <GlitchText
                variant="tagline"
                text={copy.role}
                startAt="load"
                delay={2000}
                gap={28}
            />
        </Masthead>
    );
}
