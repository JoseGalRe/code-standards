# @josegalre/code-standards-eslint

## 0.2.2

### Patch Changes

- No changes to the package itself; released with the same version as `@josegalre/code-standards-oxlint`.

## 0.2.1

### Minor Changes

- Both packages now share one version and are released together from a single `v<version>` tag, with one GitHub release for both; the `eslint-v<version>` and `oxlint-v<version>` tags are no longer used. 0.2.1 is the first published version with the changes below: the `eslint-v0.2.0` tag failed its lint check and published nothing.
- `stylistic()` accepts every `configs.customize()` option of `@stylistic/eslint-plugin` except `pluginName`, plus `maxLength` (default `128`) and `files`. The layer's own rules (`brace-style`, the JSX rules, `max-len`, and `padding-line-between-statements`) follow `braceStyle`, `jsx`, `indent`, and `severity`, so options such as `semi: false`, `braceStyle: 'allman'`, `jsx: false`, or `severity: 'warn'` now apply to the whole layer. Without options the rules are unchanged except `style/multiline-ternary`, which is no longer turned off and follows `configs.customize()` (`always-multiline`).
- `setup({ env: { browser, node } })` selects the browser and Node.js globals; both default to `true`.
- `antfu()`, `custom()`, `javascript()`, `jsdoc()`, `node()`, `others()`, `perfectionist()`, `promise()`, `react()`, `regexp()`, `security()`, `sonar()`, `stylistic()`, `testing()`, and `unicorn()` accept `files` to replace their default globs, for example to lint `.js` and `.jsx` files.
- `perfectionist()` accepts `type` (`'alphabetical' | 'line-length' | 'natural'`) and `order` (`'asc' | 'desc'`), applied to every perfectionist rule. The default is now `natural` for all of them: the recommended preset rules and `sort-imports` previously sorted alphabetically, so names with numbers (`x2` before `x10`) and intersection types (named types before object literals) can be reordered. Import groups keep their order. Pass `type: 'alphabetical'` to keep the previous order for those rules.
- `testing({ framework })` selects the Testing Library preset (`angular`, `dom`, `marko`, `react`, `svelte`, or `vue`); the default stays `react`.
- `jsonc({ indent })` sets the `jsonc/indent` indentation (default `2`).
- `sonarjs/cognitive-complexity` now uses the SonarJS default threshold of 15 instead of 64. Set the rule in your own config to keep a higher threshold.

## 0.1.7

### Patch Changes

- Peer dependency ranges now start at the versions the package is tested with. `@stylistic/eslint-plugin` moves from `^5.10.0` to `^6.0.1` and `eslint-plugin-unicorn` from `^78.0.0` to `^80.0.0`: the previous ranges excluded the tested majors and reported peer conflicts with them. The other minimums rise to the tested versions (for example `eslint` `^10.16.0`, `@typescript-eslint/*` `^8.74.0`, `eslint-plugin-react-you-might-not-need-an-effect` `^1.4.0`), so older plugin versions now report a peer warning.

## 0.1.6

### Patch Changes

- Moved the custom rules to the private `@josegalre/code-standards-rules` workspace package and the rule groups, React and SonarJS presets, and helpers to `@josegalre/code-standards-utils`; both are bundled into `dist`, so consumers install nothing new. The resolved ESLint config is unchanged.
- The type-only `./types` export no longer declares a missing `./dist/types.js` runtime entry; import it with `import type`.
- Restored the documentation of every `ReactConfigInclude` flag, including its default.
- Releases now use `eslint-v<version>` tags (plain `v<version>` tags no longer publish), and the publish workflow checks and builds only this package and the internal packages it bundles.
- README: release, npm, tests, and license badges, and install and run examples with pnpm and Vite+.

## 0.1.5

### Patch Changes

- Added automated GitHub Release publishing from package `CHANGELOG.md` in `.github/workflows/publish.yml` via `scripts/release-notes.ts`.
- Added `.gitattributes` to enforce LF line endings and updated VS Code file nesting patterns.

## 0.1.4

### Patch Changes

- Updated workspace and ESLint plugin dependencies (`eslint` 10.16.0, `vite-plus` 1.9.0, `@typescript-eslint/*` 8.74.0, `@eslint-react/eslint-plugin` 5.30.8, `eslint-plugin-jsdoc` 65.7.3, `eslint-plugin-n` 18.6.0, `eslint-plugin-react-you-might-not-need-an-effect` 1.4.0, `eslint-plugin-sonarjs` 4.2.3, `eslint-plugin-testing-library` 7.16.3, `eslint-plugin-yml` 3.10.1, `eslint-plugin-zod` 5.4.0, `globals` 17.15.0, `@vitest/coverage-v8` 5.1.2).
- Regenerated ESLint rule type definitions (`src/rules.ts`).

## 0.1.3

### Minor Changes

- Added rule groups utility and types (`src/utils/rule-groups`) to support optional rule groups in ESLint configs.
- Enhanced React and Sonar ESLint configurations with detailed optional rule groups and improved handling for library-specific and backend rules.

### Patch Changes

- Updated devDependencies and workspace catalog (`eslint`, `vite-plus`, `@stylistic/eslint-plugin`, `@typescript-eslint/*`, `eslint-plugin-unicorn`, and others) and regenerated ESLint rule types.
- Disabled type alias checks in the Unicorn ESLint configuration for style consistency.
- Removed the `allowModules` option from `n/no-missing-import` in the Node.js ESLint config.
- Fixed test assertions for `json-schema-to-type` reference errors.

## 0.1.2

### Patch Changes

- Removed the publish wait timeout from the npm publish workflow step.

## 0.1.1

### Patch Changes

- Added explicit return type annotation to `eslintConfig`.
- Added initial `README.md` with project overview and setup instructions.

## 0.1.0

### Minor Changes

- Initial release of `@josegalre/code-standards-eslint` with modular ESLint flat configurations, custom rules, and generated rule types.
