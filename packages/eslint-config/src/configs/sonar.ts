import { resolveRuleGroups } from '@josegalre/code-standards-utils/rule-groups';
import { sonarRuleGroups, sonarSharedRuleOverrides } from '@josegalre/code-standards-utils/sonar';
import plugin from 'eslint-plugin-sonarjs';

import type { EslintConfig, FilesConfig } from '../types.ts';
import type { SonarConfigInclude } from '@josegalre/code-standards-utils/sonar';
import type { Linter } from 'eslint';

export type { SonarConfigInclude } from '@josegalre/code-standards-utils/sonar';

export type SonarConfig = FilesConfig & {
  include?: SonarConfigInclude;
};

/**
 * Builds the `sonarjs` layer of the shared ESLint flat config.
 *
 * Applies the `eslint-plugin-sonarjs` recommended rules, disables rules covered
 * by other layers, and disables every optional group not enabled through `include`.
 *
 * @param props - Optional configuration for the SonarJS ESLint rules.
 *
 * @returns The ESLint configuration for the sonarjs plugin.
 */
export function sonar(props: SonarConfig = {}) {
  const include = props.include ?? {};
  const { rules } = (plugin?.configs?.recommended || {}) as EslintConfig;

  return {
    files: props.files ?? ['**/*.{ts,tsx}'],
    name: 'sonarjs',
    plugins: {
      sonarjs: plugin,
    },
    rules: {
      ...rules,
      ...resolveRuleGroups<Linter.RulesConfig>(sonarRuleGroups, include, rules ?? {}),
      ...(sonarSharedRuleOverrides as Linter.RulesConfig),
    },
  } as EslintConfig;
}
