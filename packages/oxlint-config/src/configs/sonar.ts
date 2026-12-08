import { resolveRuleGroups } from '@josegalre/code-standards-utils/rule-groups';
import { sonarRuleGroups, sonarSharedRuleOverrides } from '@josegalre/code-standards-utils/sonar';
import plugin from 'eslint-plugin-sonarjs';

import type { SonarConfigInclude } from '@josegalre/code-standards-utils/sonar';
import type { OxlintConfig } from 'oxlint';
import type { DummyRuleMap } from 'vite-plus/lint';

export type { SonarConfigInclude } from '@josegalre/code-standards-utils/sonar';

export type SonarConfig = {
  include?: SonarConfigInclude;
};

/**
 * Builds the `sonarjs` layer of the shared Oxlint config.
 *
 * Loads `eslint-plugin-sonarjs` via `jsPlugins`, applies its recommended rules,
 * disables rules covered by native Oxlint or other layers, and disables every
 * optional group not enabled through `include`.
 *
 * @param props - Optional configuration for the SonarJS rules.
 *
 * @returns The Oxlint configuration for the sonarjs plugin.
 */
export function sonar(props: SonarConfig = {}): OxlintConfig {
  const include = props.include ?? {};
  const recommendedRules = plugin?.configs?.recommended?.rules ?? {};

  return {
    jsPlugins: [{ name: 'sonarjs', specifier: 'eslint-plugin-sonarjs' }],
    rules: {
      ...recommendedRules,
      ...resolveRuleGroups(sonarRuleGroups, include, recommendedRules),
      ...sonarSharedRuleOverrides,
    } as DummyRuleMap,
  };
}
