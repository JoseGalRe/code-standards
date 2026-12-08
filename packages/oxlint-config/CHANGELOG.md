# @josegalre/code-standards-oxlint

## 0.1.1

### Patch Changes

- README: release, npm, tests, and license badges, and setup examples for Vite+ (`vite.config.ts` and `vp lint`) and standalone Oxlint (`oxlint.config.ts` and `oxlint`, with `setup({ typeAware: false })` or the `oxlint-tsgolint` package for type-aware rules).
- Documented that Oxlint applies autofixes in a single pass, so `custom/no-param-destructuring` may need a second `--fix` run.
- The publish workflow checks and builds only this package and the internal packages it bundles.

## 0.1.0

### Minor Changes

- Initial release of `@josegalre/code-standards-oxlint` with modular composable Oxlint configurations combining native Rust plugins, verified ESLint JS plugins, and custom rules.
