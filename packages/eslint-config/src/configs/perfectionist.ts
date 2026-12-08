import plugin from 'eslint-plugin-perfectionist';

import type { EslintConfig, FilesConfig } from '../types.ts';

export type PerfectionistConfig = FilesConfig & {
  /**
   * Sort direction of every perfectionist rule.
   *
   * @default 'asc', or 'desc' with `type: 'line-length'`
   */
  order?: 'asc' | 'desc';
  /**
   * Sorting algorithm of every perfectionist rule.
   *
   * @default 'natural'
   */
  type?: 'alphabetical' | 'line-length' | 'natural';
};

/**
 * Builds the `perfectionist` layer of the shared ESLint flat config.
 *
 * Enables the recommended perfectionist rules and sorts named exports, named imports, imports, interfaces, JSX props,
 * object types, objects, and union types with one sorting `type` and `order`, and configures import groups.
 *
 * @param props - Optional sorting options and `files` globs.
 *
 * @returns The ESLint configuration for the perfectionist plugin.
 */
export function perfectionist(props: PerfectionistConfig = {}) {
  const { type = 'natural' } = props;

  const sorting = { order: props.order ?? (type === 'line-length' ? 'desc' : 'asc'), type };
  const presetRules = Object.keys(plugin?.configs[`recommended-${type}`]?.rules ?? {});

  return {
    files: props.files ?? ['**/*.{ts,tsx}'],
    name: 'perfectionist',
    plugins: {
      perfectionist: plugin,
    },
    rules: {
      ...Object.fromEntries(presetRules.map((rule) => [rule, ['error', sorting]])),
      'perfectionist/sort-exports': ['error', {
        ...sorting,
      }],
      'perfectionist/sort-imports': ['error', {
        customGroups: [
          {
            elementNamePattern: ['^react$'],
            groupName: 'react',
            selector: 'type',
          },
          {
            elementNamePattern: ['^react$'],
            groupName: 'react',
          },
        ],
        groups: [
          'builtin',
          'react',
          'external',
          'internal',
          'parent',
          'sibling',
          'index',
          'type',
        ],
        newlinesBetween: 1,
        ...sorting,
      }],
      'perfectionist/sort-interfaces': ['error', {
        groups: ['index-signature', 'unknown'],
        ...sorting,
      }],
      'perfectionist/sort-jsx-props': ['error', {
        ...sorting,
      }],
      /**
       * Disables sorting for modules.
       */
      'perfectionist/sort-modules': ['off'],
      'perfectionist/sort-named-exports': ['error', {
        ...sorting,
      }],
      'perfectionist/sort-named-imports': ['error', {
        ...sorting,
      }],
      'perfectionist/sort-object-types': ['error', {
        groups: ['index-signature', 'unknown'],
        ...sorting,
      }],
      'perfectionist/sort-objects': ['error', {
        ...sorting,
      }],
      'perfectionist/sort-union-types': ['error', {
        ...sorting,
      }],
    },
  } as EslintConfig;
}
