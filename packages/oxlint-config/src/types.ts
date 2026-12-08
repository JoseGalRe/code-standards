import type { RuleOptions } from './rules.ts';

declare module 'oxlint' {
  interface DummyRuleMap extends RuleOptions {}
}

export type { RuleOptions } from './rules.ts';
