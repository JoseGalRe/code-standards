import { describe, expect, it } from 'vite-plus/test';

import { stylisticCustomizeOptions, stylisticDefaults, stylisticRuleOverrides } from './stylistic.ts';

import type { StylisticConfig } from './stylistic-types.ts';

describe('stylisticCustomizeOptions', () => {
  it('applies the repository defaults and registers the plugin as style', () => {
    expect(stylisticCustomizeOptions()).toEqual({ ...stylisticDefaults, pluginName: 'style' });
  });

  it('lets every option override a default but keeps the plugin name and drops maxLength', () => {
    const options = stylisticCustomizeOptions({ braceStyle: 'allman', maxLength: 100, semi: false });

    expect(options).toMatchObject({ braceStyle: 'allman', pluginName: 'style', semi: false });
    expect(options).not.toHaveProperty('maxLength');
  });

  it('ignores a plugin name passed around the type', () => {
    const untyped = { pluginName: '@stylistic', semi: true };
    const config: StylisticConfig = untyped;

    expect(stylisticCustomizeOptions(config).pluginName).toBe('style');
  });
});

describe('stylisticRuleOverrides', () => {
  it('derives the brace style, severity, and line length from the options', () => {
    const rules = stylisticRuleOverrides({ braceStyle: 'stroustrup', maxLength: 100, severity: 'warn' });

    expect(rules['style/brace-style']).toEqual(['warn', 'stroustrup']);
    expect(rules['style/max-len']).toEqual(['warn', expect.objectContaining({ code: 100, tabWidth: 2 })]);
    expect(rules['style/padding-line-between-statements']).toEqual(expect.arrayContaining(['warn']));
  });

  it('defaults to 1TBS braces and a 128-column limit with errors', () => {
    const rules = stylisticRuleOverrides();

    expect(rules['style/brace-style']).toEqual(['error', '1tbs']);
    expect(rules['style/max-len']).toEqual(['error', expect.objectContaining({ code: 128 })]);
  });

  it('uses the indentation width as the tab width for line length', () => {
    const fourSpaces = stylisticRuleOverrides({ indent: 4 })['style/max-len'];
    const tabs = stylisticRuleOverrides({ indent: 'tab' })['style/max-len'];

    expect(fourSpaces).toEqual(['error', expect.objectContaining({ tabWidth: 4 })]);
    expect(tabs).toEqual(['error', expect.objectContaining({ tabWidth: 4 })]);
  });

  it('adds the JSX rules only when JSX is enabled', () => {
    expect(stylisticRuleOverrides()).toHaveProperty(['style/jsx-newline']);
    expect(stylisticRuleOverrides({ jsx: false })).not.toHaveProperty(['style/jsx-newline']);
    expect(stylisticRuleOverrides({ jsx: false })).not.toHaveProperty(['style/jsx-closing-bracket-location']);
  });
});
