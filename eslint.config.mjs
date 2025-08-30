import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { FlatCompat } from '@eslint/eslintrc';
import storybook from 'eslint-plugin-storybook';
import prettierPlugin from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
});

const eslintConfig = [
    ...compat.extends('next/core-web-vitals', 'next/typescript'),
    ...(storybook?.configs?.['flat/recommended'] ?? []),
    eslintConfigPrettier,
    {
        plugins: { prettier: prettierPlugin },
        rules: { 'prettier/prettier': 'error' },
    },
    {
        ignores: ['node_modules/**', '.next/**', 'storybook-static/**', 'coverage/**', 'next-env.d.ts'],
    },
];

export default eslintConfig;
