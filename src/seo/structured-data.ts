import { LINKS, PROFILE, SITE } from '@/constants';
import { skillCategories } from '@/content/skills';
import { getMessages } from '@/i18n';
import { localePaths, type Locale } from '@/i18n/config';
import { en } from '@/i18n/messages/en';

export function buildStructuredData(locale: Locale)
{
    const { meta } = getMessages(locale);
    const personId = `${SITE.url}/#person`;
    const websiteId = `${SITE.url}/#website`;
    const pageUrl = new URL(localePaths[locale], SITE.url).href;

    const person = {
        '@type': 'Person',
        '@id': personId,
        'name': meta.personName,
        'alternateName': PROFILE.alias,
        'givenName': PROFILE.givenName,
        'familyName': PROFILE.familyName,
        'jobTitle': meta.jobTitle,
        'description': meta.description,
        'url': SITE.url,
        'image': `${SITE.url}${SITE.ogImage.path}`,
        'email': `mailto:${PROFILE.email}`,
        'address': {
            '@type': 'PostalAddress',
            'addressLocality': meta.city,
            'addressCountry': PROFILE.countryCode,
        },
        'sameAs': [LINKS.github, LINKS.linkedin, LINKS.telegram],
        'knowsAbout': skillCategories.flatMap((category) =>
            category.skills.map((skill) => en.skills.names[skill.id])),
        'knowsLanguage': [
            { '@type': 'Language', 'name': 'Ukrainian', 'alternateName': 'uk' },
            { '@type': 'Language', 'name': 'English', 'alternateName': 'en' },
        ],
    };

    const website = {
        '@type': 'WebSite',
        '@id': websiteId,
        'url': SITE.url,
        'name': SITE.domain,
        'inLanguage': locale,
        'publisher': { '@id': personId },
    };

    const page = {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#profile`,
        'url': pageUrl,
        'name': meta.title,
        'description': meta.description,
        'inLanguage': locale,
        'isPartOf': { '@id': websiteId },
        'mainEntity': { '@id': personId },
    };

    return {
        '@context': 'https://schema.org',
        '@graph': [website, person, page],
    };
}
