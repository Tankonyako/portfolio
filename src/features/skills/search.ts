export type SearchSource = {
    id: string;
    terms: string[];
    aliases: string;
    categoryTerms: string[];
    categoryAliases: string;
};

export type IndexedSkill = {
    id: string;
    keys: string[];
    categoryKeys: string[];
};

export type Conversion = {
    kind: 'translit' | 'layout';
    from: string;
    to: string;
};

export type SearchResult = {
    scores: Map<string, number>;
    conversion: Conversion | null;
    highlights: string[];
};

const STRONG_MATCH = 2.8;
const CATEGORY_WEIGHT = 0.7;

const LATIN_KEYS = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`";
const RUSSIAN_KEYS = 'йцукенгшщзхъфывапролджэячсмитьбюё';
const UKRAINIAN_KEYS = "йцукенгшщзхїфівапролджєячсмитьбю'";

const TRANSLIT: Record<string, string> = {
    а: 'a',
    б: 'b',
    в: 'v',
    г: 'g',
    ґ: 'g',
    д: 'd',
    е: 'e',
    є: 'ye',
    ж: 'zh',
    з: 'z',
    и: 'i',
    і: 'i',
    ї: 'yi',
    й: 'y',
    к: 'k',
    л: 'l',
    м: 'm',
    н: 'n',
    о: 'o',
    п: 'p',
    р: 'r',
    с: 's',
    т: 't',
    у: 'u',
    ф: 'f',
    х: 'h',
    ц: 'ts',
    ч: 'ch',
    ш: 'sh',
    щ: 'sch',
    ъ: '',
    ы: 'y',
    ь: '',
    э: 'e',
    ю: 'yu',
    я: 'ya',
};

const SEPARATOR = /[^a-z0-9а-яіїєґ#+]+/;

export function normalize(value: string): string
{
    return value.toLowerCase().replace(/ё/g, 'е').replace(new RegExp(SEPARATOR, 'g'), '');
}

function words(value: string): string[]
{
    return value.toLowerCase().replace(/ё/g, 'е').split(SEPARATOR).filter(Boolean);
}

function keysOf(terms: string[], aliases: string): string[]
{
    const tokens = words(`${terms.join(' ')} ${aliases}`);

    return [...new Set([...terms, ...tokens].map(normalize))].filter(Boolean);
}

export function swapLayout(value: string): string
{
    return [...value]
        .map((char) =>
        {
            const russian = RUSSIAN_KEYS.indexOf(char);
            const cyrillic = russian >= 0 ? russian : UKRAINIAN_KEYS.indexOf(char);

            if (cyrillic >= 0)
            {
                return LATIN_KEYS[cyrillic];
            }

            const latin = LATIN_KEYS.indexOf(char);

            return latin >= 0 ? RUSSIAN_KEYS[latin] : char;
        })
        .join('');
}

export function transliterate(value: string): string
{
    return [...value].map((char) => TRANSLIT[char] ?? char).join('');
}

export function editDistance(a: string, b: string): number
{
    if (Math.abs(a.length - b.length) > 2)
    {
        return 9;
    }

    const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i]);

    for (let j = 1; j <= b.length; j++)
    {
        d[0]![j] = j;
    }

    for (let i = 1; i <= a.length; i++)
    {
        for (let j = 1; j <= b.length; j++)
        {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            const row = d[i]!;
            const prev = d[i - 1]!;

            row[j] = Math.min(prev[j]! + 1, row[j - 1]! + 1, prev[j - 1]! + cost);

            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
            {
                row[j] = Math.min(row[j]!, d[i - 2]![j - 2]! + 1);
            }
        }
    }

    return d[a.length]![b.length]!;
}

function matchToken(token: string, keys: string[]): number
{
    if (!token)
    {
        return 0;
    }

    let best = 0;

    for (const key of keys)
    {
        if (key === token)
        {
            return 5;
        }

        if (key.startsWith(token))
        {
            best = Math.max(best, 4);
        }
        else if (token.length >= 2 && key.includes(token))
        {
            best = Math.max(best, 3);
        }
    }

    if (best || token.length < 4)
    {
        return best;
    }

    const threshold = token.length >= 7 ? 2 : 1;

    for (const key of keys)
    {
        const prefix = key.length > token.length ? editDistance(token, key.slice(0, token.length)) : 9;
        const distance = Math.min(editDistance(token, key), prefix);

        if (distance <= threshold)
        {
            best = Math.max(best, 2 - distance * 0.5);
        }
    }

    return best;
}

export function createIndex(sources: SearchSource[]): IndexedSkill[]
{
    return sources.map((source) => ({
        id: source.id,
        keys: keysOf(source.terms, source.aliases),
        categoryKeys: keysOf(source.categoryTerms, source.categoryAliases),
    }));
}

const conversions: { kind: Conversion['kind'] | null; convert: (token: string) => string }[] = [
    { kind: null, convert: (token) => token },
    { kind: 'translit', convert: transliterate },
    { kind: 'layout', convert: swapLayout },
];

function scoreTokens(index: IndexedSkill[], tokens: string[]): Map<string, [average: number, lowest: number]>
{
    const joined = tokens.join('');
    const scores = new Map<string, [number, number]>();

    for (const skill of index)
    {
        let total = 0;
        let lowest = 9;
        let matched = true;

        for (const token of tokens)
        {
            const score = Math.max(
                matchToken(token, skill.keys),
                matchToken(token, skill.categoryKeys) * CATEGORY_WEIGHT,
            );

            if (!score)
            {
                matched = false;
            }

            total += score;
            lowest = Math.min(lowest, score);
        }

        if (!matched && tokens.length > 1)
        {
            const score = matchToken(joined, skill.keys);

            if (score)
            {
                matched = true;
                total = score * tokens.length;
                lowest = score;
            }
        }

        if (matched)
        {
            scores.set(skill.id, [total / tokens.length, lowest]);
        }
    }

    return scores;
}

export function searchSkills(index: IndexedSkill[], query: string): SearchResult
{
    const raw = query.toLowerCase().split(/\s+/).filter(Boolean);
    const result: SearchResult = { scores: new Map(), conversion: null, highlights: raw };

    for (const { kind, convert } of conversions)
    {
        const converted = raw.map(convert);
        const tokens = converted.map(normalize);

        if (kind && tokens.every((token, i) => token === normalize(raw[i]!)))
        {
            continue;
        }

        if (tokens.some((token) => !token || (kind && token.length < 2)))
        {
            continue;
        }

        const scores = scoreTokens(index, tokens);

        if (!scores.size)
        {
            continue;
        }

        const strong = Math.max(...[...scores.values()].map(([, lowest]) => lowest)) >= STRONG_MATCH;

        for (const [id, [average, lowest]] of scores)
        {
            if (!strong || lowest >= STRONG_MATCH)
            {
                result.scores.set(id, average);
            }
        }

        if (kind)
        {
            result.conversion = { kind, from: raw.join(' '), to: converted.join(' ') };
        }

        result.highlights = [...new Set([...converted, ...raw])].sort((a, b) => b.length - a.length);
        break;
    }

    return result;
}
