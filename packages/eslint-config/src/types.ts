import type { RuleOptions } from './rules.ts';
import type { Linter } from 'eslint';
import type { defineConfig } from 'eslint/config';

declare module 'eslint' {
  namespace Linter {
    type RulesConfig = Record<string, Linter.RuleEntry> & RuleOptions;
  }
}

export type EslintConfig = Exclude<Parameters<typeof defineConfig>[number], unknown[]> & {
  rules?: Linter.Config['rules'];
};

/**
 * Options of the layers that scope their rules to a set of files.
 */
export type FilesConfig = {
  /**
   * Globs the layer applies to, replacing its default (usually every `.ts` and `.tsx` file).
   */
  files?: string[];
};

export type { RuleOptions } from './rules.ts';
