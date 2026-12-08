import { defineConfig } from 'vite-plus';
import { describe, expect, it } from 'vite-plus/test';

import { oxlintConfig } from './core.ts';

describe('oxlintConfig', () => {
  it('merges plugins, jsPlugins, ignorePatterns, rules, settings, and overrides in order', () => {
    const merged = oxlintConfig(
      {
        env: { node: true },
        ignorePatterns: ['**/dist'],
        jsPlugins: [{ name: 'regexp', specifier: 'eslint-plugin-regexp' }],
        plugins: ['eslint', 'typescript'],
        rules: {
          'eslint/eqeqeq': ['error'],
          'eslint/no-console': ['error'],
        },
        settings: {
          react: { version: '18' },
        },
      },
      [
        {
          env: { browser: true },
          ignorePatterns: ['**/dist', '**/coverage'],
          jsPlugins: [
            { name: 'regexp', specifier: 'eslint-plugin-regexp' },
            { name: 'zod', specifier: 'eslint-plugin-zod' },
          ],
          overrides: [{ files: ['**/*.test.ts'], rules: { 'eslint/no-console': ['off'] } }],
          plugins: ['typescript', 'unicorn'],
          rules: {
            'eslint/no-console': ['warn'],
          },
          settings: {
            react: { pragma: 'React' },
          },
        },
      ],
    );

    expect(merged.plugins).toEqual(['eslint', 'typescript', 'unicorn']);

    expect(merged.jsPlugins).toEqual([
      { name: 'regexp', specifier: 'eslint-plugin-regexp' },
      { name: 'zod', specifier: 'eslint-plugin-zod' },
    ]);

    expect(merged.ignorePatterns).toEqual(['**/dist', '**/coverage']);
    expect(merged.env).toEqual({ browser: true, node: true });

    expect(merged.rules).toEqual({
      'eslint/eqeqeq': ['error'],
      'eslint/no-console': ['warn'],
    });

    expect(merged.settings).toEqual({
      react: { pragma: 'React', version: '18' },
    });

    expect(merged.overrides).toEqual([
      { files: ['**/*.test.ts'], rules: { 'eslint/no-console': ['off'] } },
    ]);
  });

  it('produces a config directly assignable to vite-plus defineConfig with typed JS-plugin rules', () => {
    const viteConfig = defineConfig({
      lint: oxlintConfig({
        rules: {
          'custom/no-duplicate-imports': ['error', { preferInline: false }],
          'eslint/eqeqeq': ['error'],
          'sonarjs/cognitive-complexity': ['error', 64],
          // @ts-expect-error Invalid option should be rejected by generated RuleOptions
          'zod/prefer-enum-over-literal-union': ['error', { invalidOption: true }],
        },
      }),
    });

    expect(viteConfig.lint?.rules).toMatchObject({
      'custom/no-duplicate-imports': ['error', { preferInline: false }],
      'eslint/eqeqeq': ['error'],
      'sonarjs/cognitive-complexity': ['error', 64],
    });
  });
});
