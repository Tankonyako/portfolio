import type { Messages } from '@/i18n';
import { localePaths, locales, type Locale } from '@/i18n/config';
import { Bar, Button, LocaleSwitch, Logo, ScrambleText, Stack } from '@/ui';

type Props = {
    locale: Locale;
    copy: Messages['nav'];
};

export function SiteHeader({ locale, copy }: Props)
{
    const links = [
        { href: '#skills', label: copy.skills, accent: false },
        { href: '#about', label: copy.about, accent: false },
        { href: '#contact', label: copy.contact, accent: true },
    ];
    const languages = locales.map((code) => ({
        code,
        label: copy.locales[code],
        href: localePaths[code],
    }));

    return (
        <Bar as="header" edge="bottom">
            <Logo href="#top" title={copy.home} />

            <Stack as="nav" direction="row" gap="xs" align="center" aria-label={copy.label}>
                {links.map((link) => (
                    <Button key={link.href} href={link.href} size="sm" variant={link.accent ? 'solid' : 'outline'}>
                        <ScrambleText text={link.label} />
                    </Button>
                ))}

                <LocaleSwitch options={languages} current={locale} title={copy.language} />
            </Stack>
        </Bar>
    );
}
