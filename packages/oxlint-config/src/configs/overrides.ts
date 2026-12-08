import type { OxlintConfig } from 'oxlint';

/**
 * Builds the `overrides` layer of the shared Oxlint config.
 *
 * Returns path-scoped overrides for plugins, scripts, and Vite config files.
 *
 * Note: `package.json` `jsonc/*` rules from `@josegalre/code-standards-eslint`
 * are omitted here because Oxlint only parses JavaScript/TypeScript/JSX/TSX
 * and does not support custom JSON/YAML parsers (`jsonc-eslint-parser`, `yaml-eslint-parser`).
 *
 * @returns The Oxlint configuration for override rules.
 */
export function overrides(): OxlintConfig {
  return {
    overrides: [
      {
        files: ['**/{plugins,scripts}/**', '**/vite.ts', '**/vite.config.ts', '**/vitest.config.ts'],
        rules: {
          'eslint/no-console': ['error', {
            allow: ['warn', 'error', 'info'],
          }],
          /**
           * Disabled because plugins and scripts legitimately use dynamic filesystem paths.
           */
          'security/detect-non-literal-fs-filename': ['off'],
          /**
           * Disabled because plugins and scripts legitimately construct dynamic regular expressions.
           */
          'security/detect-non-literal-regexp': ['off'],
          'sonarjs/no-os-command-from-path': ['off'],
          'sonarjs/os-command': ['off'],
        },
      },
    ],
  };
}
