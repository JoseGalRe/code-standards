import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { jsonSchemaToType } from '@josegalre/code-standards-utils/json-schema-to-type';
import { format } from 'vite-plus/fmt';

import * as oxlintConfigs from '../src/configs/index.ts';
import { oxlintConfig } from '../src/core.ts';

import type { JsonSchema } from '@josegalre/code-standards-utils/json-schema-to-type';
import type { Rule } from 'eslint';

type ExternalPluginModule = {
  default?: {
    rules?: Record<string, Rule.RuleModule>;
  };
  rules?: Record<string, Rule.RuleModule>;
};

/**
 * Cleans a string by removing special characters that are not valid in TypeScript identifiers.
 *
 * @param value - The string to clean
 *
 * @returns Cleaned string
 */
function cleanString(value: string): string {
  return value.replaceAll(/[/@]/g, '');
}

/**
 * Converts a kebab-case string to PascalCase, suitable for TypeScript type names.
 *
 * @param value - The kebab-case string to convert
 *
 * @returns PascalCase string suitable for TypeScript type names
 */
function kebabToPascalCase(value: string): string {
  return cleanString(value).replaceAll(/(^\w|-\w)/g, (match) => match.replace('-', '').toUpperCase());
}

/**
 * Logs progress on the same line, overwriting previous output.
 *
 * @param current - Current item number
 * @param total - Total items
 * @param message - Name of the current item
 * @param elapsedMs - Optional elapsed time in ms (shown on completion)
 */
function logProgress(current: number, total: number, message: string, elapsedMs?: number): void {
  const currentPadded = String(current).padStart(String(total).length, '0');
  const isComplete = current === total;

  const status = isComplete ? 'Completed' : 'Building';
  const suffix = isComplete ? '' : ` - ${message}`;
  const timing = isComplete && elapsedMs !== undefined ? ` in ${Math.round(elapsedMs)} ms` : '';

  const content = `> [generate-oxlint-types] ${status} ${currentPadded}/${total}${suffix}${timing}`;

  if (process.stdout.isTTY) {
    const newline = isComplete ? '\n\n' : '';

    process.stdout.write(`\u{1B}[2K\r${content}${newline}`);
  } else if (isComplete) {
    process.stdout.write(`${content}\n\n`);
  }
}

async function loadPluginRules(specifier: string): Promise<Record<string, Rule.RuleModule>> {
  const importTarget = path.isAbsolute(specifier) ? pathToFileURL(specifier).href : specifier;
  const loaded = await import(importTarget) as ExternalPluginModule;
  const plugin = loaded.default ?? loaded;

  return plugin.rules ?? {};
}

/**
 * Generates TypeScript types for all JS plugin rules configured in `@josegalre/code-standards-oxlint`.
 *
 * Oxlint natively ships TypeScript types for all built-in Rust rules; this script complements them
 * by converting every `jsPlugins` rule's JSON Schema into `src/rules.ts` (`RuleOptions`).
 */
export async function generateOxlintTypes(): Promise<void> {
  const startTime = performance.now();

  const merged = oxlintConfig(
    oxlintConfigs.setup(),
    oxlintConfigs.antfu(),
    oxlintConfigs.javascript(),
    oxlintConfigs.typescript(),
    oxlintConfigs.promise(),
    oxlintConfigs.node(),
    oxlintConfigs.unicorn(),
    oxlintConfigs.jsdoc(),
    oxlintConfigs.sonar(),
    oxlintConfigs.regexp(),
    oxlintConfigs.security(),
    oxlintConfigs.others(),
    oxlintConfigs.perfectionist(),
    oxlintConfigs.react({ include: { refresh: true, youMightNotNeedAnEffect: true } }),
    oxlintConfigs.stylistic(),
    oxlintConfigs.testing(),
    oxlintConfigs.custom(),
    oxlintConfigs.overrides(),
  );

  const jsPlugins = merged.jsPlugins ?? [];
  const loadedPlugins = await Promise.all(
    jsPlugins.map(async (entry) => {
      const pluginName = typeof entry === 'string' ? entry : entry.name;
      const specifier = typeof entry === 'string' ? entry : entry.specifier;
      const pluginRules = await loadPluginRules(specifier);

      return { pluginName, pluginRules };
    }),
  );

  const collectedRules = [];

  for (const { pluginName, pluginRules } of loadedPlugins) {
    for (const [ruleName, rule] of Object.entries(pluginRules)) {
      const { deprecated = false, docs, schema = [] } = rule?.meta ?? {};
      const { description, url } = docs ?? {};

      collectedRules.push({
        deprecated,
        description,
        name: `${pluginName}/${ruleName}`,
        pluginName,
        ruleName,
        schema,
        url,
      });
    }
  }

  const disableCheckers = [
    '// @ts-nocheck',
    '/* eslint-disable */',
    '/* oxlint-disable */',
    '/* cspell: disable */',
    '/* prettier-ignore */',
  ].join('\n');

  const headerTypes = [
    'export type OxlintSeverity = \'allow\' | \'deny\' | \'error\' | \'off\' | \'warn\' | 0 | 1 | 2;',
    'export type OxlintTypedRuleEntry<T extends unknown[] = unknown[]> =',
    '  T extends unknown[] ? OxlintSeverity | [OxlintSeverity, ...Partial<T>] : never;',
  ].join('\n');

  let dtsRules = `${disableCheckers}\n\n${headerTypes}\n\nexport interface RuleOptions {`;

  const typeDefinitions = new Map<string, string>();
  const totalRules = collectedRules.length;

  let currentRule = 0;

  for (const rule of collectedRules) {
    currentRule += 1;

    const isLast = currentRule === totalRules;
    const elapsedMs = isLast ? performance.now() - startTime : undefined;

    logProgress(currentRule, totalRules, rule.name, elapsedMs);

    const { deprecated, description, pluginName, ruleName, schema, url } = rule;

    const jsDocHeader = '\n  /**';
    const jsDocFooter = '   */\n';

    const cleanedDescription = description?.replaceAll('*/', '* /').trim();

    const jsDocDescription = description ? `   * ${cleanedDescription}` : '';
    const jsDocDeprecated = deprecated ? '   * @deprecated' : '';
    const jsDocUrl = url ? `   * @see ${url}` : '';

    const ruleJsdoc = [jsDocHeader, jsDocDescription, jsDocDeprecated, jsDocUrl, jsDocFooter].filter(Boolean).join('\n');

    const typeRuleName = kebabToPascalCase(ruleName);
    const typePluginName = kebabToPascalCase(pluginName);

    let typeName: string;

    if (schema === false || (Array.isArray(schema) && schema.length === 0)) {
      typeName = '[]';
    } else {
      try {
        const fullTypeName = `${typePluginName}${typeRuleName}`.replaceAll('/', '');

        const result = jsonSchemaToType(schema as JsonSchema | JsonSchema[], {
          includeDescriptions: true,
          typeName: fullTypeName,
        });

        typeName = fullTypeName;

        typeDefinitions.set(typeName, `${result.mainType}\n`);

        for (const auxType of result.auxiliaryTypes) {
          const auxTypeName = auxType.match(/^type (\w+)/)?.[1];

          if (auxTypeName && !typeDefinitions.has(auxTypeName)) {
            typeDefinitions.set(auxTypeName, `${auxType}\n`);
          }
        }
      } catch (error) {
        console.error(`Failed to convert schema for ${rule.name}:`, error);
        typeName = 'unknown[]';
      }
    }

    dtsRules += `${ruleJsdoc}  '${rule.name}'?: OxlintTypedRuleEntry<${typeName}>;`;
  }

  dtsRules += '\n}\n';

  for (const value of typeDefinitions.values()) {
    dtsRules += value;
  }

  const formattedRules = await format('./src/rules.ts', dtsRules, {
    printWidth: 256,
    semi: true,
    singleQuote: true,
    tabWidth: 2,
    trailingComma: 'all',
    useTabs: false,
  });

  writeFileSync('./src/rules.ts', formattedRules.code);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await generateOxlintTypes();
}
