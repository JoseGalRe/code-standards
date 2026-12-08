# @josegalre/code-standards-oxlint

Composable Oxlint configuration layers combining Oxlint's native Rust plugins, verified ESLint JS plugins (`jsPlugins`), and custom rules. Distributed as ESM JavaScript with TypeScript declarations for `vite.config.ts` (`vite-plus`) or `oxlint.config.ts`.

## Installation and optional integrations

`vite-plus` (or standalone `oxlint`) runs the linter. ESLint JS plugin packages are optional peers: install only those needed by the layers you select. Supported peer ranges are declared in [`package.json`](./package.json).

For example, with Vite+:

```sh
vp add -D @josegalre/code-standards-oxlint vite-plus
```

Use independent subpaths for partial installations (zero extra peers needed when using only native Rust layers and custom rules):

```ts
import { oxlintConfig } from '@josegalre/code-standards-oxlint/core';
import { custom } from '@josegalre/code-standards-oxlint/custom';
import { javascript } from '@josegalre/code-standards-oxlint/javascript';
import { setup } from '@josegalre/code-standards-oxlint/setup';
import { typescript } from '@josegalre/code-standards-oxlint/typescript';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  lint: oxlintConfig(
    setup(),
    javascript(),
    typescript(),
    custom(),
  ),
});
```

`oxlintConfig` merges only the layers you supply into a single flat `OxlintConfig`: deduplicating `plugins`, `jsPlugins`, and `ignorePatterns`, merging `rules`, `env`, `globals`, `categories`, `options`, and `settings` in order, and concatenating `overrides`.

### Root entry point

The root entry point re-exports all layers, `oxlintConfig`, and public types:

```ts
import * as config from '@josegalre/code-standards-oxlint';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  lint: config.oxlintConfig(
    config.setup(),
    config.javascript(),
    config.typescript(),
    config.promise(),
    config.node(),
    config.unicorn(),
    config.jsdoc(),
    config.sonar(),
    config.regexp(),
    config.security(),
    config.others(),
    config.perfectionist(),
    config.react(),
    config.testing(),
    config.custom(),
    config.overrides(),
  ),
});
```

**The root eagerly loads every layer and therefore needs every JS plugin peer.** Use `/core` and per-layer subpaths when installing only selected peers.

### Layers and their peers

| Subpath | Engine | Additional peers |
| --- | --- | --- |
| `/core`, `/custom`, `/plugins/custom`, `/types` | Native / built-in JS plugin | None |
| `/setup`, `/javascript`, `/typescript`, `/promise`, `/node`, `/unicorn`, `/jsdoc` | Native Rust | None |
| `/overrides` | Overrides only | None; compose with the layers whose rules are overridden |
| `/others` | `jsPlugins` | `@e18e/eslint-plugin`, `eslint-plugin-de-morgan`, `eslint-plugin-zod` |
| `/perfectionist` | `jsPlugins` | `eslint-plugin-perfectionist` |
| `/react` | Native Rust + `jsPlugins` | `eslint-plugin-react-doctor`, `eslint-plugin-react-refresh`, `eslint-plugin-react-you-might-not-need-an-effect` |
| `/regexp` | `jsPlugins` | `eslint-plugin-regexp` |
| `/security` | `jsPlugins` | `eslint-plugin-security` |
| `/sonar` | `jsPlugins` | `eslint-plugin-sonarjs` |
| `/testing` | Native Rust (`vitest`) + `jsPlugins` | `eslint-plugin-testing-library` |

### Documented Oxlint differences and disabled rules

Rules that cannot run cleanly in Oxlint are explicitly turned off or omitted with inline comments explaining why:

- **Type-aware JS plugins**: Oxlint executes type-aware linting natively (`options.typeAware: true`) via Rust/`tsgolint`, and does not expose `typescript-eslint`'s `parserServices` to JS plugins:
  - `e18e/no-indexof-equality` is disabled in `/others` because it throws when `parserServices` is absent.
  - `@eslint-react/eslint-plugin` is omitted from `/react` for the same reason; Oxlint's native `react`, `react-perf`, and `jsx-a11y` plugins cover hooks, DOM safety, and JSX checks instead.
- **Non-JS/TS parsers**: Oxlint only parses JavaScript, TypeScript, JSX, and TSX, so `eslint-plugin-jsonc` and `eslint-plugin-yml` are not included (including `package.json` `jsonc/*` rules in `/overrides`).
- **Formatting**: `@stylistic/eslint-plugin` and `eslint-plugin-antfu` are omitted assuming `vp fmt` (`oxfmt`) handles formatting. `perfectionist/sort-imports` defaults to `off` to avoid conflicting with `fmt.sortImports` (opt in via `perfectionist({ sortImports: true })`).
- **React version**: Oxlint requires a semver string in `settings.react.version` (`"detect"` fails config parsing). `/react` defaults to `"18.3"` (or `"19.0"` when `include.react19` is enabled) and accepts a custom `version`.

### Custom rules

The `/custom` layer registers three repository rules via `/plugins/custom`:

- `custom/no-duplicate-imports`: merges compatible duplicate imports without dropping bindings or type modifiers.
- `custom/no-inline-type-imports`: separates inline `type` specifiers into dedicated type imports.
- `custom/no-param-destructuring`: moves value destructuring into the body and extracts inline object annotations.

### Public types

```ts
import type {
  OxlintConfig,
  OxlintConfigInput,
  OxlintOverride,
  OxlintRuleEntry,
  OxlintRules,
  OxlintSeverity,
  OxlintTypedRuleEntry,
  RuleOptions,
} from '@josegalre/code-standards-oxlint/types';
```

These types are also re-exported from `/core` and the root entry point. `OxlintRules` combines Oxlint's native typed rule definitions (including `eslint/*` prefixed aliases) with generated `RuleOptions` for all `jsPlugins` rules.

## Build and package

```sh
vp run @josegalre/code-standards-oxlint#build
vp pm pack --filter @josegalre/code-standards-oxlint --pack-destination ./artifacts
```
