import {
  stylisticCustomizeOptions,
  stylisticPluginName,
  stylisticRuleOverrides,
} from '@josegalre/code-standards-utils/stylistic';
import plugin from '@stylistic/eslint-plugin';

import type { EslintConfig, FilesConfig } from '../types.ts';
import type { StylisticConfig } from '@josegalre/code-standards-utils/stylistic';
import type { Linter } from 'eslint';

export type { StylisticConfig } from '@josegalre/code-standards-utils/stylistic';

/**
 * Builds the `style` layer of the shared ESLint flat config.
 *
 * Configures `@stylistic/eslint-plugin` as the style authority. By default it uses 2-space indentation, single quotes,
 * semicolons, 1TBS braces, parenthesized arrow parameters, JSX rules, and a 128-column limit; every
 * `configs.customize()` option (except `pluginName`) and `maxLength` can override those defaults, and `files` replaces
 * the default globs.
 *
 * @param config - Optional options to customize the stylistic rules.
 *
 * @returns The ESLint configuration for the stylistic plugin.
 */
export function stylistic(config: FilesConfig & StylisticConfig = {}) {
  const { files = ['**/*.{ts,tsx,json}'], ...options } = config;
  const internalConfig = plugin.configs.customize(stylisticCustomizeOptions(options));

  return {
    files,
    name: stylisticPluginName,
    plugins: {
      [stylisticPluginName]: plugin,
    },
    rules: {
      ...internalConfig.rules,
      ...(stylisticRuleOverrides(options) as Linter.RulesConfig),
    },
  } as EslintConfig;
}
