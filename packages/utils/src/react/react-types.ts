import type { SharedRulesMap } from '../rule-groups/rule-groups-types.ts';

/**
 * Subset of `eslint-plugin-react-doctor` presets consumed by shared rule groups.
 */
export type ReactDoctorPresets = {
  readonly 'preact'?: { readonly rules?: Readonly<SharedRulesMap> };
  readonly 'react-native'?: { readonly rules?: Readonly<SharedRulesMap> };
  readonly 'tanstack-query'?: { readonly rules?: Readonly<SharedRulesMap> };
  readonly 'tanstack-start'?: { readonly rules?: Readonly<SharedRulesMap> };
};

/**
 * Optional rule groups of the `react` layer shared by the ESLint and Oxlint configs.
 *
 * Library groups only matter when the project uses that library, so they are
 * disabled by default. Feature groups describe the runtime the project targets.
 */
export type ReactConfigInclude = {
  /**
   * `react-doctor` Base UI rules.
   *
   * @default false
   */
  baseUI?: boolean;
  /**
   * `react-doctor` Ink (terminal UI) rules.
   *
   * @default false
   */
  ink?: boolean;
  /**
   * `react-doctor` Jotai rules.
   *
   * @default false
   */
  jotai?: boolean;
  /**
   * Rule that flags full `lodash` imports.
   *
   * @default false
   */
  lodash?: boolean;
  /**
   * `react-doctor` MobX rules.
   *
   * @default false
   */
  mobx?: boolean;
  /**
   * Rule that flags `moment` usage.
   *
   * @default false
   */
  moment?: boolean;
  /**
   * `react-doctor` Motion (Framer Motion) rules.
   *
   * @default false
   */
  motion?: boolean;
  /**
   * `react-doctor` Preact preset.
   *
   * @default false
   */
  preact?: boolean;
  /**
   * `react-doctor` React Three Fiber rules.
   *
   * @default false
   */
  r3f?: boolean;
  /**
   * `react-doctor` Radix UI rules.
   *
   * @default false
   */
  radix?: boolean;
  /**
   * React 19 rules. When disabled, React 19-only APIs and migrations are not
   * suggested; when enabled, React 18 ref-cleanup warnings are dropped.
   *
   * @default false
   */
  react19?: boolean;
  /**
   * `react-doctor` React Aria rules.
   *
   * @default false
   */
  reactAria?: boolean;
  /**
   * `react-doctor` react-markdown rules.
   *
   * @default false
   */
  reactMarkdown?: boolean;
  /**
   * `react-doctor` React Native and Expo preset.
   *
   * @default false
   */
  reactNative?: boolean;
  /**
   * `react-doctor` React Router rules (routing, loaders, navigation, search params).
   * Framework-mode server rules also require {@link ReactConfigInclude.ssr}.
   *
   * @default false, or `true` when `reactRouterV8` is enabled
   */
  reactRouter?: boolean;
  /**
   * `react-doctor` React Router v8 rules (removed imports, future flags, and meta fields).
   * Implies {@link ReactConfigInclude.reactRouter} unless it is explicitly `false`.
   *
   * @default false
   */
  reactRouterV8?: boolean;
  /**
   * `react-doctor` Redux rules.
   *
   * @default false
   */
  redux?: boolean;
  /**
   * `eslint-plugin-react-refresh` rules for Vite HMR.
   *
   * @default true
   */
  refresh?: boolean;
  /**
   * `react-doctor` Remotion rules.
   *
   * @default false
   */
  remotion?: boolean;
  /**
   * React Server Components and Server Functions rules.
   *
   * @default false
   */
  server?: boolean;
  /**
   * `react-doctor` shadcn/ui rules.
   *
   * @default false
   */
  shadcn?: boolean;
  /**
   * Server rendering and hydration rules, including React Router framework-mode
   * middleware and session rules when {@link ReactConfigInclude.reactRouter} is enabled.
   *
   * @default false
   */
  ssr?: boolean;
  /**
   * `react-doctor` styled-components rules.
   *
   * @default false
   */
  styledComponents?: boolean;
  /**
   * `react-doctor` TanStack Form preset.
   *
   * @default false
   */
  tanstackForm?: boolean;
  /**
   * `react-doctor` TanStack Query preset.
   *
   * @default false
   */
  tanstackQuery?: boolean;
  /**
   * `react-doctor` TanStack Start preset.
   *
   * @default false
   */
  tanstackStart?: boolean;
  /**
   * `react-doctor` TanStack Table preset.
   *
   * @default false
   */
  tanstackTable?: boolean;
  /**
   * `react-doctor` TanStack Virtual preset.
   *
   * @default false
   */
  tanstackVirtual?: boolean;
  /**
   * `react-doctor` three.js rules.
   *
   * @default false
   */
  three?: boolean;
  /**
   * `react-doctor` Valtio rules.
   *
   * @default false
   */
  valtio?: boolean;
  /**
   * `react-doctor` WebGL rules.
   *
   * @default false
   */
  webgl?: boolean;
  /**
   * `eslint-plugin-react-you-might-not-need-an-effect` rules. When disabled, the
   * equivalent `react-doctor` rules are used instead.
   *
   * @default true
   */
  youMightNotNeedAnEffect?: boolean;
  /**
   * `react-doctor` Zod rules. Off by default because `eslint-plugin-zod` is more comprehensive.
   *
   * @default false
   */
  zod?: boolean;
  /**
   * `react-doctor` Zustand rules.
   *
   * @default false
   */
  zustand?: boolean;
};
