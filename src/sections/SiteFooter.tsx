import { LINKS, PROFILE } from '@/constants';
import type { Messages } from '@/i18n';
import { format } from '@/i18n/format';
import { rich } from '@/i18n/rich';
import { Bar, Stack, Text, TextLink } from '@/ui';

type Props = {
    copy: Messages['footer'];
    channels: Messages['contact']['channels'];
};

export function SiteFooter({ copy, channels }: Props)
{
    const year = new Date().getFullYear();
    const links = [
        { href: LINKS.github, label: channels.github },
        { href: LINKS.linkedin, label: channels.linkedin },
        { href: LINKS.telegram, label: channels.telegram },
        { href: `mailto:${PROFILE.email}`, label: channels.email },
    ];

    return (
        <Bar as="footer" edge="top">
            <Text variant="soft">
                {format(copy.rights, { year })}
                {' · '}
                {rich(copy.madeBy, {
                    studio: (chunk) => (
                        <TextLink href={LINKS.studio} strong>
                            {chunk}
                        </TextLink>
                    ),
                })}
            </Text>

            <Stack as="ul" direction="row" gap="lg" wrap>
                {links.map((link) => (
                    <li key={link.href}>
                        <TextLink href={link.href} rel="me noopener">
                            {link.label}
                        </TextLink>
                    </li>
                ))}
            </Stack>
        </Bar>
    );
}
