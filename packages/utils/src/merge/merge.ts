function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Shallowly merges two optional record objects.
 *
 * Returns `undefined` when both inputs are `undefined`; otherwise returns a new
 * object where keys from `next` override keys from `base`.
 *
 * @param base - Base object, if any.
 * @param next - Override object, if any.
 *
 * @returns The merged object, or `undefined` when both inputs are absent.
 */
export function mergeRecords<T extends object>(
  base: T | undefined,
  next: T | undefined,
): T | undefined {
  if (!base && !next) {
    return undefined;
  }

  return {
    ...base,
    ...next,
  } as T;
}

/**
 * Merges two optional record objects, shallow-merging any nested plain-object values
 * that appear in both `base` and `next` (e.g. plugin `settings` maps).
 *
 * @param base - Base object, if any.
 * @param next - Override object, if any.
 *
 * @returns The merged object, or `undefined` when both inputs are absent.
 */
export function mergeNestedRecords<T extends object>(
  base: T | undefined,
  next: T | undefined,
): T | undefined {
  if (!base && !next) {
    return undefined;
  }

  const merged: Record<string, unknown> = { ...base };
  const entries = Object.entries(next ?? {});

  for (const [key, value] of entries) {
    const previous = merged[key];

    merged[key] = isPlainObject(previous) && isPlainObject(value)
      ? { ...previous, ...value }
      : value;
  }

  return merged as T;
}

/**
 * Concatenates two optional arrays while preserving insertion order and removing duplicates.
 *
 * @param base - Base array, if any.
 * @param next - Additional items to append, if any.
 * @param getKey - Optional key selector used to identify duplicate items.
 *
 * @returns A deduplicated array, or `undefined` when both inputs are absent.
 */
export function mergeUnique<T>(
  base: readonly T[] | undefined,
  next: readonly T[] | undefined,
  getKey?: (item: T) => unknown,
): T[] | undefined {
  if (!base && !next) {
    return undefined;
  }

  const combined = [...(base ?? []), ...(next ?? [])];

  if (!getKey) {
    return [...new Set(combined)];
  }

  const seen = new Set<unknown>();
  const result: T[] = [];

  for (const item of combined) {
    const key = getKey(item);

    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    result.push(item);
  }

  return result;
}
