import testingLibrary from 'eslint-plugin-testing-library';

import type { DummyRuleMap, OxlintConfig } from 'oxlint';

/**
 * Builds the `testing` layer of the shared Oxlint config.
 *
 * Enables Oxlint's native `vitest` Rust plugin and `eslint-plugin-testing-library`
 * via `jsPlugins`, scoped to test files and `setup.ts`,
 * and disables rules that do not apply to test-only code.
 *
 * @returns The Oxlint configuration for the testing layer.
 */
export function testing(): OxlintConfig {
  const testingLibraryRules = testingLibrary?.configs?.['flat/react']?.rules ?? {};

  return {
    jsPlugins: [{ name: 'testing-library', specifier: 'eslint-plugin-testing-library' }],
    overrides: [
      {
        env: {
          vitest: true,
        },
        files: ['**/*{.,-}test.{ts,tsx}', '**/setup.ts'],
        plugins: ['vitest'],
        rules: {
          ...testingLibraryRules,
          'react-doctor/no-multi-comp': ['off'],
          'react-doctor/no-multi-component-file': ['off'],
          'react-doctor/tanstack-table-no-unstable-data-or-columns': ['off'],
          'react-refresh/only-export-components': ['off'],
          'react-you-might-not-need-an-effect/no-event-handler': ['off'],
          'react-you-might-not-need-an-effect/no-pass-data-to-parent': ['off'],
          'react/only-export-components': ['off'],
          'testing-library/no-node-access': ['error', {
            allowContainerFirstChild: true,
          }],
          'typescript/consistent-type-imports': ['off'],
          'vitest/consistent-test-it': ['error', {
            fn: 'it',
            withinDescribe: 'it',
          }],
          'vitest/prefer-hooks-in-order': ['error'],
          'vitest/prefer-lowercase-title': ['error'],
        } as DummyRuleMap,
      },
    ],
  };
}
