import plugin from 'eslint-plugin-perfectionist';

import type { DummyRuleMap, OxlintConfig } from 'oxlint';

export type PerfectionistConfig = {
  /**
   * Enable `perfectionist/sort-imports`.
   *
   * Disabled by default when using `vp fmt` (`oxfmt`) with `sortImports` enabled,
   * because both tools reorder imports with slightly different grouping rules.
   *
   * @default false
   */
  sortImports?: boolean;
};

/**
 * Builds the `perfectionist` layer of the shared Oxlint config.
 *
 * Loads `eslint-plugin-perfectionist` via `jsPlugins` for alphabetical sorting
 * of exports, named imports, interfaces, JSX props, object types, objects, and
 * union types.
 *
 * @param props - Optional configuration for the perfectionist layer.
 *
 * @returns The Oxlint configuration for the perfectionist plugin.
 */
export function perfectionist(props: PerfectionistConfig = {}): OxlintConfig {
  const { sortImports = false } = props;
  const recommendedRules = plugin?.configs?.['recommended-alphabetical']?.rules ?? {};

  return {
    jsPlugins: [{ name: 'perfectionist', specifier: 'eslint-plugin-perfectionist' }],
    rules: {
      ...recommendedRules,
      'perfectionist/sort-exports': ['error', {
        order: 'asc',
        type: 'natural',
      }],
      /**
       * Disabled by default because `vp fmt` (`oxfmt`) handles import sorting natively
       * via `fmt.sortImports`; enable with `perfectionist({ sortImports: true })` if
       * you do not use `oxfmt` import sorting.
       */
      'perfectionist/sort-imports': sortImports
        ? ['error', {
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
          }]
        : ['off'],
      'perfectionist/sort-interfaces': ['error', {
        groups: ['index-signature', 'unknown'],
        order: 'asc',
        type: 'natural',
      }],
      'perfectionist/sort-jsx-props': ['error', {
        order: 'asc',
        type: 'natural',
      }],
      /**
       * Disables sorting for modules.
       */
      'perfectionist/sort-modules': ['off'],
      'perfectionist/sort-named-exports': ['error', {
        order: 'asc',
        type: 'natural',
      }],
      'perfectionist/sort-named-imports': ['error', {
        order: 'asc',
        type: 'natural',
      }],
      'perfectionist/sort-object-types': ['error', {
        groups: ['index-signature', 'unknown'],
        order: 'asc',
        type: 'natural',
      }],
      'perfectionist/sort-objects': ['error', {
        order: 'asc',
        type: 'natural',
      }],
      'perfectionist/sort-union-types': ['error', {
        order: 'asc',
        type: 'natural',
      }],
    } as DummyRuleMap,
  };
}
