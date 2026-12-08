import plugin from 'eslint-plugin-antfu';

import type { EslintConfig, FilesConfig } from '../types.ts';

/**
 * Builds the `antfu` layer of the shared ESLint flat config.
 *
 * Enables the `eslint-plugin-antfu` chaining and list-newline rules for
 * TypeScript and TSX files.
 *
 * @param props - Optional `files` globs that replace the layer default.
 *
 * @returns The ESLint configuration for Antfu rules.
 */
export function antfu(props: FilesConfig = {}) {
  return {
    files: props.files ?? ['**/*.{ts,tsx}'],
    name: 'antfu',
    plugins: {
      antfu: plugin,
    },
    rules: {
      'antfu/consistent-chaining': ['error'],
      'antfu/consistent-list-newline': ['error', {
        JSXOpeningElement: false,
      }],
    },
  } as EslintConfig;
}
