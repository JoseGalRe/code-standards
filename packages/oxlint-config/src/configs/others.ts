import e18e from '@e18e/eslint-plugin';
import deMorgan from 'eslint-plugin-de-morgan';
import zod from 'eslint-plugin-zod';

import type { DummyRuleMap, OxlintConfig } from 'oxlint';

/**
 * Builds the `others` layer of the shared Oxlint config.
 *
 * Combines the recommended rules of `@e18e/eslint-plugin`,
 * `eslint-plugin-de-morgan`, and `eslint-plugin-zod` via `jsPlugins`, with
 * documented relaxations where another layer is more comprehensive or where
 * Oxlint JS plugins cannot access `typescript-eslint` type services.
 *
 * @returns The Oxlint configuration for miscellaneous rules.
 */
export function others(): OxlintConfig {
  const performanceRules = e18e?.configs?.recommended?.rules ?? {};
  const deMorganRules = deMorgan?.configs?.recommended?.rules ?? {};
  const zodRules = zod?.configs?.recommended?.rules ?? {};

  return {
    jsPlugins: [
      { name: 'e18e', specifier: '@e18e/eslint-plugin' },
      { name: 'de-morgan', specifier: 'eslint-plugin-de-morgan' },
      { name: 'zod', specifier: 'eslint-plugin-zod' },
    ],
    rules: {
      ...performanceRules,
      ...deMorganRules,
      ...zodRules,
      /**
       * Disabled in Oxlint because `e18e/no-indexof-equality` calls `typescript-eslint`'s
       * `parserServices` for type-aware checking, which Oxlint does not expose to JS plugins
       * (throws "You have used a rule which requires type information").
       */
      'e18e/no-indexof-equality': ['off'],
      /**
       * Disabled because `unicorn/prefer-array-some` provides more comprehensive analysis.
       */
      'e18e/prefer-array-some': ['off'],
      /**
       * Disabled because `unicorn/prefer-date-now` provides more comprehensive analysis.
       */
      'e18e/prefer-date-now': ['off'],
      /**
       * Disabled because `unicorn/prefer-includes` provides more comprehensive analysis.
       */
      'e18e/prefer-includes': ['off'],
      /**
       * Disabled because `regexp/prefer-regexp-test` provides more comprehensive analysis.
       */
      'e18e/prefer-regex-test': ['off'],
      /**
       * Disabled because hoisting every static regex can reduce readability
       * without a meaningful performance benefit.
       */
      'e18e/prefer-static-regex': ['off'],
    } as DummyRuleMap,
  };
}
