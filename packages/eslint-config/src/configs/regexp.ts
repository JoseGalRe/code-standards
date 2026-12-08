import plugin from 'eslint-plugin-regexp';

import type { EslintConfig, FilesConfig } from '../types.ts';

/**
 * Builds the `regexp` layer of the shared ESLint flat config.
 *
 * Applies the `eslint-plugin-regexp` flat recommended rules and promotes
 * `regexp/prefer-regexp-test`.
 *
 * @param props - Optional `files` globs that replace the layer default.
 *
 * @returns The ESLint configuration for the regexp plugin.
 */
export function regexp(props: FilesConfig = {}) {
  const eslintRegexp = plugin?.configs?.['flat/recommended'] || {};

  return {
    ...eslintRegexp,
    files: props.files ?? ['**/*.{ts,tsx}'],
    name: 'regexp',
    rules: {
      ...eslintRegexp?.rules,
      'regexp/prefer-regexp-test': ['error'],
    },
  } as EslintConfig;
}
