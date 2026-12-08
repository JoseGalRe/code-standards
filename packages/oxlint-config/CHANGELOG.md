# @josegalre/code-standards-oxlint

## 0.2.2

### Patch Changes

- New `/antfu` layer, also exported from the package root: loads `eslint-plugin-antfu` as a JS plugin with the ESLint package's `consistent-chaining` and `consistent-list-newline` rules. The plugin is a new optional peer. `RuleOptions` now types the `antfu/*` rules.
- README: how to combine `/stylistic` and `/antfu` with `vp fmt` limited to JSON and YAML through `fmt.ignorePatterns` (or `.oxfmtrc.json` with standalone Oxlint), and a VS Code setup for the Oxc extension that formats JSON and YAML with oxfmt and applies lint fixes on save.

## 0.2.1

### Patch Changes

- Both packages now share one version and are released together from a single `v<version>` tag, with one GitHub release for both; the `eslint-v<version>` and `oxlint-v<version>` tags are no longer used. No changes to the package itself.

## 0.2.0

### Minor Changes

- New `/stylistic` layer, also exported from the package root: loads `@stylistic/eslint-plugin` as a JS plugin under `style` with the same rules and options as the ESLint package's `stylistic()`, including `maxLength`. The plugin is a new optional peer. Use it instead of `vp fmt`, not alongside it. `RuleOptions` now types the `style/*` rules.
- `setup({ env: { browser, node } })` selects the browser and Node.js environments and globals; both default to `true`.
- `perfectionist()` accepts `type` (`'alphabetical' | 'line-length' | 'natural'`) and `order` (`'asc' | 'desc'`), applied to every perfectionist rule, alongside `sortImports`. The default is now `natural` for all of them: the recommended preset rules and `sort-imports` previously sorted alphabetically, so names with numbers (`x2` before `x10`) and intersection types (named types before object literals) can be reordered. Import groups keep their order. Pass `type: 'alphabetical'` to keep the previous order for those rules.
- `testing()` accepts `framework` to select the Testing Library preset (default `react`) and `files` to replace the test file globs.
- `sonarjs/cognitive-complexity` now uses the SonarJS default threshold of 15 instead of 64. Set the rule in your own config to keep a higher threshold.

## 0.1.2

### Patch Changes

- Peer dependency ranges now start at the versions the package is tested with (for example `eslint-plugin-react-you-might-not-need-an-effect` `^1.4.0`, `eslint-plugin-zod` `^5.4.0`, `eslint-plugin-react-doctor` `^0.9.23`), so older plugin versions now report a peer warning.

## 0.1.1

### Patch Changes

- README: release, npm, tests, and license badges, and setup examples for Vite+ (`vite.config.ts` and `vp lint`) and standalone Oxlint (`oxlint.config.ts` and `oxlint`, with `setup({ typeAware: false })` or the `oxlint-tsgolint` package for type-aware rules).
- Documented that Oxlint applies autofixes in a single pass, so `custom/no-param-destructuring` may need a second `--fix` run.
- The publish workflow checks and builds only this package and the internal packages it bundles.

## 0.1.0

### Minor Changes

- Initial release of `@josegalre/code-standards-oxlint` with modular composable Oxlint configurations combining native Rust plugins, verified ESLint JS plugins, and custom rules.
