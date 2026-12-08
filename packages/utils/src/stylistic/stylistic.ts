import type { SharedRulesMap } from '../rule-groups/rule-groups-types.ts';
import type { StylisticConfig } from './stylistic-types.ts';
import type { StylisticCustomizeOptions } from '@stylistic/eslint-plugin';

/**
 * Alias under which both configs register `@stylistic/eslint-plugin`, so its rules are `style/*`.
 */
export const stylisticPluginName = 'style';

/**
 * This repository's `configs.customize()` defaults where they differ from the plugin's: 2-space indentation, single
 * quotes, semicolons, 1TBS braces, parentheses around every arrow parameter list, JSX rules, and consistent quoted props.
 */
export const stylisticDefaults = {
  arrowParens: true,
  braceStyle: '1tbs',
  indent: 2,
  jsx: true,
  quoteProps: 'consistent',
  quotes: 'single',
  semi: true,
} as const satisfies StylisticCustomizeOptions;

const DEFAULT_MAX_LENGTH = 128;

/**
 * Statements that get a blank line before and after them.
 */
const PADDED_STATEMENTS = [
  'const',
  'for',
  'function',
  'if',
  'let',
  'multiline-const',
  'multiline-expression',
  'multiline-let',
  'switch',
  'try',
  'while',
] as const;

/**
 * Resolves the options passed to `configs.customize()`.
 *
 * @param config - Options of the `stylistic` layer.
 *
 * @returns The repository defaults overridden by `config`, without `maxLength`, registered as `style`.
 */
export function stylisticCustomizeOptions(config: StylisticConfig = {}): StylisticCustomizeOptions {
  const { maxLength, ...options } = config;

  return {
    ...stylisticDefaults,
    ...options,
    pluginName: stylisticPluginName,
  };
}

/**
 * Rules that the layer adds on top of `configs.customize()`, derived from the same options so they never contradict it.
 *
 * @param config - Options of the `stylistic` layer.
 *
 * @returns The `style/*` rules to spread after the `customize()` rules.
 */
export function stylisticRuleOverrides(config: StylisticConfig = {}): Readonly<SharedRulesMap> {
  const options = stylisticCustomizeOptions(config);

  const severity = options.severity ?? 'error';
  const indentLevel = Array.isArray(options.indent) ? options.indent[0] : options.indent;

  return {
    /**
     * Unlike `customize()`, single-line blocks are not allowed.
     */
    [`${stylisticPluginName}/brace-style`]: [severity, options.braceStyle ?? stylisticDefaults.braceStyle],
    ...(options.jsx !== false && {
      [`${stylisticPluginName}/jsx-closing-bracket-location`]: [severity, {
        nonEmpty: 'after-props',
        selfClosing: 'tag-aligned',
      }],
      [`${stylisticPluginName}/jsx-newline`]: [severity],
    }),
    [`${stylisticPluginName}/max-len`]: [severity, {
      code: config.maxLength ?? DEFAULT_MAX_LENGTH,
      /**
       * Allow i18n strings in t function, to be longer than the max length.
       * This is useful for translations that may not fit within the max length.
       */
      ignorePattern: String.raw`t\(['"].*['"]\)|(^\s+|^\s+i18nKey=)['"].*['"]`,
      ignoreTemplateLiterals: true,
      tabWidth: typeof indentLevel === 'number' ? indentLevel : 4,
    }],
    [`${stylisticPluginName}/padding-line-between-statements`]: [
      severity,
      { blankLine: 'always', next: ['*'], prev: [...PADDED_STATEMENTS] },
      { blankLine: 'always', next: [...PADDED_STATEMENTS], prev: ['*'] },
      { blankLine: 'any', next: ['const', 'let'], prev: ['const', 'let'] },
      { blankLine: 'always', next: ['return'], prev: ['*'] },
    ],
  };
}
