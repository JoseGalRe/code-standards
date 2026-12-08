import type { OxlintConfig } from 'oxlint';

/**
 * Builds the `unicorn` layer of the shared Oxlint config.
 *
 * Enables Oxlint's native `unicorn` Rust plugin (138 rules) with documented
 * relaxations matching `@josegalre/code-standards-eslint`.
 *
 * Rules from `eslint-plugin-unicorn` v80+ that are not yet implemented in Oxlint's
 * native `unicorn` plugin (`consistent-boolean-name`, `name-replacements`,
 * `no-asterisk-prefix-in-documentation-comments`, `no-break-in-nested-loop`,
 * `no-for-loop`, `no-this-outside-of-class`, `no-top-level-assignment-in-function`,
 * `no-top-level-side-effects`, `prefer-global-number-constants`,
 * `prefer-minimal-ternary`, `prefer-smaller-scope`, `prefer-uint8array-base64`)
 * are not configured here because Oxlint rejects unknown native rule names.
 *
 * @returns The Oxlint configuration for the unicorn plugin.
 */
export function unicorn(): OxlintConfig {
  return {
    plugins: ['unicorn'],
    rules: {
      /**
       * Allow up to five nested calls.
       * A limit of three is too restrictive for the functional composition
       * patterns commonly used in this codebase.
       */
      'unicorn/max-nested-calls': ['error', {
        max: 5,
      }],
      /**
       * Disabled because unlimited disable comments are managed separately.
       */
      'unicorn/no-abusive-eslint-disable': ['off'],
      /**
       * Allow `Array.prototype.reduce()` when it is the clearest way
       * to accumulate or transform collections into a single value.
       */
      'unicorn/no-array-reduce': ['off'],
      /**
       * Allow `null` when it explicitly represents the intentional absence
       * of a value.
       */
      'unicorn/no-null': ['off'],
      /**
       * Allow explicit process termination in CLI entrypoints and other
       * Node.js programs where exit codes are part of the public behavior.
       */
      'unicorn/no-process-exit': ['off'],
      /**
       * Allow explicit `undefined` when it improves readability or communicates
       * intent more clearly than omission.
       */
      'unicorn/no-useless-undefined': ['off'],
      /**
       * Disabled because `regexp/prefer-regexp-test` provides more comprehensive analysis.
       */
      'unicorn/prefer-regexp-test': ['off'],
    },
  };
}
