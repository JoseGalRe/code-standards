import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vite-plus/test';

/**
 * Guards the dependency catalogs of `pnpm-workspace.yaml`: every external development dependency is pinned once in the
 * default catalog, and every peer dependency of a published package comes from the `peers` catalog with its minimum
 * equal to the tested version, so peer ranges cannot drift from what the tests run against.
 */
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PUBLISHED_PACKAGES = ['packages/eslint-config', 'packages/oxlint-config'];
const WORKSPACE_PACKAGES = ['.', ...PUBLISHED_PACKAGES, 'packages/rules', 'packages/utils'];

type StringMap = Readonly<Record<string, string>>;

function isStringMap(value: unknown): value is StringMap {
  return value !== null && typeof value === 'object' && Object.values(value).every((entry) => typeof entry === 'string');
}

function stringMap(value: unknown, key: string): StringMap {
  const entry: unknown = value !== null && typeof value === 'object' ? Reflect.get(value, key) : undefined;

  if (entry === undefined) {
    return {};
  }

  if (!isStringMap(entry)) {
    throw new TypeError(`${key} is not a map of strings.`);
  }

  return entry;
}

function readManifest(directory: string): unknown {
  return JSON.parse(readFileSync(path.join(ROOT, directory, 'package.json'), 'utf8'));
}

const catalogs: unknown = JSON.parse(
  execFileSync('pnpm', ['config', 'get', 'catalogs', '--json'], { cwd: ROOT, encoding: 'utf8' }),
);

const defaultCatalog = stringMap(catalogs, 'default');
const peersCatalog = stringMap(catalogs, 'peers');

describe('dependency catalogs', () => {
  it('pins every external development dependency through the default catalog', () => {
    const outsideCatalog = WORKSPACE_PACKAGES.flatMap((directory) => {
      const devDependencies = Object.entries(stringMap(readManifest(directory), 'devDependencies'));

      return devDependencies
        .filter(([, specifier]) => !/^(?:catalog:|workspace:\*)$/.test(specifier))
        .map(([name, specifier]) => `${directory}: ${name}@${specifier}`);
    });

    expect(outsideCatalog).toEqual([]);
  });

  it('takes every peer dependency from the peers catalog and tests it as a development dependency', () => {
    const violations = PUBLISHED_PACKAGES.flatMap((directory) => {
      const manifest = readManifest(directory);
      const devDependencies = stringMap(manifest, 'devDependencies');
      const peerDependencies = Object.entries(stringMap(manifest, 'peerDependencies'));

      return peerDependencies.flatMap(([name, specifier]) => [
        ...(specifier === 'catalog:peers' ? [] : [`${directory}: peer ${name}@${specifier}`]),
        ...(devDependencies[name] === 'catalog:' ? [] : [`${directory}: ${name} has no tested catalog version`]),
      ]);
    });

    expect(violations).toEqual([]);
  });

  it('keeps each peer range minimum equal to the tested version', () => {
    const drifted = Object.entries(peersCatalog)
      .filter(([name, range]) => range !== `^${defaultCatalog[name]}`)
      .map(([name, range]) => `${name}: peer ${range}, tested ${defaultCatalog[name]}`);

    expect(drifted).toEqual([]);
  });

  it('has no unused catalog entries', () => {
    const used = new Set(
      WORKSPACE_PACKAGES.flatMap((directory) => {
        const manifest = readManifest(directory);

        return [
          ...Object.keys(stringMap(manifest, 'devDependencies')),
          ...Object.keys(stringMap(manifest, 'peerDependencies')),
        ];
      }),
    );

    expect([...Object.keys(defaultCatalog), ...Object.keys(peersCatalog)].filter((name) => !used.has(name))).toEqual([]);
  });
});
