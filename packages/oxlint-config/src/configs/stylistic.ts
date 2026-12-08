import {
  stylisticCustomizeOptions,
  stylisticPluginName,
  stylisticRuleOverrides,
} from '@josegalre/code-standards-utils/stylistic';
import plugin from '@stylistic/eslint-plugin';

import type { StylisticConfig } from '@josegalre/code-standards-utils/stylistic';
import type { DummyRuleMap, OxlintConfig } from 'oxlint';

export type { StylisticConfig } from '@josegalre/code-standards-utils/stylistic';

/**
 * Builds the `style` layer of the shared Oxlint config.
 *
 * Loads `@stylistic/eslint-plugin` via `jsPlugins` as `style`, with the same rules and options as the ESLint config's
 * `stylistic()` layer: by default 2-space indentation, single quotes, semicolons, 1TBS braces, parenthesized arrow
 * parameters, JSX rules, and a 128-column limit.
 *
 * It is an alternative to a formatter, not a complement: `vp fmt` (`oxfmt`) prints code its own way, so combining both
 * on the same files makes them rewrite each other's output.
 *
 * @param config - Optional options to customize the stylistic rules.
 *
 * @returns The Oxlint configuration for the stylistic plugin.
 */
export function stylistic(config: StylisticConfig = {}): OxlintConfig {
  const { rules } = plugin.configs.customize(stylisticCustomizeOptions(config));

  return {
    jsPlugins: [{ name: stylisticPluginName, specifier: '@stylistic/eslint-plugin' }],
    rules: {
      ...rules,
      ...stylisticRuleOverrides(config),
    } as DummyRuleMap,
  };
}
