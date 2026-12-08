# @josegalre/code-standards-oxlint

[![release](https://img.shields.io/github/v/release/JoseGalRe/code-standards?filter=v*&label=release)](https://github.com/JoseGalRe/code-standards/releases)
[![npm](https://img.shields.io/npm/v/@josegalre/code-standards-oxlint?label=npm)](https://www.npmjs.com/package/@josegalre/code-standards-oxlint)
[![tests](https://img.shields.io/github/actions/workflow/status/JoseGalRe/code-standards/publish.yml?label=tests)](https://github.com/JoseGalRe/code-standards/actions/workflows/publish.yml)
[![license](https://img.shields.io/npm/l/@josegalre/code-standards-oxlint)](https://github.com/JoseGalRe/code-standards#license)

Composable Oxlint configuration layers combining Oxlint's native Rust plugins, verified ESLint JS plugins (`jsPlugins`), and custom rules. Distributed as ESM JavaScript with TypeScript declarations for `vite.config.ts` (`vite-plus`) or `oxlint.config.ts`.

## Installation and optional integrations

Either Vite+ (`vite-plus`) or standalone Oxlint (`oxlint`) runs the linter; both are optional peers, so install the one you
use. ESLint JS plugin packages are optional peers too: install only those needed by the layers you select. Supported peer
ranges are declared in the published `package.json`; each range starts at the version the package is tested with.

Use independent subpaths for partial installations. The native Rust layers and `custom()` need no extra peers.

### With Vite+

Install the package with Vite+:

```sh
vp add -D @josegalre/code-standards-oxlint vite-plus
```

Put the layers in the `lint` field of `vite.config.ts`:

```ts
import { oxlintConfig } from '@josegalre/code-standards-oxlint/core';
import { custom } from '@josegalre/code-standards-oxlint/custom';
import { javascript } from '@josegalre/code-standards-oxlint/javascript';
import { setup } from '@josegalre/code-standards-oxlint/setup';
import { typescript } from '@josegalre/code-standards-oxlint/typescript';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  lint: oxlintConfig(setup(), javascript(), typescript(), custom()),
});
```

Run it, optionally fixing what can be fixed:

```sh
vp lint
vp lint --fix
```

Vite+ ships the type-aware linter, so `setup()` keeps type-aware rules enabled (`options.typeAware: true`) by default.

### With Oxlint

Install the package with Oxlint and any package manager, for example pnpm:

```sh
pnpm add -D @josegalre/code-standards-oxlint oxlint
```

Export the layers from `oxlint.config.ts`, which Oxlint finds on its own:

```ts
import { oxlintConfig } from '@josegalre/code-standards-oxlint/core';
import { custom } from '@josegalre/code-standards-oxlint/custom';
import { javascript } from '@josegalre/code-standards-oxlint/javascript';
import { setup } from '@josegalre/code-standards-oxlint/setup';
import { typescript } from '@josegalre/code-standards-oxlint/typescript';
import { defineConfig } from 'oxlint';

export default defineConfig(oxlintConfig(setup({ typeAware: false }), javascript(), typescript(), custom()));
```

Run it with Node.js, which Oxlint needs for JavaScript and TypeScript config files (`pnpm exec` does so):

```sh
pnpm exec oxlint
pnpm exec oxlint --fix
```

Standalone Oxlint does not include the type-aware linter, which `setup()` enables by default. Disable it with
`setup({ typeAware: false })` as above, or install the separate `oxlint-tsgolint` package that Oxlint asks for and keep
`setup()`.

### Combining layers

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

With standalone Oxlint, pass the same `config.oxlintConfig(...)` call to `defineConfig` from `oxlint` in `oxlint.config.ts`.

**The root eagerly loads every layer and therefore needs every JS plugin peer.** Use `/core` and per-layer subpaths when installing only selected peers.

### Layers and their peers

| Subpath                                                                           | Engine                               | Additional peers                                                                                                |
| --------------------------------------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `/core`, `/custom`, `/plugins/custom`, `/types`                                   | Native / built-in JS plugin          | None                                                                                                            |
| `/setup`, `/javascript`, `/typescript`, `/promise`, `/node`, `/unicorn`, `/jsdoc` | Native Rust                          | None                                                                                                            |
| `/overrides`                                                                      | Overrides only                       | None; compose with the layers whose rules are overridden                                                        |
| `/antfu`                                                                          | `jsPlugins`                          | `eslint-plugin-antfu`                                                                                           |
| `/others`                                                                         | `jsPlugins`                          | `@e18e/eslint-plugin`, `eslint-plugin-de-morgan`, `eslint-plugin-zod`                                           |
| `/perfectionist`                                                                  | `jsPlugins`                          | `eslint-plugin-perfectionist`                                                                                   |
| `/react`                                                                          | Native Rust + `jsPlugins`            | `eslint-plugin-react-doctor`, `eslint-plugin-react-refresh`, `eslint-plugin-react-you-might-not-need-an-effect` |
| `/regexp`                                                                         | `jsPlugins`                          | `eslint-plugin-regexp`                                                                                          |
| `/security`                                                                       | `jsPlugins`                          | `eslint-plugin-security`                                                                                        |
| `/sonar`                                                                          | `jsPlugins`                          | `eslint-plugin-sonarjs`                                                                                         |
| `/stylistic`                                                                      | `jsPlugins`                          | `@stylistic/eslint-plugin`                                                                                      |
| `/testing`                                                                        | Native Rust (`vitest`) + `jsPlugins` | `eslint-plugin-testing-library`                                                                                 |

### Documented Oxlint differences and disabled rules

Rules that cannot run cleanly in Oxlint are explicitly turned off or omitted with inline comments explaining why:

- **Type-aware JS plugins**: Oxlint executes type-aware linting natively (`options.typeAware: true`) via Rust/`tsgolint`, and does not expose `typescript-eslint`'s `parserServices` to JS plugins:
  - `e18e/no-indexof-equality` is disabled in `/others` because it throws when `parserServices` is absent.
  - `@eslint-react/eslint-plugin` is omitted from `/react` for the same reason; Oxlint's native `react`, `react-perf`, and `jsx-a11y` plugins cover hooks, DOM safety, and JSX checks instead.
- **Non-JS/TS parsers**: Oxlint only parses JavaScript, TypeScript, JSX, and TSX, so `eslint-plugin-jsonc` and `eslint-plugin-yml` are not included (including `package.json` `jsonc/*` rules in `/overrides`): they need their own parsers, which JS plugins cannot provide. Format JSON and YAML with `vp fmt` instead, as in [Stylistic rules and formatting](#stylistic-rules-and-formatting).
- **Formatting**: `@stylistic/eslint-plugin` and `eslint-plugin-antfu` are the opt-in `/stylistic` and `/antfu` layers for projects that enforce JavaScript and TypeScript style through lint rules. Do not let `vp fmt` format the same files, because each rewrites the other's output; limit it to JSON and YAML as in [Stylistic rules and formatting](#stylistic-rules-and-formatting). `perfectionist/sort-imports` defaults to `off` to avoid conflicting with `fmt.sortImports` (opt in via `perfectionist({ sortImports: true })`).
- **React version**: Oxlint requires a semver string in `settings.react.version` (`"detect"` fails config parsing). `/react` defaults to `"18.3"` (or `"19.0"` when `include.react19` is enabled) and accepts a custom `version`.

### Custom rules

The `/custom` layer registers three repository rules via `/plugins/custom`:

- `custom/no-duplicate-imports`: merges compatible duplicate imports without dropping bindings or type modifiers.
- `custom/no-inline-type-imports`: separates inline `type` specifiers into dedicated type imports.
- `custom/no-param-destructuring`: moves value destructuring into the body and extracts inline object annotations.

They are the same implementations as the ESLint package's `custom()` layer, kept in the repository's private
[`packages/rules`](https://github.com/JoseGalRe/code-standards/tree/main/packages/rules/src) workspace package with their
documentation and tests. Oxlint applies autofixes in a single pass, so `custom/no-param-destructuring` may need a second
`--fix` run: the first one extracts the named parameter type and the second moves the destructuring into the body.

### Stylistic rules and formatting

`stylistic()` loads `@stylistic/eslint-plugin` as `style` with the same rules and options as the ESLint package's layer:
2-space indentation, single quotes, semicolons, 1TBS braces, parenthesized arrow parameters, JSX rules, consistent quoted
props, and a 128-column limit by default. It accepts every option of the plugin's
[`configs.customize()`](https://eslint.style/guide/config-presets#configuration-factory) except `pluginName`, plus
`maxLength`. `antfu()` adds the ESLint package's `eslint-plugin-antfu` rules (`consistent-chaining` and
`consistent-list-newline`); their fixes only break or join lines, so use it together with `stylistic()`.

These layers replace a formatter for JavaScript and TypeScript. Oxlint does not read JSON or YAML, so keep `vp fmt`
(`oxfmt`) for those files only, with `fmt.ignorePatterns`:

```ts
import { oxlintConfig } from '@josegalre/code-standards-oxlint/core';
import { antfu } from '@josegalre/code-standards-oxlint/antfu';
import { setup } from '@josegalre/code-standards-oxlint/setup';
import { stylistic } from '@josegalre/code-standards-oxlint/stylistic';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  fmt: {
    // Ignore everything, then bring back directories and the files Oxlint cannot read.
    ignorePatterns: ['*', '!*/', '!*.json', '!*.jsonc', '!*.yml', '!*.yaml'],
  },
  lint: oxlintConfig(setup(), stylistic({ maxLength: 100 }), antfu()),
});
```

`'!*/'` is required: without it `'*'` also ignores every directory, and nothing below the root is formatted. Add
`'!*.md'` to keep formatting Markdown. With standalone Oxlint, install the `oxfmt` package and put the same
`ignorePatterns` in `.oxfmtrc.json`.

Oxlint applies autofixes in a single pass, and fixes that touch the same code wait for the next one, so a file with many
style violations can need two or three `--fix` runs (or saves in the editor).

### VS Code

The [Oxc extension](https://marketplace.visualstudio.com/items?itemName=oxc.oxc-vscode) (`oxc.oxc-vscode`) runs
`vp lint --lsp` and `vp fmt --lsp` from the project's `vite-plus`, so the editor uses the `lint` and `fmt` fields of
`vite.config.ts`, JS plugins included. Standalone projects use their local `oxlint` and `oxfmt` packages and config
files instead. For the setup above, recommend the extension in `.vscode/extensions.json`:

```json
{
  "recommendations": ["oxc.oxc-vscode"]
}
```

and configure saving in `.vscode/settings.json`:

```jsonc
{
  // No formatter runs on save by itself: the code actions below decide what changes.
  "editor.formatOnSave": false,
  "editor.codeActionsOnSave": {
    // Formats with oxfmt, but only where it is the default formatter: JSON and YAML below.
    "source.format.oxc": "always",
    // Then applies the Oxlint fixes, `style/*` and `antfu/*` included.
    "source.fixAll.oxc": "always",
  },
  "[json]": { "editor.defaultFormatter": "oxc.oxc-vscode" },
  "[jsonc]": { "editor.defaultFormatter": "oxc.oxc-vscode" },
  "[yaml]": { "editor.defaultFormatter": "oxc.oxc-vscode" },
}
```

- `source.format.oxc` runs **Format Document**, and only for languages whose default formatter is `oxc.oxc-vscode`. In
  JavaScript and TypeScript files it does nothing, so lint fixes are the only changes there. Listing it before
  `source.fixAll.oxc` formats first and fixes after.
- Keep `editor.formatOnSave` off: with it on, VS Code can run another formatter it finds for TypeScript, such as its
  built-in one, which fights the `style/*` rules.
- Keep the `[language]` blocks in line with `fmt.ignorePatterns`: oxfmt also skips ignored files when the editor asks.
  Add `"[markdown]"` together with `'!*.md'`.
- Each save applies one pass of fixes; save again if diagnostics remain.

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

The build emits only `.js` and `.d.ts` under `dist`, preserving the source structure. Plugins are not bundled; the private
`@josegalre/code-standards-rules` and `@josegalre/code-standards-utils` workspace packages are, so consumers never
install them. The `prepack` hook rebuilds the library before creating a tarball.

Pushing a `v<version>` tag publishes this package together with `@josegalre/code-standards-eslint`, both with that
version, through the [publish workflow](https://github.com/JoseGalRe/code-standards/blob/main/.github/workflows/publish.yml).
