import { globalIgnores } from 'eslint/config';
import globals from 'globals';

import type { EslintConfig } from '../types.ts';

export type SetupConfig = {
  /**
   * Runtime environments whose globals are declared.
   *
   * @default { browser: true, node: true }
   */
  env?: {
    browser?: boolean;
    node?: boolean;
  };
};

/**
 * Builds the setup layer of the shared ESLint flat config.
 *
 * Declares the global ignore patterns first and then the shared language
 * options: ECMAScript 2022, ES2021 globals plus the browser and Node globals selected by `env`, and the
 * module parser configuration.
 *
 * @param props - Optional runtime environments.
 *
 * @returns The ESLint configuration for the setup layer.
 */
export function setup(props: SetupConfig = {}) {
  const { browser = true, node = true } = props.env ?? {};

  return [
    globalIgnores([
      '**/.git',
      '**/.vscode',
      '**/coverage',
      '**/dist',
      '**/node_modules',
      '**/pnpm-lock.*',
      '**/rules.ts',
    ], 'ignores'),
    {
      languageOptions: {
        ecmaVersion: 2022,
        globals: {
          ...(browser && globals.browser),
          ...globals.es2021,
          ...(node && globals.node),
          ...(browser && {
            document: 'readonly',
            navigator: 'readonly',
            window: 'readonly',
          }),
        },
        parserOptions: {
          ecmaFeatures: {
            jsx: true,
          },
          ecmaVersion: 2022,
          sourceType: 'module',
        },
        sourceType: 'module',
      },
      name: 'setup',
    },
  ] as EslintConfig[];
}
