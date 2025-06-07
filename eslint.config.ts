import { FlatCompat } from '@eslint/eslintrc'
import js from '@eslint/js'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import prettierFlat from 'eslint-config-prettier/flat'
import reactPlugin from 'eslint-plugin-react'
import reactHooksPlugin from 'eslint-plugin-react-hooks'

const compat = new FlatCompat({
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
})

export default [
  { ignores: ['**/.next/**', '**/node_modules/**'] },
  ...compat.extends(require.resolve('@vercel/style-guide/eslint/next')),
  ...compat.extends('plugin:storybook/recommended'),
  prettierFlat,
  {
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      },
      globals: {
        process: 'readonly',
        window: 'readonly',
        document: 'readonly',
        React: 'readonly',
        JSX: 'readonly',
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      ...reactHooksPlugin.configs.recommended.rules,
      '@typescript-eslint/consistent-type-imports': 'error',
      'max-lines': [
        'warn',
        { max: 250, skipBlankLines: true, skipComments: true },
      ],
      '@next/next/no-html-link-for-pages': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { caughtErrors: 'none' }],
      'no-console': ['error', { allow: ['warn', 'error'] }],
      'react-hooks/rules-of-hooks': 'warn',
    },
  },
  {
    files: ['client/**/src/**/*.{js,jsx,ts,tsx}'],
    rules: {},
  },
  {
    files: ['packages/**/*.{js,jsx,ts,tsx}'],
    rules: {},
  },
  {
    files: ['packages/storybook/**/*.{js,ts,jsx,tsx}'],
    rules: {
      'no-console': 'off',
    },
  },
]
