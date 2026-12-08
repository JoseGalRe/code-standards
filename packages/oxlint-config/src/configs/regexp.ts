import plugin from 'eslint-plugin-regexp';

import type { OxlintConfig } from 'oxlint';

/**
 * Builds the `regexp` layer of the shared Oxlint config.
 *
 * Loads `eslint-plugin-regexp` via `jsPlugins`, applies its flat recommended
 * rules, and promotes `regexp/prefer-regexp-test` to an error.
 *
 * @returns The Oxlint configuration for the regexp plugin.
 */
export function regexp(): OxlintConfig {
  const recommended = plugin?.configs?.['flat/recommended'];
  const rules = recommended?.rules ?? {};

  return {
    jsPlugins: [{ name: 'regexp', specifier: 'eslint-plugin-regexp' }],
    rules: {
      ...rules,
      'regexp/prefer-regexp-test': ['error'],
    },
  };
}
