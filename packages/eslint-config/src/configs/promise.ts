import plugin from 'eslint-plugin-promise';

import type { EslintConfig, FilesConfig } from '../types.ts';

/**
 * Builds the `promise` layer of the shared ESLint flat config.
 *
 * Applies the `eslint-plugin-promise` flat recommended rules for TypeScript
 * and TSX files.
 *
 * @param props - Optional `files` globs that replace the layer default.
 *
 * @returns The ESLint configuration for the promise plugin.
 */
export function promise(props: FilesConfig = {}) {
  const recommended = plugin?.configs?.['flat/recommended'] || {};

  return {
    files: props.files ?? ['**/*.{ts,tsx}'],
    name: 'promise',
    plugins: {
      ...recommended.plugins,
    },
    rules: {
      ...recommended?.rules,
    },
  } as EslintConfig;
}
