export const KANA = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン';
export const HALF_KANA = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ';
export const NOISE = `${HALF_KANA}01`;
export const NBSP = '\u00A0';
export const RAIN = 'アイウエオカキクケコサシスセソ01ABCDEF<>/{}#$%';

export function pick(alphabet: string, random: () => number = Math.random): string
{
    return alphabet[Math.floor(random() * alphabet.length)] ?? ' ';
}

export function scramble(target: string, progress: number, alphabet = HALF_KANA): string
{
    if (progress >= 1)
    {
        return target;
    }

    let out = '';

    for (let i = 0; i < target.length; i++)
    {
        const char = target[i]!;

        out += char === ' ' || (progress > 0 && i < progress * target.length) ? char : pick(alphabet);
    }

    return out;
}

export function seeded(seed: number): () => number
{
    let state = seed >>> 0;

    return () =>
    {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;

        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
