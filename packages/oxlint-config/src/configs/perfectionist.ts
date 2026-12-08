import plugin from 'eslint-plugin-perfectionist';

import type { DummyRuleMap, OxlintConfig } from 'oxlint';

export type PerfectionistConfig = {
  /**
   * Sort direction of every perfectionist rule.
   *
   * @default 'asc', or 'desc' with `type: 'line-length'`
   */
  order?: 'asc' | 'desc';
  /**
   * Enable `perfectionist/sort-imports`.
   *
   * Disabled by default when using `vp fmt` (`oxfmt`) with `sortImports` enabled,
   * because both tools reorder imports with slightly different grouping rules.
   *
   * @default false
   */
  sortImports?: boolean;
  /**
   * Sorting algorithm of every perfectionist rule.
   *
   * @default 'natural'
   */
  type?: 'alphabetical' | 'line-length' | 'natural';
};

/**
 * Builds the `perfectionist` layer of the shared Oxlint config.
 *
 * Loads `eslint-plugin-perfectionist` via `jsPlugins` with its recommended rules and sorts exports, named imports,
 * interfaces, JSX props, object types, objects, and union types, all with one sorting `type` and `order`.
 *
 * @param props - Optional configuration for the perfectionist layer.
 *
 * @returns The Oxlint configuration for the perfectionist plugin.
 */
export function perfectionist(props: PerfectionistConfig = {}): OxlintConfig {
  const { sortImports = false, type = 'natural' } = props;

  const sorting = { order: props.order ?? (type === 'line-length' ? 'desc' : 'asc'), type };
  const presetRules = Object.keys(plugin?.configs?.[`recommended-${type}`]?.rules ?? {});

  return {
    jsPlugins: [{ name: 'perfectionist', specifier: 'eslint-plugin-perfectionist' }],
    rules: {
      ...Object.fromEntries(presetRules.map((rule) => [rule, ['error', sorting]])),
      'perfectionist/sort-exports': ['error', {
        ...sorting,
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
            ...sorting,
          }]
        : ['off'],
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
    } as DummyRuleMap,
  };
}
