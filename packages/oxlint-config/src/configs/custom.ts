import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import type { OxlintConfig } from 'oxlint';

function resolveCustomPluginSpecifier(): string {
  const builtPath = fileURLToPath(new URL('../plugins/custom.js', import.meta.url));

  /* eslint-disable security/detect-non-literal-fs-filename --
   * The `builtPath` is a static path to the built plugin file, which is safe to use.
   * so, we can safely disable the security rule for this specific case.
   */
  return existsSync(builtPath) ? builtPath : fileURLToPath(new URL('../plugins/custom.ts', import.meta.url));
}

/**
 * Builds the `custom` layer of the shared Oxlint config.
 *
 * Registers the repository custom rules (`no-duplicate-imports`,
 * `no-inline-type-imports`, `no-param-destructuring`) via `jsPlugins`.
 *
 * @returns The Oxlint configuration for the custom rules.
 */
export function custom(): OxlintConfig {
  return {
    jsPlugins: [{ name: 'custom', specifier: resolveCustomPluginSpecifier() }],
    rules: {
      'custom/no-duplicate-imports': ['error', {
        considerQueryString: true,
        ignoreDeclareModules: true,
        includeExports: true,
        preferInline: false,
      }],
      'custom/no-inline-type-imports': ['error'],
      'custom/no-param-destructuring': ['error', {
        autoIncrementDefaultPropName: true,
        ignoreArrowFunctions: true,
        ignoreCallbackExpressions: true,
      }],
    },
  };
}
