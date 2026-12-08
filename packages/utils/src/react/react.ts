import type { RuleGroup, SharedRulesMap } from '../rule-groups/rule-groups-types.ts';
import type { ReactDoctorPresets } from './react-types.ts';

/**
 * Disabled `react-doctor` rules that duplicate core ESLint, Oxlint, Unicorn,
 * React, or React Refresh rules.
 */
export const reactDoctorDisabledDuplicatedRules: Readonly<SharedRulesMap> = {
  'react-doctor/button-has-type': ['off'],
  'react-doctor/effect-remove-listener-inline-handler': ['off'],
  'react-doctor/exhaustive-deps': ['off'],
  'react-doctor/forward-ref-uses-ref': ['off'],
  'react-doctor/iframe-missing-sandbox': ['off'],
  'react-doctor/js-min-max-loop': ['off'],
  'react-doctor/jsx-key': ['off'],
  'react-doctor/jsx-max-depth': ['off'],
  'react-doctor/jsx-no-comment-textnodes': ['off'],
  'react-doctor/jsx-no-duplicate-props': ['off'],
  'react-doctor/jsx-no-jsx-as-prop': ['off'],
  'react-doctor/jsx-no-new-array-as-prop': ['off'],
  'react-doctor/jsx-no-new-function-as-prop': ['off'],
  'react-doctor/jsx-no-new-object-as-prop': ['off'],
  'react-doctor/jsx-no-script-url': ['off'],
  'react-doctor/jsx-no-target-blank': ['off'],
  'react-doctor/jsx-no-undef': ['off'],
  'react-doctor/jsx-props-no-spread-multi': ['off'],
  'react-doctor/no-array-index-as-key': ['off'],
  'react-doctor/no-async-effect-callback': ['off'],
  'react-doctor/no-create-ref-in-function-component': ['off'],
  'react-doctor/no-danger-with-children': ['off'],
  'react-doctor/no-deprecated-keyboard-event-keycode-which': ['off'],
  'react-doctor/no-did-mount-set-state': ['off'],
  'react-doctor/no-did-update-set-state': ['off'],
  'react-doctor/no-direct-mutation-state': ['off'],
  'react-doctor/no-eager-new-in-use-state-initializer': ['off'],
  'react-doctor/no-eval': ['off'],
  'react-doctor/no-find-dom-node': ['off'],
  'react-doctor/no-flush-sync': ['off'],
  'react-doctor/no-is-mounted': ['off'],
  'react-doctor/no-json-parse-stringify-clone': ['off'],
  'react-doctor/no-legacy-class-lifecycles': ['off'],
  'react-doctor/no-mutable-in-deps': ['off'],
  'react-doctor/no-namespace': ['off'],
  'react-doctor/no-nested-component-definition': ['off'],
  'react-doctor/no-render-return-value': ['off'],
  'react-doctor/no-set-state-in-render': ['off'],
  'react-doctor/no-string-refs': ['off'],
  'react-doctor/no-this-in-sfc': ['off'],
  'react-doctor/no-transition-all': ['off'],
  'react-doctor/no-unknown-property': ['off'],
  'react-doctor/no-unsafe': ['off'],
  'react-doctor/no-unstable-nested-components': ['off'],
  'react-doctor/no-will-update-set-state': ['off'],
  'react-doctor/only-export-components': ['off'],
  'react-doctor/prefer-module-scope-pure-function': ['off'],
  'react-doctor/rerender-lazy-state-init': ['off'],
  'react-doctor/rules-of-hooks': ['off'],
  'react-doctor/style-prop-object': ['off'],
  'react-doctor/void-dom-elements-no-children': ['off'],
};

/**
 * `react-doctor` clones of `eslint-plugin-react-you-might-not-need-an-effect` rules.
 *
 * Disabled only while that plugin is enabled, so the checks keep running when it is not.
 */
export const reactDoctorYouMightNotNeedAnEffectRules: Readonly<SharedRulesMap> = {
  'react-doctor/no-adjust-state-on-prop-change': ['off'],
  'react-doctor/no-chain-state-updates': ['off'],
  'react-doctor/no-derived-state': ['off'],
  'react-doctor/no-event-handler': ['off'],
  'react-doctor/no-initialize-state': ['off'],
  'react-doctor/no-pass-data-to-parent': ['off'],
  'react-doctor/no-pass-live-state-to-parent': ['off'],
  'react-doctor/no-reset-all-state-on-prop-change': ['off'],
};

/**
 * Builds the shared optional `react-doctor` rule groups used by both ESLint and Oxlint configs.
 *
 * @param presets - Upstream preset map from `eslint-plugin-react-doctor`.
 *
 * @returns Shared `react-doctor` rule group definitions.
 */
export function createReactDoctorRuleGroups(presets: ReactDoctorPresets | undefined) {
  return {
    baseUI: {
      defaultEnabled: false,
      prefixes: ['react-doctor/base-ui-'],
    },
    ink: {
      defaultEnabled: false,
      prefixes: ['react-doctor/ink-'],
    },
    jotai: {
      defaultEnabled: false,
      prefixes: ['react-doctor/jotai-'],
    },
    lodash: {
      defaultEnabled: false,
      whenDisabled: {
        'react-doctor/no-full-lodash-import': ['off'],
      },
    },
    mobx: {
      defaultEnabled: false,
      prefixes: ['react-doctor/mobx-'],
    },
    moment: {
      defaultEnabled: false,
      whenDisabled: {
        'react-doctor/no-moment': ['off'],
      },
    },
    motion: {
      defaultEnabled: false,
      prefixes: ['react-doctor/motion-'],
      whenDisabled: {
        'react-doctor/no-conflicting-spring-options': ['off'],
        'react-doctor/no-static-motion-config-never': ['off'],
        'react-doctor/use-lazy-motion': ['off'],
      },
    },
    preact: {
      defaultEnabled: false,
      ...(presets?.preact?.rules && { whenEnabled: presets.preact.rules }),
    },
    r3f: {
      defaultEnabled: false,
      prefixes: ['react-doctor/r3f-'],
    },
    radix: {
      defaultEnabled: false,
      prefixes: ['react-doctor/radix-'],
    },
    react19: {
      defaultEnabled: false,
      whenDisabled: {
        'react-doctor/no-default-props': ['off'],
        'react-doctor/no-react19-deprecated-apis': ['off'],
        'react-doctor/prefer-use-effect-event': ['off'],
      },
      whenEnabled: {
        'react-doctor/no-ref-callback-cleanup-before-react-19': ['off'],
      },
    },
    reactAria: {
      defaultEnabled: false,
      prefixes: ['react-doctor/react-aria-'],
    },
    reactMarkdown: {
      defaultEnabled: false,
      prefixes: ['react-doctor/react-markdown-'],
    },
    reactNative: {
      defaultEnabled: false,
      ...(presets?.['react-native']?.rules && { whenEnabled: presets['react-native'].rules }),
    },
    reactRouter: {
      defaultEnabled: false,
      prefixes: ['react-doctor/react-router-'],
    },
    reactRouterV8: {
      defaultEnabled: false,
      prefixes: ['react-doctor/react-router-v8-'],
    },
    redux: {
      defaultEnabled: false,
      prefixes: ['react-doctor/redux-'],
    },
    remotion: {
      defaultEnabled: false,
      prefixes: ['react-doctor/remotion-'],
    },
    server: {
      defaultEnabled: false,
      prefixes: ['react-doctor/server-'],
    },
    shadcn: {
      defaultEnabled: false,
      prefixes: ['react-doctor/shadcn-'],
    },
    ssr: {
      defaultEnabled: false,
      whenDisabled: {
        'react-doctor/no-hydration-branch-on-browser-global': ['off'],
        'react-doctor/no-impure-call-at-module-scope': ['off'],
        'react-doctor/no-locale-format-in-render': ['off'],
        'react-doctor/no-match-media-in-state-initializer': ['off'],
        'react-doctor/no-unguarded-browser-global-at-module-scope': ['off'],
        'react-doctor/no-unguarded-browser-global-in-render-or-hook-init': ['off'],
        'react-doctor/react-router-csp-nonce-consistency': ['off'],
        'react-doctor/react-router-guard-aborted-handle-error': ['off'],
        'react-doctor/react-router-no-catch-middleware-next': ['off'],
        'react-doctor/react-router-no-client-module-in-server-render': ['off'],
        'react-doctor/react-router-no-middleware-response-body-consumption': ['off'],
        'react-doctor/react-router-no-multiple-middleware-next': ['off'],
        'react-doctor/react-router-no-route-module-environment-suffix': ['off'],
        'react-doctor/react-router-no-session-mutation-in-loader': ['off'],
        'react-doctor/react-router-no-static-cookie-expires': ['off'],
        'react-doctor/react-router-server-middleware-return-response': ['off'],
        'react-doctor/react-router-session-mutation-requires-commit': ['off'],
        'react-doctor/rendering-hydration-mismatch-time': ['off'],
      },
      whenEnabled: {
        'react-doctor/no-impure-call-at-module-scope': ['warn'],
      },
    },
    styledComponents: {
      defaultEnabled: false,
      prefixes: ['react-doctor/styled-components-'],
    },
    tanstackForm: {
      defaultEnabled: false,
      prefixes: ['react-doctor/tanstack-form-'],
    },
    tanstackQuery: {
      defaultEnabled: false,
      ...(presets?.['tanstack-query']?.rules && { whenEnabled: presets['tanstack-query'].rules }),
    },
    tanstackStart: {
      defaultEnabled: false,
      ...(presets?.['tanstack-start']?.rules && { whenEnabled: presets['tanstack-start'].rules }),
    },
    tanstackTable: {
      defaultEnabled: false,
      prefixes: ['react-doctor/tanstack-table-'],
    },
    tanstackVirtual: {
      defaultEnabled: false,
      prefixes: ['react-doctor/tanstack-virtual-'],
    },
    three: {
      defaultEnabled: false,
      prefixes: ['react-doctor/three-'],
    },
    valtio: {
      defaultEnabled: false,
      prefixes: ['react-doctor/valtio-'],
    },
    webgl: {
      defaultEnabled: false,
      prefixes: ['react-doctor/webgl-'],
    },
    zod: {
      defaultEnabled: false,
      prefixes: ['react-doctor/zod-'],
    },
    zustand: {
      defaultEnabled: false,
      prefixes: ['react-doctor/zustand-'],
    },
  } as const satisfies Record<string, RuleGroup>;
}
