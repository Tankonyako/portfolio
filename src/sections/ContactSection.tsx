import DiscordIcon from '@public/icons/channels/discord.svg';
import EmailIcon from '@public/icons/channels/email.svg';
import GithubIcon from '@public/icons/channels/github.svg';
import LinkedinIcon from '@public/icons/channels/linkedin.svg';
import TelegramIcon from '@public/icons/channels/telegram.svg';
import { FULL_NAME, HANDLES, LINKS, PROFILE } from '@/constants';
import { ContactForm } from '@/features/contact/ContactForm';
import { CopyChannel } from '@/features/contact/CopyChannel';
import type { Messages } from '@/i18n';
import { Channel, GlitchText, Section, Stack, Text } from '@/ui';

type Props = {
    copy: Messages['contact'];
};

export function ContactSection({ copy }: Props)
{
    const links = [
        {
            href: `mailto:${PROFILE.email}`,
            label: copy.channels.email,
            value: PROFILE.email,
            icon: <EmailIcon width={24} height={24} />,
        },
        {
            href: LINKS.telegram,
            label: copy.channels.telegram,
            value: HANDLES.telegram,
            icon: <TelegramIcon width={24} height={24} />,
        },
        {
            href: LINKS.linkedin,
            label: copy.channels.linkedin,
            value: FULL_NAME,
            icon: <LinkedinIcon width={24} height={24} />,
        },
        {
            href: LINKS.github,
            label: copy.channels.github,
            value: HANDLES.github,
            icon: <GithubIcon width={24} height={24} />,
        },
    ];

    return (
        <Section id="contact">
            <GlitchText as="h2" variant="section" text={copy.title} />

            <Stack direction="row" gap="lg" align="stretch" wrap>
                <Stack gap="sm" grow>
                    <Text variant="lead">{copy.intro}</Text>

                    {links.map((link) => (
                        <Channel key={link.href} {...link} />
                    ))}

                    <CopyChannel
                        icon={<DiscordIcon width={24} height={24} />}
                        label={copy.channels.discord}
                        value={HANDLES.discord}
                        copyHint={copy.clipboard.copy}
                        copiedHint={copy.clipboard.copied}
                    />
                </Stack>

                <ContactForm copy={copy} />
            </Stack>
        </Section>
    );
}
