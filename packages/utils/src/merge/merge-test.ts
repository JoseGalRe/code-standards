import { describe, expect, it } from 'vite-plus/test';

import { mergeNestedRecords, mergeRecords, mergeUnique } from './merge.ts';

describe('mergeRecords', () => {
  it('returns undefined when both inputs are undefined', () => {
    expect(mergeRecords(undefined, undefined)).toBeUndefined();
  });

  it('clones the present input when only one side is provided', () => {
    const base = { a: 1 };
    const next = { b: 2 };

    expect(mergeRecords(base, undefined)).toEqual({ a: 1 });
    expect(mergeRecords(base, undefined)).not.toBe(base);
    expect(mergeRecords(undefined, next)).toEqual({ b: 2 });
    expect(mergeRecords(undefined, next)).not.toBe(next);
  });

  it('merges both records with next taking precedence over base', () => {
    expect(mergeRecords({ a: 1, b: 2 }, { b: 3, c: 4 })).toEqual({
      a: 1,
      b: 3,
      c: 4,
    });
  });
});

describe('mergeNestedRecords', () => {
  it('returns undefined when both inputs are undefined', () => {
    expect(mergeNestedRecords(undefined, undefined)).toBeUndefined();
  });

  it('merges nested plain-object values and replaces non-plain values', () => {
    const base: Record<string, unknown> = {
      list: [1, 2],
      react: { version: '18' },
      scalar: 'old',
    };
    const next: Record<string, unknown> = {
      list: [3],
      react: { pragma: 'React' },
      scalar: 'new',
    };

    expect(mergeNestedRecords(base, next)).toEqual({
      list: [3],
      react: { pragma: 'React', version: '18' },
      scalar: 'new',
    });
  });
});

describe('mergeUnique', () => {
  it('returns undefined when both inputs are undefined', () => {
    expect(mergeUnique(undefined, undefined)).toBeUndefined();
  });

  it('deduplicates primitive values while preserving order', () => {
    expect(mergeUnique(['a', 'b'], ['b', 'c'])).toEqual(['a', 'b', 'c']);
    expect(mergeUnique(['a'], undefined)).toEqual(['a']);
    expect(mergeUnique(undefined, ['b'])).toEqual(['b']);
  });

  it('deduplicates structured values using a key selector', () => {
    const first = { name: 'regexp', specifier: 'eslint-plugin-regexp' };
    const duplicate = { name: 'regexp', specifier: 'eslint-plugin-regexp' };
    const second = { name: 'zod', specifier: 'eslint-plugin-zod' };

    expect(
      mergeUnique([first], [duplicate, second], (item) => `${item.name}:${item.specifier}`),
    ).toEqual([first, second]);
  });
});
