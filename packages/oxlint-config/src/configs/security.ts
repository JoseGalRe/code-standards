import plugin from 'eslint-plugin-security';

import type { OxlintConfig } from 'oxlint';

/**
 * Builds the `security` layer of the shared Oxlint config.
 *
 * Loads `eslint-plugin-security` via `jsPlugins`, applies its recommended rules,
 * and disables noisy or duplicated detections.
 *
 * @returns The Oxlint configuration for the security plugin.
 */
export function security(): OxlintConfig {
  const rules = plugin?.configs?.recommended?.rules ?? {};

  return {
    jsPlugins: [{ name: 'security', specifier: 'eslint-plugin-security' }],
    rules: {
      ...rules,
      /**
       * Disabled because `eslint/no-eval` rejects every direct `eval` call,
       * not only non-literal arguments.
       */
      'security/detect-eval-with-expression': ['off'],
      /**
       * Disabled because `unicorn/no-new-buffer` rejects every `new Buffer` call,
       * not only calls with non-literal arguments.
       */
      'security/detect-new-buffer': ['off'],
      /**
       * Disabled because it leads to false positives and is not generally applicable.
       *
       * @see https://github.com/eslint-community/eslint-plugin-security/issues/21
       */
      'security/detect-object-injection': ['off'],
    },
  };
}
