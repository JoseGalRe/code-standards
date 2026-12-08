import plugin from '@eslint-react/eslint-plugin';
import {
  createReactDoctorRuleGroups,
  reactDoctorDisabledDuplicatedRules,
  reactDoctorYouMightNotNeedAnEffectRules,
} from '@josegalre/code-standards-utils/react';
import { resolveRuleGroups } from '@josegalre/code-standards-utils/rule-groups';
import doctor from 'eslint-plugin-react-doctor';
import refresh from 'eslint-plugin-react-refresh';
import youMightNotNeedAnEffect from 'eslint-plugin-react-you-might-not-need-an-effect';

import type { EslintConfig, FilesConfig } from '../types.ts';
import type { ReactConfigInclude as SharedReactConfigInclude } from '@josegalre/code-standards-utils/react';
import type { RuleGroup, RuleGroupFlags } from '@josegalre/code-standards-utils/rule-groups';
import type { Linter } from 'eslint';

/**
 * Optional rule groups of the `react` layer: the groups shared with the Oxlint config plus the ESLint-only ones.
 */
export type ReactConfigInclude = SharedReactConfigInclude & {
  /**
   * React Compiler support: lets `@eslint-react` skip rules made redundant by the
   * compiler (`compilationMode: 'infer'`).
   *
   * @default false
   */
  compiler?: boolean;
};

export type ReactConfig = FilesConfig & {
  include?: ReactConfigInclude;
};

type RuleGroupName = Exclude<keyof ReactConfigInclude, 'refresh' | 'youMightNotNeedAnEffect'>;

const sharedDoctorGroups = createReactDoctorRuleGroups(doctor?.configs);

const ruleGroups = {
  ...sharedDoctorGroups,
  /**
   * Only affects `settings['react-x'].compilationMode`. `react-doctor/react-compiler-no-manual-memoization`
   * is retired upstream (its `create` is a no-op), so it is not toggled here.
   */
  compiler: {
    defaultEnabled: false,
  },
  react19: {
    ...sharedDoctorGroups.react19,
    whenDisabled: {
      '@eslint-react/dom-no-use-form-state': ['off'],
      '@eslint-react/no-context-provider': ['off'],
      '@eslint-react/no-forward-ref': ['off'],
      '@eslint-react/no-use-context': ['off'],
      ...sharedDoctorGroups.react19.whenDisabled,
    },
  },
  server: {
    ...sharedDoctorGroups.server,
    whenDisabled: {
      '@eslint-react/rsc-function-definition': ['off'],
    },
  },
} as const satisfies Record<RuleGroupName, RuleGroup>;

function toRuleGroupFlags(include: ReactConfigInclude): RuleGroupFlags {
  return {
    ...include,
    reactRouter: include.reactRouter ?? include.reactRouterV8,
  };
}

/**
 * Builds the `react` layer of the shared ESLint flat config.
 *
 * Combines the `@eslint-react`, React refresh, React Doctor, and
 * `react-you-might-not-need-an-effect` recommended rules, then disables
 * duplicated rules and every optional group not enabled through `include`.
 * Defaults target a React 18 client-rendered SPA built with Vite.
 *
 * @param props - Optional configuration for the React ESLint rules.
 *
 * @returns The ESLint configuration for React rules.
 */
export function react(props: ReactConfig = {}) {
  const include = props.include ?? {};

  const isRefreshEnabled = include.refresh ?? true;
  const isYouMightNotNeedAnEffectEnabled = include.youMightNotNeedAnEffect ?? true;

  const recommendedTypescript = plugin?.configs?.['recommended-typescript'] || {};
  const recommendedRefresh = isRefreshEnabled ? refresh?.configs?.vite : undefined;
  const recommendedDoctor = doctor?.configs?.recommended || {};

  const recommendedYouMightNotNeedAnEffect = isYouMightNotNeedAnEffectEnabled
    ? youMightNotNeedAnEffect?.configs?.recommended
    : undefined;

  return {
    files: props.files ?? ['**/*.{ts,tsx}'],
    name: 'react',
    plugins: {
      ...recommendedTypescript?.plugins,
      ...recommendedRefresh?.plugins,
      ...recommendedYouMightNotNeedAnEffect?.plugins,
      ...recommendedDoctor?.plugins,
    },
    rules: {
      ...recommendedTypescript?.rules,
      ...recommendedRefresh?.rules,
      ...recommendedYouMightNotNeedAnEffect?.rules,
      ...recommendedDoctor?.rules,
      ...(reactDoctorDisabledDuplicatedRules as Linter.RulesConfig),
      ...(isYouMightNotNeedAnEffectEnabled && (reactDoctorYouMightNotNeedAnEffectRules as Linter.RulesConfig)),
      ...resolveRuleGroups<Linter.RulesConfig>(ruleGroups, toRuleGroupFlags(include), recommendedDoctor?.rules ?? {}),
      '@eslint-react/dom-no-missing-button-type': ['error'],
      '@eslint-react/dom-no-missing-iframe-sandbox': ['error'],
      '@eslint-react/dom-no-string-style-prop': ['error'],
      '@eslint-react/dom-no-unknown-property': ['error'],
      '@eslint-react/dom-no-unsafe-target-blank': ['error'],
      /**
       * The `react-doctor/circular-dependency` rule is disabled
       * because is very expensive to run and our ci/cd has a oxlint step that already checks for circular dependencies,
       * so this rule is redundant and unnecessary
       */
      'react-doctor/circular-dependency': ['off'],
      /**
       * Opt-in upstream. Complements `@eslint-react/set-state-in-effect`, which misses a state setter
       * passed as an argument to a helper called synchronously inside an effect (e.g. `apply(setCount, value)`).
       */
      'react-doctor/forwarded-set-state-in-effect': ['warn'],
    },
    settings: {
      /**
       * `react-doctor` presets set `portedRuleMode: 'curated'`, which makes rules ported from other
       * plugins (`alt-text`, `anchor-is-valid`, `jsx-key`, etc.) skip noisy contexts.
       */
      ...recommendedDoctor?.settings,
      'react': {
        pragma: 'React',
        version: 'detect',
      },
      'react-x': {
        version: 'detect',
        ...(include.compiler && { compilationMode: 'infer' }),
      },
    },
  } as EslintConfig;
}
