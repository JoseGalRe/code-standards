# @josegalre/code-standards-eslint

[![release](https://img.shields.io/github/v/release/JoseGalRe/code-standards?filter=eslint-v*&label=release)](https://github.com/JoseGalRe/code-standards/releases?q=eslint-v)
[![npm](https://img.shields.io/npm/v/@josegalre/code-standards-eslint?label=npm)](https://www.npmjs.com/package/@josegalre/code-standards-eslint)
[![tests](https://img.shields.io/github/actions/workflow/status/JoseGalRe/code-standards/publish.yml?label=tests)](https://github.com/JoseGalRe/code-standards/actions/workflows/publish.yml)
[![license](https://img.shields.io/npm/l/@josegalre/code-standards-eslint)](https://github.com/JoseGalRe/code-standards#license)

Composable ESLint flat-config layers, distributed as ESM JavaScript with TypeScript declarations.

## Installation and optional integrations

ESLint is the required peer. Plugin packages are optional peers: install only those needed by the layers you select.
The supported peer versions are declared in the published `package.json`; each range starts at the version the
package is tested with.

For example, with pnpm or with Vite+:

```sh
pnpm add -D @josegalre/code-standards-eslint eslint @eslint/js
vp add -D @josegalre/code-standards-eslint eslint @eslint/js
```

Any package manager can install the package; consumers do not need Vite+. Vite+ is only this repository's development toolchain.

Use independent subpaths for partial installations, for example in `eslint.config.ts`:

```ts
import { eslintConfig } from '@josegalre/code-standards-eslint/core';
import { javascript } from '@josegalre/code-standards-eslint/javascript';

export default eslintConfig(javascript());
```

Run ESLint with pnpm, or through Vite+ with `vp exec`. The flag enables native loading of `eslint.config.ts`; an
`eslint.config.mjs` works without it:

```sh
pnpm exec eslint . --flag unstable_native_nodejs_ts_config
vp exec eslint . --flag unstable_native_nodejs_ts_config
```

To lint the same project with Oxlint, use
[`@josegalre/code-standards-oxlint`](https://www.npmjs.com/package/@josegalre/code-standards-oxlint), which offers the
same layers and custom rules for Vite+ (`vp lint`) and standalone Oxlint.

`eslintConfig` only combines the layers you supply. It does not enable a preset implicitly.
Pass an empty array (`eslintConfig([])`) when no layers are needed; ESLint requires at least one argument.

### Root entry point

The root entry point retains all existing named exports:

```ts
import { eslintConfig, javascript } from '@josegalre/code-standards-eslint';
```

**The root eagerly loads every layer and therefore needs every layer's plugin peers.** It is retained for existing
imports, not for dependency isolation. Use `/core` and per-layer subpaths when installing only selected peers.

### Layers and their peers

All layers are named exports from their corresponding subpath. ESLint is required in addition to the peers below.

| Subpath                      | Additional peers                                                                                                                               |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `/core`, `/custom`, `/types` | None                                                                                                                                           |
| `/antfu`                     | `eslint-plugin-antfu`                                                                                                                          |
| `/javascript`                | `@eslint/js`                                                                                                                                   |
| `/jsdoc`                     | `eslint-plugin-jsdoc`                                                                                                                          |
| `/jsonc`                     | `eslint-plugin-jsonc`                                                                                                                          |
| `/node`                      | `eslint-plugin-n`                                                                                                                              |
| `/others`                    | `@e18e/eslint-plugin`, `eslint-plugin-de-morgan`, `eslint-plugin-zod`                                                                          |
| `/overrides`                 | No imports; compose with the plugin layers whose rules are overridden                                                                          |
| `/perfectionist`             | `eslint-plugin-perfectionist`                                                                                                                  |
| `/promise`                   | `eslint-plugin-promise`                                                                                                                        |
| `/react`                     | `@eslint-react/eslint-plugin`, `eslint-plugin-react-doctor`, `eslint-plugin-react-refresh`, `eslint-plugin-react-you-might-not-need-an-effect` |
| `/regexp`                    | `eslint-plugin-regexp`                                                                                                                         |
| `/security`                  | `eslint-plugin-security`                                                                                                                       |
| `/setup`                     | `globals`                                                                                                                                      |
| `/sonar`                     | `eslint-plugin-sonarjs`                                                                                                                        |
| `/stylistic`                 | `@stylistic/eslint-plugin`                                                                                                                     |
| `/testing`                   | `@vitest/eslint-plugin`, `eslint-plugin-testing-library`                                                                                       |
| `/typescript`                | `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`                                                                                |
| `/unicorn`                   | `eslint-plugin-unicorn`                                                                                                                        |
| `/yml`                       | `eslint-plugin-yml`                                                                                                                            |

Integrations can have their own peer requirements, such as TypeScript. Respect those packages' peer ranges too.
The local development installation deliberately includes all plugins to test the complete export surface.

### Stylistic options

`stylistic()` registers `@stylistic/eslint-plugin` as `style` with this repository's defaults: 2-space indentation,
single quotes, semicolons, 1TBS braces, parenthesized arrow parameters, JSX rules, consistent quoted props, and a
128-column limit. It accepts every option of the plugin's
[`configs.customize()`](https://eslint.style/guide/config-presets#configuration-factory) except `pluginName`, plus
`maxLength`; the layer's own rules (`brace-style`, the JSX rules, `max-len`, and `padding-line-between-statements`) follow
the same options and `severity`:

```ts
import { stylistic } from '@josegalre/code-standards-eslint/stylistic';

export default [stylistic({ braceStyle: 'stroustrup', indent: 4, maxLength: 100, semi: false })];
```

The `@josegalre/code-standards-oxlint` package provides the same layer for Oxlint.

### Custom rules with TypeScript

The custom layer itself imports no external plugin. Select a TypeScript parser when linting TypeScript syntax:

```ts
import { eslintConfig } from '@josegalre/code-standards-eslint/core';
import { custom } from '@josegalre/code-standards-eslint/custom';
import parser from '@typescript-eslint/parser';

export default eslintConfig(
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { parser },
  },
  custom(),
);
```

The layer provides three rules:

- `custom/no-duplicate-imports`: merges compatible duplicate imports without dropping bindings or type modifiers.
- `custom/no-inline-type-imports`: separates inline `type` specifiers into dedicated type imports.
- `custom/no-param-destructuring`: moves value destructuring into the body and, with the default `ignoreTypes: false`,
  extracts direct inline object annotations into names such as `ReadProps` for `function read`.

Override their options in a following config object. The rules live in the repository's private
[`packages/rules`](https://github.com/JoseGalRe/code-standards/tree/main/packages/rules/src) workspace package, with the
detailed contributor documentation and colocated rule tests. The build bundles their compiled code into `dist`; their
sources and tests are not included in the tarball.

### Public types

```ts
import type { EslintConfig, RuleOptions } from '@josegalre/code-standards-eslint/types';
```

These types are also exported from `/core` and the root. Published declarations retain the typed ESLint rule options.
The ESLint rule map remains open for third-party rules while validating known options. The generated Vitest
`valid-title` options expose `mustMatch` and `mustNotMatch` explicitly alongside the boolean flags.

`Linter.RulesConfig` is a type alias, not a mergeable interface. Do not redeclare it through module augmentation;
compose additional typed rules with `EslintConfig` and an intersection instead. Keep one instance of this package
in each TypeScript program, since distinct installations can introduce duplicate alias declarations.
This avoids requiring `exactOptionalPropertyTypes` in consumers: an interface extending both the open rule map
and the optional known rules would fail when that compiler option is disabled.

## Development

Run from the workspace root after restoring dependencies. Without a global Vite+ installation, use `pnpm exec vp`
in place of `vp` to launch the pinned workspace tool.

```sh
vp run -r typecheck
vp run -r eslint:check
vp run -r test
vp run -r test:coverage
vp fmt --check
vp run -r build
```

Tests, formatting, task orchestration, and library packaging use Vite+. ESLint remains the canonical validator for
the shared ESLint configurations and custom rules; the native Oxlint command is not a replacement for those checks.
Type checking continues to use the configured TypeScript compiler through `vp run typecheck`.

The package's `vite.config.ts` owns its `pack` and `test` settings. Formatting settings are shared in the workspace-root
`vite.config.ts`. The custom rule implementations in `packages/rules` retain their per-file 100% coverage thresholds.

The workspace pins Vite's alias to the core shipped with Vite+. That wrapper uses the Vite+ release number while
embedding Vite 8.3.4. The workspace therefore has version-specific peer exceptions for the pinned Vitest, Mocker,
and Vite React plugin versions, not blanket peer suppression. `strictPeerDependencies` stays enabled. See the
[upstream limitation](https://github.com/voidzero-dev/vite-plus/issues/2806). This development-only configuration
does not affect the dependencies of consumers of the tarball.

## Build and package

`vp pack` builds the library; `vp pm pack` creates the distributable package-manager tarball. They are different operations.

```sh
vp run @josegalre/code-standards-eslint#build
vp pm pack --filter @josegalre/code-standards-eslint --pack-destination ./artifacts
```

The `prepack` hook rebuilds the library before creating a tarball. Only `dist` and package metadata/documentation are
published: source files, tests, development tooling, and plugins are not bundled into the package. The private
`@josegalre/code-standards-rules` and `@josegalre/code-standards-utils` workspace packages are the exception: their code
is bundled into `dist`, so consumers never install them.
The build emits only `.js` and `.d.ts`, preserving the source directory structure (for example,
`dist/configs/promise.js`). Output names are stable, without hashed chunks, source maps, or debug annotations.
No publishing command runs automatically: pushing an `eslint-v<version>` tag publishes this
package through the [publish workflow](https://github.com/JoseGalRe/code-standards/blob/main/.github/workflows/publish.yml),
which checks and builds only this package and the internal packages it bundles.

## Toolchain references

- [Vite+ library packaging](https://viteplus.dev/guide/pack)
- [Vite+ tests](https://viteplus.dev/guide/test)
- [Vite+ task runner](https://viteplus.dev/guide/run)
