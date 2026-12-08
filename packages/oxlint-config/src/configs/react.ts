import {
  createReactDoctorRuleGroups,
  reactDoctorDisabledDuplicatedRules,
  reactDoctorYouMightNotNeedAnEffectRules,
} from '@josegalre/code-standards-utils/react';
import { resolveRuleGroups } from '@josegalre/code-standards-utils/rule-groups';
import doctor from 'eslint-plugin-react-doctor';
import refresh from 'eslint-plugin-react-refresh';
import youMightNotNeedAnEffect from 'eslint-plugin-react-you-might-not-need-an-effect';

import type { ReactConfigInclude } from '@josegalre/code-standards-utils/react';
import type { RuleGroupFlags } from '@josegalre/code-standards-utils/rule-groups';
import type { DummyRuleMap, OxlintConfig } from 'oxlint';

export type { ReactConfigInclude } from '@josegalre/code-standards-utils/react';

export type ReactConfig = {
  include?: ReactConfigInclude;
  /**
   * React semver version for Oxlint's native `react` plugin (e.g. `"18.3"`, `"19.0"`).
   * Unlike ESLint, Oxlint does not accept `"detect"`.
   *
   * @default `"19.0"` when `include.react19` is true, otherwise `"18.3"`
   */
  version?: string;
};

const ruleGroups = createReactDoctorRuleGroups(doctor?.configs);

function toRuleGroupFlags(include: ReactConfigInclude): RuleGroupFlags {
  return {
    ...include,
    reactRouter: include.reactRouter ?? include.reactRouterV8,
  };
}

/**
 * Builds the `react` layer of the shared Oxlint config.
 *
 * Combines Oxlint's native `react`, `react-perf`, and `jsx-a11y` Rust plugins
 * with `eslint-plugin-react-doctor`, `eslint-plugin-react-refresh`, and
 * `eslint-plugin-react-you-might-not-need-an-effect` via `jsPlugins`.
 *
 * Note: `@eslint-react/eslint-plugin` is omitted here because several of its
 * TypeScript preset rules rely on `typescript-eslint`'s `parserServices` for
 * type-aware analysis, which Oxlint does not expose to JS plugins. Oxlint's
 * native `react` plugin covers hooks, DOM safety, and JSX correctness instead.
 *
 * @param props - Optional configuration for the React rules.
 *
 * @returns The Oxlint configuration for React rules.
 */
export function react(props: ReactConfig = {}): OxlintConfig {
  const include = props.include ?? {};

  const isRefreshEnabled = include.refresh ?? true;
  const isYouMightNotNeedAnEffectEnabled = include.youMightNotNeedAnEffect ?? true;

  const recommendedDoctorRules = doctor?.configs?.recommended?.rules ?? {};
  const recommendedRefreshRules = isRefreshEnabled ? refresh?.configs?.vite?.rules ?? {} : {};

  const recommendedYouMightNotNeedAnEffectRules = isYouMightNotNeedAnEffectEnabled
    ? youMightNotNeedAnEffect?.configs?.recommended?.rules ?? {}
    : {};

  const jsPlugins: NonNullable<OxlintConfig['jsPlugins']> = [{
    name: 'react-doctor',
    specifier: 'eslint-plugin-react-doctor',
  }];

  if (isRefreshEnabled) {
    jsPlugins.push({ name: 'react-refresh', specifier: 'eslint-plugin-react-refresh' });
  }

  if (isYouMightNotNeedAnEffectEnabled) {
    jsPlugins.push({
      name: 'react-you-might-not-need-an-effect',
      specifier: 'eslint-plugin-react-you-might-not-need-an-effect',
    });
  }

  return {
    jsPlugins,
    plugins: ['react', 'react-perf', 'jsx-a11y'],
    rules: {
      ...recommendedRefreshRules,
      ...recommendedYouMightNotNeedAnEffectRules,
      ...recommendedDoctorRules,
      ...reactDoctorDisabledDuplicatedRules,
      ...(isYouMightNotNeedAnEffectEnabled && reactDoctorYouMightNotNeedAnEffectRules),
      ...resolveRuleGroups(ruleGroups, toRuleGroupFlags(include), recommendedDoctorRules),
      /**
       * Disabled because Oxlint's native `import/no-cycle` already checks
       * circular dependencies much faster in Rust.
       */
      'react-doctor/circular-dependency': ['off'],
      'react-doctor/forwarded-set-state-in-effect': ['warn'],
      'react/button-has-type': ['error'],
      'react/exhaustive-deps': ['warn'],
      'react/iframe-missing-sandbox': ['error'],
      'react/jsx-no-target-blank': ['error'],
      'react/no-unknown-property': ['error'],
      /**
       * Disabled because the automatic JSX runtime (React 17+) does not need `React` in scope.
       */
      'react/react-in-jsx-scope': ['off'],
      'react/rules-of-hooks': ['error'],
      'react/style-prop-object': ['error'],
    } as DummyRuleMap,
    settings: {
      ...(doctor?.configs?.recommended?.settings as OxlintConfig['settings']),
      react: {
        /**
         * Oxlint requires a semver string for `settings.react.version`; `"detect"` causes a config parse error.
         */
        version: props.version ?? (include.react19 ? '19.0' : '18.3'),
      },
    },
  };
}
