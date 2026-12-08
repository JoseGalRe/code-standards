import type { OxlintConfig } from 'oxlint';

/**
 * Builds the `node` layer of the shared Oxlint config.
 *
 * Enables Oxlint's native `node` Rust plugin for Node.js best practices and
 * disables rules covered by other layers.
 *
 * Rules from `eslint-plugin-n` that are not yet ported to Oxlint's native `node`
 * plugin (`no-missing-import`, `no-unsupported-features/node-builtins`,
 * `process-exit-as-throw`) are omitted here to avoid loading `eslint-plugin-n`
 * via JS plugins; TypeScript covers import resolution natively.
 *
 * @returns The Oxlint configuration for Node.js rules.
 */
export function node(): OxlintConfig {
  return {
    plugins: ['node'],
    rules: {
      'node/handle-callback-err': ['error', '^(err|error)$'],
      /**
       * Disabled because `unicorn/prefer-module` rejects every global `exports`
       * reference in the same TypeScript scope.
       */
      'node/no-exports-assign': ['off'],
      /**
       * Disabled because `unicorn/prefer-module` rejects every global `require`
       * reference, including `new require()`.
       */
      'node/no-new-require': ['off'],
      'node/no-path-concat': ['error'],
    },
  };
}
