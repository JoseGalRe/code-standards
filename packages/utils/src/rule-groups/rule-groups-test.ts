import { describe, expect, it } from 'vite-plus/test';

import { resolveRuleGroups } from './rule-groups.ts';

import type { RuleGroup } from './rule-groups-types.ts';

describe('resolveRuleGroups', () => {
  const groups = {
    alpha: {
      defaultEnabled: false,
      prefixes: ['demo/alpha-'],
      whenDisabled: {
        'demo/extra-alpha': ['off'],
      },
      whenEnabled: {
        'demo/alpha-strict': ['error'],
      },
    },
    beta: {
      defaultEnabled: true,
      whenDisabled: {
        'demo/beta-rule': ['off'],
      },
    },
  } as const satisfies Record<string, RuleGroup>;

  const presetRules = {
    'demo/alpha-one': ['warn'],
    'demo/alpha-two': ['error'],
    'demo/other': ['error'],
  };

  it('disables default-off groups and expands their prefixes', () => {
    expect(resolveRuleGroups(groups, {}, presetRules)).toEqual({
      'demo/alpha-one': ['off'],
      'demo/alpha-two': ['off'],
      'demo/extra-alpha': ['off'],
    });
  });

  it('enables opted-in groups and disables opted-out default-on groups', () => {
    expect(resolveRuleGroups(groups, { alpha: true, beta: false }, presetRules)).toEqual({
      'demo/alpha-strict': ['error'],
      'demo/beta-rule': ['off'],
    });
  });
});
