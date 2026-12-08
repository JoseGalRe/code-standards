import { mergeNestedRecords, mergeRecords, mergeUnique } from '@josegalre/code-standards-utils/merge';

import type { OxlintConfig } from 'oxlint';

type ExternalPluginEntry = NonNullable<OxlintConfig['jsPlugins']>[number];

function jsPluginKey(entry: ExternalPluginEntry): string {
  return typeof entry === 'string' ? entry : `${entry.name}:${entry.specifier}`;
}

/**
 * Create a composed Oxlint configuration from modular layers.
 *
 * Merges multiple Oxlint config objects (or arrays of config objects) into a single
 * flat {@link OxlintConfig} ready for `vite.config.ts` (`lint: oxlintConfig(...)`)
 * or `oxlint.config.ts`. Later layers override earlier rules, env, globals, options,
 * categories, and settings while deduplicating `plugins`, `jsPlugins`, and `ignorePatterns`,
 * and concatenating `overrides` in order.
 *
 * @param configs - One or more Oxlint configurations or arrays of configurations.
 *
 * @returns A single merged Oxlint configuration object.
 */
export function oxlintConfig(...configs: (OxlintConfig | OxlintConfig[])[]): OxlintConfig {
  const flat = configs.flat();
  const result: OxlintConfig = {};

  for (const layer of flat) {
    const plugins = mergeUnique(result.plugins, layer.plugins);
    const jsPlugins = mergeUnique(result.jsPlugins ?? undefined, layer.jsPlugins ?? undefined, jsPluginKey);
    const ignorePatterns = mergeUnique(result.ignorePatterns, layer.ignorePatterns);
    const categories = mergeRecords(result.categories, layer.categories);
    const env = mergeRecords(result.env, layer.env);
    const globals = mergeRecords(result.globals, layer.globals);
    const options = mergeRecords(result.options, layer.options);
    const rules = mergeRecords(result.rules, layer.rules);
    const settings = mergeNestedRecords(result.settings, layer.settings);

    const overrides = result.overrides || layer.overrides
      ? [...(result.overrides ?? []), ...(layer.overrides ?? [])]
      : undefined;

    if (plugins) {
      result.plugins = plugins;
    }

    if (jsPlugins) {
      result.jsPlugins = jsPlugins;
    }

    if (ignorePatterns) {
      result.ignorePatterns = ignorePatterns;
    }

    if (categories) {
      result.categories = categories;
    }

    if (env) {
      result.env = env;
    }

    if (globals) {
      result.globals = globals;
    }

    if (options) {
      result.options = options;
    }

    if (rules) {
      result.rules = rules;
    }

    if (settings) {
      result.settings = settings;
    }

    if (overrides) {
      result.overrides = overrides;
    }
  }

  return result;
}
