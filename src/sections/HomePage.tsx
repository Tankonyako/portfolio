import { getMessages } from '@/i18n';
import type { Locale } from '@/i18n/config';
import { JsonLd } from '@/seo/JsonLd';
import { buildStructuredData } from '@/seo/structured-data';
import { AnchorScroll } from '@/features/navigation/AnchorScroll';
import { Container, Page } from '@/ui';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { HeroSection } from './HeroSection';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { SkillsSection } from './SkillsSection';

type Props = {
    locale: Locale;
};

export function HomePage({ locale }: Props)
{
    const messages = getMessages(locale);

    return (
        <Page>
            <Container>
                <SiteHeader locale={locale} copy={messages.nav} />

                <main>
                    <HeroSection copy={messages.hero} />
                    <SkillsSection locale={locale} messages={messages} />
                    <AboutSection copy={messages.about} />
                    <ContactSection copy={messages.contact} />
                </main>

                <SiteFooter copy={messages.footer} channels={messages.contact.channels} />
            </Container>

            <JsonLd data={buildStructuredData(locale)} />
            <AnchorScroll />
        </Page>
    );
}
