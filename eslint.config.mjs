import { defineConfig, globalIgnores } from 'eslint/config';
import stylistic from '@stylistic/eslint-plugin';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
    ...nextVitals,
    ...nextTs,
    {
        plugins: {
            '@stylistic': stylistic,
        },
        rules: {
            curly: ['error', 'all'],
            eqeqeq: ['error', 'always'],
            'prefer-const': 'error',
            'no-else-return': 'error',
            '@typescript-eslint/consistent-type-imports': 'error',
            '@stylistic/brace-style': ['error', 'allman', { allowSingleLine: false }],
            '@stylistic/indent': ['error', 4, { SwitchCase: 1 }],
            '@stylistic/jsx-indent-props': ['error', 4],
            '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
            '@stylistic/jsx-quotes': ['error', 'prefer-double'],
            '@stylistic/semi': ['error', 'always'],
            '@stylistic/comma-dangle': ['error', 'always-multiline'],
            '@stylistic/list-style': [
                'error',
                {
                    overrides: {
                        '{}': { singleLine: { spacing: 'always' } },
                        ObjectExpression: { singleLine: { spacing: 'always', maxItems: 3 } },
                    },
                },
            ],
            '@stylistic/arrow-parens': ['error', 'always'],
            '@stylistic/operator-linebreak': ['error', 'before'],
            '@stylistic/eol-last': ['error', 'always'],
            '@stylistic/no-trailing-spaces': 'error',
            '@stylistic/no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0 }],
            '@stylistic/max-len': ['error', { code: 120, ignoreStrings: true, ignoreTemplateLiterals: true }],
            '@stylistic/member-delimiter-style': 'error',
            '@stylistic/padding-line-between-statements': [
                'error',
                { blankLine: 'always', prev: '*', next: 'return' },
                { blankLine: 'always', prev: ['const', 'let'], next: '*' },
                { blankLine: 'any', prev: ['const', 'let'], next: ['const', 'let'] },
                { blankLine: 'always', prev: '*', next: 'block-like' },
                { blankLine: 'always', prev: 'block-like', next: '*' },
            ],
        },
    },
    globalIgnores(['.next/**', 'out/**', 'next-env.d.ts']),
]);
