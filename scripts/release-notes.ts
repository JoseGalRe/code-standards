import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { changelogSection } from './release-lib.ts';

/**
 * Prepares a GitHub release: writes the package CHANGELOG.md section of its package.json version to the file named by
 * the first argument. `.github/workflows/publish.yml` runs it:
 * `node scripts/release-notes.ts notes.md [packageDir]`.
 */
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DEFAULT_PACKAGE_DIR = 'packages/eslint-config';

function fail(message: string): never {
  throw new Error(`release-notes: ${message}`);
}

const output = process.argv[2] ?? fail('name the file to write the notes to.');
const packageDir = process.argv[3] ?? DEFAULT_PACKAGE_DIR;
const packageRoot = path.resolve(ROOT, packageDir);
const manifest: unknown = JSON.parse(await readFile(path.join(packageRoot, 'package.json'), 'utf8'));

const version = manifest !== null && typeof manifest === 'object' && 'version' in manifest
  ? String(manifest.version)
  : fail(`${packageDir}/package.json has no version.`);

const notes = changelogSection(await readFile(path.join(packageRoot, 'CHANGELOG.md'), 'utf8'), version)
  ?? fail(`${packageDir}/CHANGELOG.md has no section for ${version}.`);

await writeFile(output, `${notes}\n`);
