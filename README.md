# Code Standards

Opinionated, composable linting standards for TypeScript projects, for ESLint and Oxlint. Choose the layers your project
needs, install their peers, and keep project-specific decisions in your own configuration.

**Explicit composition. Optional integrations. Typed configuration. Custom rules.**

[Quick start](#quick-start) · [Choosing layers](#choosing-layers) · [Custom rules](#custom-rules) ·
[Development](#development) · [Releases](#builds-and-releases)

## Packages

| Package                                                                  | Release tag         | Purpose                                                                                                 |
| ------------------------------------------------------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------- |
| [`@josegalre/code-standards-eslint`](./packages/eslint-config/README.md) | `eslint-v<version>` | ESLint flat-config layers and local rules, distributed as ESM with TypeScript declarations.             |
| [`@josegalre/code-standards-oxlint`](./packages/oxlint-config/README.md) | `oxlint-v<version>` | Oxlint layers (native Rust rules plus ESLint JS plugins) and the same local rules, for Vite+ or Oxlint. |
| `@josegalre/code-standards-rules` (private)                              | —                   | The [custom rules](./packages/rules/src/README.md), bundled into both published packages.               |
| `@josegalre/code-standards-utils` (private)                              | —                   | Shared rule groups, React/Sonar presets, and helpers, bundled into both published packages.             |

Each published package is versioned, checked, built, and released on its own. The repository root and the two internal
packages are private workspaces, not installable packages.

## Quick start

### Requirements

- **Node.js 24.21.0 or newer.**
- **ESLint `^10.13.0`**, the required peer dependency of the ESLint package. The Oxlint package runs on Vite+ or Oxlint
  instead; see [Use Oxlint instead](#use-oxlint-instead).
- **pnpm 12.14.0 or newer** for workspace development and the commands below. Consumers can use another package manager.

### 1. Install the package and selected peers

In an existing TypeScript project:

```sh
pnpm add -D @josegalre/code-standards-eslint eslint @eslint/js \
  @typescript-eslint/eslint-plugin @typescript-eslint/parser \
  typescript globals
```

With Vite+, the same installation is:

```sh
vp add -D @josegalre/code-standards-eslint eslint @eslint/js \
  @typescript-eslint/eslint-plugin @typescript-eslint/parser \
  typescript globals
```

This installs the peers for the `setup()`, `javascript()`, and `typescript()` layers used below. The `custom()` layer needs
no additional plugin package. Check the supported peer ranges (the `peers` catalog of
[`pnpm-workspace.yaml`](./pnpm-workspace.yaml), published as plain ranges) when selecting versions.

### 2. Create `eslint.config.ts`

```ts
import { eslintConfig } from '@josegalre/code-standards-eslint/core';
import { custom } from '@josegalre/code-standards-eslint/custom';
import { javascript } from '@josegalre/code-standards-eslint/javascript';
import { setup } from '@josegalre/code-standards-eslint/setup';
import { typescript } from '@josegalre/code-standards-eslint/typescript';

export default eslintConfig(setup(), javascript(), typescript(), custom(), {
  files: ['**/*.{ts,tsx}'],
  name: 'project-overrides',
  rules: {
    'no-console': 'warn',
  },
});
```

`eslintConfig()` combines only the entries you pass; it does not enable a preset implicitly. Later entries override
earlier ones, so keep project-specific adjustments last.

### 3. Run ESLint and TypeScript

```sh
pnpm exec eslint . --flag unstable_native_nodejs_ts_config
pnpm exec tsc --noEmit
```

With Vite+, run the project's local binaries through `vp exec`:

```sh
vp exec eslint . --flag unstable_native_nodejs_ts_config
vp exec tsc --noEmit
```

The ESLint flag enables native loading of `eslint.config.ts`. With `eslint.config.mjs`, the same example works without
that flag.

Linting does not replace the TypeScript compiler. The JavaScript and TypeScript layers deliberately leave unused-symbol
checks to TypeScript; enable `noUnusedLocals` and `noUnusedParameters` in your `tsconfig.json` if you want those checks.

### Use Oxlint instead

`@josegalre/code-standards-oxlint` offers the same layer model for Oxlint, run either by Vite+ or by standalone Oxlint.
The native Rust layers and `custom()` need no extra peers.

#### With Vite+

```sh
vp add -D @josegalre/code-standards-oxlint vite-plus
```

```ts
// vite.config.ts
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

```sh
vp lint
```

#### With Oxlint

```sh
pnpm add -D @josegalre/code-standards-oxlint oxlint
```

```ts
// oxlint.config.ts
import { oxlintConfig } from '@josegalre/code-standards-oxlint/core';
import { custom } from '@josegalre/code-standards-oxlint/custom';
import { javascript } from '@josegalre/code-standards-oxlint/javascript';
import { setup } from '@josegalre/code-standards-oxlint/setup';
import { typescript } from '@josegalre/code-standards-oxlint/typescript';
import { defineConfig } from 'oxlint';

export default defineConfig(oxlintConfig(setup({ typeAware: false }), javascript(), typescript(), custom()));
```

```sh
pnpm exec oxlint
```

Standalone Oxlint finds `oxlint.config.ts` on its own but does not include the type-aware linter that `setup()` enables by
default, hence `typeAware: false`; install `oxlint-tsgolint` instead to keep type-aware rules. See the
[Oxlint package guide](./packages/oxlint-config/README.md) for its layers, peers, and the rules it deliberately leaves out.

## Choosing layers

Use **`/core` plus individual layer subpaths** to keep installations selective. Plugin integrations are optional peers,
but a layer's peers must be installed before you import it.

> **Avoid the root import for partial installations.** Importing from `@josegalre/code-standards-eslint` eagerly loads
> every layer and requires all of their plugin peers, even if you only use one named export.

Available integrations cover:

- **Language and environment:** JavaScript rules, TypeScript, shared globals and ignores, and Node.js.
- **Code quality:** promises, regular expressions, security, SonarJS, Unicorn, Antfu, and additional focused plugins.
- **Style and documentation:** ESLint Stylistic, Perfectionist, and JSDoc.
- **React and testing:** React-specific checks, React Refresh, Vitest, and Testing Library.
- **Structured data:** JSON/JSONC and YAML.
- **Local conventions:** the three custom rules below.

See the layer and peer dependency matrices for [ESLint](./packages/eslint-config/README.md#layers-and-their-peers) and
[Oxlint](./packages/oxlint-config/README.md#layers-and-their-peers) for exact subpaths and installation requirements. The [workspace ESLint configuration](./eslint.config.ts) demonstrates the complete composition;
it is not a dependency-minimal starting point.

### Scope and defaults

- **TypeScript-first:** `javascript()` and `custom()` target `**/*.{ts,tsx}` by default, not `.js` or `.jsx`. Most ESLint
  layers accept `files`, for example `javascript({ files: ['**/*.{js,jsx,ts,tsx}'] })`, to change its scope.
- **Shared globals:** `setup()` enables both browser and Node.js globals and adds common generated-directory ignores.
  Disable either with `setup({ env: { browser: false } })` or `setup({ env: { node: false } })`.
- **Other options:** `perfectionist({ type, order })` changes the sorting, `testing({ framework })` picks the Testing
  Library preset (`react` by default), and the ESLint `jsonc({ indent })` changes the JSON indentation.
- **Repository-shaped overrides:** `overrides()` contains path-specific adjustments, including rules from other plugin
  layers. Use it with the corresponding integrations rather than as a standalone preset.
- **Public types:** `EslintConfig` and `RuleOptions` are available from `/types` and `/core`. See the
  [type contract](./packages/eslint-config/README.md#public-types) for third-party rule composition.

## Custom rules

The opt-in `custom()` layer of both packages registers these rules under the `custom` namespace for TypeScript and TSX
(in Oxlint, as a JS plugin):

| Rule                                                                                     | Purpose                                                                                                 |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [`custom/no-duplicate-imports`](./packages/rules/src/no-duplicate-imports/README.md)     | Detect duplicate imports and named re-exports; merge compatible declarations.                           |
| [`custom/no-inline-type-imports`](./packages/rules/src/no-inline-type-imports/README.md) | Move inline `type` specifiers into dedicated type imports.                                              |
| [`custom/no-param-destructuring`](./packages/rules/src/no-param-destructuring/README.md) | Move parameter destructuring into the function body and extract inline object types into named aliases. |

The layer supplies the rules, not a TypeScript parser; pair it with `typescript()` or configure a compatible parser
yourself. Some cases intentionally report without an autofix. Each rule's documentation explains its options and fix boundaries.

For preset options, rule defaults, and test conventions, read the [custom rules guide](./packages/rules/src/README.md).

## Development

### Set up the workspace

```sh
git clone https://github.com/JoseGalRe/code-standards.git
cd code-standards
pnpm install --frozen-lockfile
```

Run the following commands from the repository root. The workspace scripts use the pinned Vite+ toolchain; no global
`vp` installation is required. Development installs all plugin integrations so the complete package can be checked.

Dependency versions live in the catalogs of [`pnpm-workspace.yaml`](./pnpm-workspace.yaml): the default catalog pins
the exact tested version of every external development dependency (`catalog:`), and the `peers` catalog holds the
published packages' peer ranges (`catalog:peers`), which `pnpm publish` replaces with the plain range. When you update
a plugin, change both entries so the peer minimum stays the tested version; `scripts/catalog-test.ts` fails otherwise.

| Command              | Purpose                                                    |
| -------------------- | ---------------------------------------------------------- |
| `pnpm typecheck`     | Run the packages' TypeScript compiler checks.              |
| `pnpm eslint:check`  | Check package source and scripts with ESLint.              |
| `pnpm test`          | Run the package test suites.                               |
| `pnpm test:coverage` | Run tests with coverage and enforce configured thresholds. |
| `pnpm fmt:check`     | Check workspace formatting, including Markdown.            |
| `pnpm build`         | Build the distributable library artifacts.                 |

This repository validates its own sources with ESLint and the [workspace ESLint configuration](./eslint.config.ts); the
Oxlint package is checked by its end-to-end test, which lints sample files with every layer. Vite+ handles task
orchestration, testing, formatting, and library packaging.

To check one package and the internal packages it bundles, filter the task with `<name>...`, as the release workflow does:

```sh
pnpm exec vp run -F '@josegalre/code-standards-oxlint...' test
```

### Work on a custom rule

Keep each rule's implementation, `*-test.ts` suite, and README together in its own directory. Run one rule's tests with
the locally installed tool:

```sh
pnpm exec vp run @josegalre/code-standards-rules#test no-param-destructuring
```

Rule tests use ESLint's `RuleTester` and real-linter regression cases. Each of the three custom rule implementations has
per-file **100% statement, branch, function, and line coverage thresholds**. See the
[testing guide](./packages/rules/src/README.md#run-the-tests) for the coverage command.

### Repository layout

```text
packages/eslint-config/    @josegalre/code-standards-eslint
  src/configs/             Composable flat-config layers
  scripts/                 ESLint rule-type generation
packages/oxlint-config/    @josegalre/code-standards-oxlint
  src/configs/             Composable Oxlint layers
  src/plugins/custom.ts    Oxlint JS plugin exposing the custom rules
  scripts/                 Oxlint rule-type generation
packages/rules/            Private: custom rules, colocated tests, and rule documentation
packages/utils/            Private: shared rule groups, presets, helpers, and their tests
scripts/                   Release helpers used by the publish workflow
eslint.config.ts           Workspace composition of all ESLint layers
vite.config.ts             Shared formatting configuration and release-script tests
```

## Builds and releases

Both packages ship ESM `.js` files and `.d.ts` declarations with stable paths matching the source structure. Plugins are
not bundled; the private `rules` and `utils` packages are. Builds emit no source maps or hashed chunks. Each package's
`prepack` hook rebuilds the library before a tarball is created; building alone does not publish anything.

See Build and package for [ESLint](./packages/eslint-config/README.md#build-and-package) and
[Oxlint](./packages/oxlint-config/README.md#build-and-package) for the distinction between building the library and
creating a package-manager tarball.

Each package is released independently by pushing its own tag, which triggers the
[publish workflow](./.github/workflows/publish.yml):

| Tag                 | Package                                                           |
| ------------------- | ----------------------------------------------------------------- |
| `eslint-v<version>` | [`packages/eslint-config`](./packages/eslint-config/package.json) |
| `oxlint-v<version>` | [`packages/oxlint-config`](./packages/oxlint-config/package.json) |

Releases up to 0.1.5 of the ESLint package used plain `v<version>` tags, which no longer trigger the workflow.

The version in the tag must match that package's `version`. The workflow type-checks, lints, tests, and builds only that
package and the internal packages it bundles, publishes it to npm with trusted publishing (OIDC) and provenance unless
the version is already there, and creates the GitHub release from the matching section of the package's `CHANGELOG.md`.

A package that is not on npm yet needs a one-time manual publish before its trusted publisher can be configured on
npmjs.com; allow `npm publish` in that configuration, since the workflow publishes directly.

## License

MIT.
