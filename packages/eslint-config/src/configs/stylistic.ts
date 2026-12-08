import {
  stylisticCustomizeOptions,
  stylisticPluginName,
  stylisticRuleOverrides,
} from '@josegalre/code-standards-utils/stylistic';
import plugin from '@stylistic/eslint-plugin';

import type { EslintConfig } from '../types.ts';
import type { StylisticConfig } from '@josegalre/code-standards-utils/stylistic';
import type { Linter } from 'eslint';

export type { StylisticConfig } from '@josegalre/code-standards-utils/stylistic';

/**
 * Builds the `style` layer of the shared ESLint flat config.
 *
 * Configures `@stylistic/eslint-plugin` as the style authority. By default it uses 2-space indentation, single quotes,
 * semicolons, 1TBS braces, parenthesized arrow parameters, JSX rules, and a 128-column limit; every
 * `configs.customize()` option (except `pluginName`) and `maxLength` can override those defaults.
 *
 * @param config - Optional options to customize the stylistic rules.
 *
 * @returns The ESLint configuration for the stylistic plugin.
 */
export function stylistic(config: StylisticConfig = {}) {
  const internalConfig = plugin.configs.customize(stylisticCustomizeOptions(config));

  return {
    files: ['**/*.{ts,tsx,json}'],
    name: stylisticPluginName,
    plugins: {
      [stylisticPluginName]: plugin,
    },
    rules: {
      ...internalConfig.rules,
      ...(stylisticRuleOverrides(config) as Linter.RulesConfig),
    },
  } as EslintConfig;
}
