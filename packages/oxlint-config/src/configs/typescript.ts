import type { OxlintConfig } from 'oxlint';

/**
 * Builds the `typescript` layer of the shared Oxlint config.
 *
 * Enables Oxlint's native `typescript` Rust plugin with curated type-only import,
 * naming, and shadowing rules.
 *
 * In Oxlint, extension rules like `no-dupe-class-members`, `no-redeclare`,
 * `no-shadow`, `no-unused-expressions`, `no-unused-vars`, and `no-use-before-define`
 * are TypeScript-aware directly under the `eslint/` namespace rather than `typescript/`.
 *
 * @returns The Oxlint configuration for TypeScript rules.
 */
export function typescript(): OxlintConfig {
  return {
    plugins: ['typescript'],
    rules: {
      /**
       * In Oxlint, `eslint/no-dupe-class-members`, `eslint/no-redeclare`, `eslint/no-shadow`,
       * and `eslint/no-use-before-define` handle TypeScript syntax natively.
       */
      'eslint/no-dupe-class-members': ['error'],
      'eslint/no-redeclare': ['error', {
        builtinGlobals: false,
      }],
      'eslint/no-shadow': ['error'],
      'eslint/no-use-before-define': ['error', {
        classes: false,
        functions: false,
        typedefs: false,
        variables: true,
      }],
      'typescript/adjacent-overload-signatures': ['error'],
      'typescript/ban-ts-comment': ['error', {
        'ts-expect-error': 'allow-with-description',
      }],
      'typescript/consistent-type-imports': ['error', {
        fixStyle: 'separate-type-imports',
        prefer: 'type-imports',
      }],
      'typescript/method-signature-style': ['error', 'property'],
      'typescript/no-empty-object-type': ['error', {
        allowInterfaces: 'always',
      }],
      'typescript/no-import-type-side-effects': ['error'],
      'typescript/no-namespace': ['error', {
        allowDeclarations: true,
      }],
      'typescript/no-non-null-asserted-nullish-coalescing': ['error'],
    },
  };
}
