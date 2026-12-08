import type { OxlintConfig } from 'oxlint';

/**
 * Builds the `jsdoc` layer of the shared Oxlint config.
 *
 * Enables Oxlint's native `jsdoc` Rust plugin (24 rules).
 *
 * Rules from `eslint-plugin-jsdoc` that are not yet ported to Oxlint's native
 * `jsdoc` plugin (`jsdoc/require-jsdoc`, `jsdoc/sort-tags`, `jsdoc/tag-lines`)
 * are omitted here because Oxlint rejects unknown native rule names.
 *
 * @returns The Oxlint configuration for JSDoc rules.
 */
export function jsdoc(): OxlintConfig {
  return {
    plugins: ['jsdoc'],
    rules: {
      'jsdoc/check-tag-names': ['warn', {
        typed: false,
      }],
      'jsdoc/empty-tags': ['warn'],
    },
  };
}
