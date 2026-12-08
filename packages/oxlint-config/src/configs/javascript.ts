import type { OxlintConfig } from 'oxlint';

const { NODE_ENV = 'production' } = process.env;

const isProduction = NODE_ENV === 'production';

/**
 * Builds the `javascript` layer of the shared Oxlint config.
 *
 * Enables Oxlint's native `eslint`, `oxc`, and `import` Rust plugins with
 * curated best practices matching `@josegalre/code-standards-eslint`.
 * `no-console` is an error in production and a warning otherwise.
 *
 * Rules from `@eslint/js` that are not yet implemented natively in Oxlint
 * (`no-octal-escape`, `no-undef-init`) are omitted and documented inline.
 * `dot-notation` is handled by `typescript/dot-notation` in the `typescript` layer.
 *
 * @returns The Oxlint configuration for JavaScript/core rules.
 */
export function javascript(): OxlintConfig {
  return {
    plugins: ['eslint', 'oxc', 'import'],
    rules: {
      'eslint/accessor-pairs': ['error', {
        enforceForClassMembers: true,
        setWithoutGet: true,
      }],
      'eslint/array-callback-return': ['error'],
      'eslint/block-scoped-var': ['error'],
      'eslint/curly': ['error', 'all'],
      'eslint/default-case-last': ['error'],
      /**
       * `eslint/dot-notation` is not implemented as a standalone JS rule in Oxlint;
       * the type-aware `typescript/dot-notation` rule in the `typescript` layer covers it.
       */
      'eslint/eqeqeq': ['error'],
      'eslint/new-cap': ['error', {
        capIsNew: false,
        newIsCap: true,
        properties: true,
      }],
      'eslint/no-alert': ['error'],
      'eslint/no-caller': ['error'],
      'eslint/no-console': [isProduction ? 'error' : 'warn'],
      /**
       * Disabled because `custom/no-duplicate-imports` provides better support
       * for detecting and merging duplicate imports.
       */
      'eslint/no-duplicate-imports': ['off'],
      'eslint/no-empty': ['error', {
        allowEmptyCatch: true,
      }],
      /**
       * Disabled because `regexp/no-empty-character-class` provides better
       * support for linting regular expressions.
       */
      'eslint/no-empty-character-class': ['off'],
      'eslint/no-eval': ['error'],
      'eslint/no-extend-native': ['error'],
      'eslint/no-extra-bind': ['error'],
      'eslint/no-implied-eval': ['error'],
      /**
       * Disabled because `regexp/no-invalid-regexp` provides better support
       * for linting regular expressions.
       */
      'eslint/no-invalid-regexp': ['off'],
      'eslint/no-iterator': ['error'],
      'eslint/no-lone-blocks': ['error'],
      'eslint/no-multi-str': ['error'],
      'eslint/no-new': ['error'],
      'eslint/no-new-func': ['error'],
      /**
       * `eslint/no-octal-escape` is not yet implemented in Oxlint (ESLint core only).
       */
      'eslint/no-proto': ['error'],
      'eslint/no-self-compare': ['error'],
      'eslint/no-sequences': ['error'],
      'eslint/no-template-curly-in-string': ['error'],
      'eslint/no-throw-literal': ['error'],
      /**
       * `eslint/no-undef-init` is not yet implemented in Oxlint (ESLint core only).
       */
      'eslint/no-unmodified-loop-condition': ['error'],
      'eslint/no-unneeded-ternary': ['error', {
        defaultAssignment: false,
      }],
      'eslint/no-unreachable-loop': ['error'],
      'eslint/no-unused-expressions': ['error', {
        allowShortCircuit: true,
        allowTaggedTemplates: true,
        allowTernary: true,
        enforceForJSX: false,
      }],
      /**
       * Disabled because TypeScript's `noUnusedLocals` and `noUnusedParameters`
       * compiler options enforce the same checks more accurately.
       */
      'eslint/no-unused-vars': ['off'],
      /**
       * Disabled because `regexp/no-useless-backreference` provides better
       * support for linting regular expressions.
       */
      'eslint/no-useless-backreference': ['off'],
      'eslint/no-useless-call': ['error'],
      'eslint/no-useless-computed-key': ['error'],
      'eslint/no-useless-constructor': ['error'],
      'eslint/no-useless-rename': ['error'],
      'eslint/no-useless-return': ['error'],
      'eslint/object-shorthand': ['error', 'always', {
        avoidQuotes: true,
        ignoreConstructors: false,
      }],
      'eslint/one-var': ['error', {
        initialized: 'never',
      }],
      'eslint/prefer-arrow-callback': ['error', {
        allowNamedFunctions: false,
        allowUnboundThis: true,
      }],
      'eslint/prefer-const': ['error', {
        destructuring: 'all',
        ignoreReadBeforeAssign: true,
      }],
      'eslint/prefer-exponentiation-operator': ['error'],
      'eslint/prefer-promise-reject-errors': ['error'],
      'eslint/prefer-regex-literals': ['error', {
        disallowRedundantWrapping: true,
      }],
      'eslint/prefer-rest-params': ['error'],
      'eslint/prefer-spread': ['error'],
      'eslint/prefer-template': ['error'],
      'eslint/require-await': ['error'],
      'eslint/symbol-description': ['error'],
      'eslint/unicode-bom': ['error', 'never'],
      'eslint/use-isnan': ['error', {
        enforceForIndexOf: true,
        enforceForSwitchCase: true,
      }],
      'eslint/valid-typeof': ['error', {
        requireStringLiterals: true,
      }],
      'eslint/yoda': ['error', 'never'],
      /**
       * Native Oxlint `import` rule: prevents circular dependencies cleanly in Rust.
       */
      'import/no-cycle': ['error'],
    },
  };
}
