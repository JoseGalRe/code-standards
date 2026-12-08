import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { changelogSection, manifestField, RELEASE_PACKAGE_DIRS, releaseNotes } from './release-lib.ts';

import type { PackageNotes } from './release-lib.ts';

/**
 * Prepares a GitHub release: writes, for every released package, the CHANGELOG.md section of its package.json version
 * to the file named by the first argument. `.github/workflows/publish.yml` runs it:
 * `node scripts/release-notes.ts notes.md`.
 */
const ROOT = fileURLToPath(new URL('..', import.meta.url));

function fail(message: string): never {
  throw new Error(`release-notes: ${message}`);
}

const output = process.argv[2] ?? fail('name the file to write the notes to.');
const packages: PackageNotes[] = [];

for (const packageDir of RELEASE_PACKAGE_DIRS) {
  const packageRoot = path.join(ROOT, packageDir);
  const manifest: unknown = JSON.parse(await readFile(path.join(packageRoot, 'package.json'), 'utf8'));
  const name = manifestField(manifest, 'name') ?? fail(`${packageDir}/package.json has no name.`);
  const version = manifestField(manifest, 'version') ?? fail(`${packageDir}/package.json has no version.`);
  const changelog = await readFile(path.join(packageRoot, 'CHANGELOG.md'), 'utf8');
  const notes = changelogSection(changelog, version) ?? fail(`${packageDir}/CHANGELOG.md has no section for ${version}.`);

  packages.push({ name, notes });
}

await writeFile(output, `${releaseNotes(packages)}\n`);
