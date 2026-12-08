import type { OxlintConfig } from 'oxlint';

export type SetupConfig = {
  /**
   * Fail the lint run on warnings.
   *
   * @default false
   */
  denyWarnings?: boolean;
  /**
   * Enable Oxlint native type-aware linting (`tsgolint`).
   *
   * @default true
   */
  typeAware?: boolean;
  /**
   * Enable Oxlint integrated TypeScript type checking.
   *
   * @default false
   */
  typeCheck?: boolean;
};

/**
 * Builds the `setup` layer of the shared Oxlint config.
 *
 * Declares global ignore patterns, runtime environments, baseline categories,
 * and Oxlint execution options (`typeAware`, `typeCheck`, `denyWarnings`).
 *
 * @param props - Optional execution options for Oxlint.
 *
 * @returns The Oxlint configuration for the setup layer.
 */
export function setup(props: SetupConfig = {}): OxlintConfig {
  const {
    denyWarnings = false,
    typeAware = true,
    typeCheck = false,
  } = props;

  return {
    categories: {
      correctness: 'error',
      suspicious: 'warn',
    },
    env: {
      browser: true,
      es2022: true,
      node: true,
    },
    globals: {
      document: 'readonly',
      navigator: 'readonly',
      window: 'readonly',
    },
    ignorePatterns: [
      '**/.git',
      '**/.vscode',
      '**/build',
      '**/coverage',
      '**/dist',
      '**/node_modules',
      '**/pnpm-lock.*',
      '**/rules.ts',
    ],
    options: {
      denyWarnings,
      typeAware,
      typeCheck,
    },
  };
}
