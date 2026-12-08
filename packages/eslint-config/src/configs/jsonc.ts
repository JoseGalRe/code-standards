import plugin from 'eslint-plugin-jsonc';

import type { EslintConfig } from '../types.ts';

export type JsoncConfig = {
  /**
   * Indentation enforced by `jsonc/indent`: a number of spaces or `'tab'`.
   *
   * @default 2
   */
  indent?: 'tab' | number;
};

/**
 * Builds the `jsonc` layer of the shared ESLint flat config.
 *
 * Applies the `eslint-plugin-jsonc` recommended JSON rules plus formatting
 * rules, and returns a second entry that allows comments in `tsconfig.json`
 * and `tsconfig.*.json` files.
 *
 * @param props - Optional JSON indentation.
 *
 * @returns The ESLint configuration for JSONC files.
 */
export function jsonc(props: JsoncConfig = {}) {
  const [plugins, config, linter] = plugin.configs['flat/recommended-with-json'] || [];

  return [
    {
      ...config,
      ...plugins,
      name: 'jsonc',
      rules: {
        ...config?.rules,
        ...linter?.rules,
        'jsonc/array-bracket-spacing': ['error', 'never'],
        'jsonc/comma-style': ['error', 'last'],
        'jsonc/indent': ['error', props.indent ?? 2],
        'jsonc/key-spacing': ['error', {
          afterColon: true,
          beforeColon: false,
        }],
        'jsonc/object-curly-newline': ['error', {
          consistent: true,
          multiline: true,
        }],
        'jsonc/object-curly-spacing': ['error', 'always'],
        'jsonc/object-property-newline': ['error', {
          allowMultiplePropertiesPerLine: true,
        }],
      },
    },
    {
      files: [
        '**/tsconfig.json',
        '**/tsconfig.*.json',
      ],
      name: 'jsonc/tsconfig',
      rules: {
        'jsonc/no-comments': ['off'],
      },
    },
  ] as EslintConfig[];
}
