import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { resolveReleaseTarget } from './release-lib.ts';

/**
 * Resolves the workspace package a release tag publishes and checks that the tag matches its package.json version.
 * `.github/workflows/publish.yml` runs it and appends its `key=value` lines to `$GITHUB_OUTPUT`:
 * `node scripts/release-target.ts "$GITHUB_REF_NAME" >> "$GITHUB_OUTPUT"`.
 */
const ROOT = fileURLToPath(new URL('..', import.meta.url));

function fail(message: string): never {
  throw new Error(`release-target: ${message}`);
}

const tag = process.argv[2] ?? fail('name the release tag.');
const target = resolveReleaseTarget(tag) ?? fail(`unsupported release tag ${tag}.`);
const manifest: unknown = JSON.parse(await readFile(path.join(ROOT, target.packageDir, 'package.json'), 'utf8'));

const name = manifest !== null && typeof manifest === 'object' && 'name' in manifest && typeof manifest.name === 'string'
  ? manifest.name
  : fail(`${target.packageDir}/package.json has no name.`);

const version = manifest !== null && typeof manifest === 'object' && 'version' in manifest
  && typeof manifest.version === 'string'
  ? manifest.version
  : fail(`${target.packageDir}/package.json has no version.`);

if (version !== target.version) {
  fail(`tag ${tag} does not match ${name}@${version}.`);
}

process.stdout.write(`package_dir=${target.packageDir}\npackage_name=${name}\npackage_version=${version}\n`);
