import type { OxlintConfig } from 'oxlint';

export type SetupConfig = {
  /**
   * Fail the lint run on warnings.
   *
   * @default false
   */
  denyWarnings?: boolean;
  /**
   * Runtime environments whose globals are declared.
   *
   * @default { browser: true, node: true }
   */
  env?: {
    browser?: boolean;
    node?: boolean;
  };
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
 * Declares global ignore patterns, the runtime environments selected by `env`, baseline categories,
 * and Oxlint execution options (`typeAware`, `typeCheck`, `denyWarnings`).
 *
 * @param props - Optional execution options for Oxlint.
 *
 * @returns The Oxlint configuration for the setup layer.
 */
export function setup(props: SetupConfig = {}): OxlintConfig {
  const { browser = true, node = true } = props.env ?? {};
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
      browser,
      es2022: true,
      node,
    },
    globals: browser
      ? {
          document: 'readonly',
          navigator: 'readonly',
          window: 'readonly',
        }
      : {},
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
