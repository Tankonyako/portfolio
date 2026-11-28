export type Values = Record<string, string | number>;

export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

export function format(template: string, values: Values = {}): string
{
    return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

export function plural(locale: string, count: number, forms: PluralForms, values: Values = {}): string
{
    const rule = new Intl.PluralRules(locale).select(count);

    return format(forms[rule] ?? forms.other, { count, ...values });
}
