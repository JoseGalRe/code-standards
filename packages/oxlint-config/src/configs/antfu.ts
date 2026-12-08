import type { OxlintConfig } from 'oxlint';

/**
 * Builds the `antfu` layer of the shared Oxlint config.
 *
 * Loads `eslint-plugin-antfu` via `jsPlugins` with the same chaining and list-newline rules as the ESLint package's
 * layer. Their fixes only break or join lines, so pair the layer with `/stylistic` to fix the resulting indentation.
 *
 * @returns The Oxlint configuration for Antfu rules.
 */
export function antfu(): OxlintConfig {
  return {
    jsPlugins: [{ name: 'antfu', specifier: 'eslint-plugin-antfu' }],
    rules: {
      'antfu/consistent-chaining': ['error'],
      'antfu/consistent-list-newline': ['error', {
        JSXOpeningElement: false,
      }],
    },
  };
}
