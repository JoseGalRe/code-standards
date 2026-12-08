import type { OxlintConfig } from 'oxlint';

/**
 * Builds the `promise` layer of the shared Oxlint config.
 *
 * Enables Oxlint's native `promise` Rust plugin, which covers 16 of the 17 rules
 * from `eslint-plugin-promise` without JS plugin overhead.
 *
 * @returns The Oxlint configuration for the promise plugin.
 */
export function promise(): OxlintConfig {
  return {
    plugins: ['promise'],
    rules: {
      'promise/always-return': ['error'],
      'promise/avoid-new': ['off'],
      'promise/catch-or-return': ['error'],
      'promise/no-callback-in-promise': ['warn'],
      'promise/no-nesting': ['warn'],
      'promise/no-new-statics': ['error'],
      'promise/no-promise-in-callback': ['warn'],
      'promise/no-return-in-finally': ['warn'],
      'promise/no-return-wrap': ['error'],
      'promise/param-names': ['error'],
      'promise/valid-params': ['warn'],
    },
  };
}
