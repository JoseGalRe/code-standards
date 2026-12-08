import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { manifestField, RELEASE_PACKAGE_DIRS, releaseVersion } from './release-lib.ts';

/**
 * Checks that a release tag (`v<version>`) matches the version of every released package.
 * `.github/workflows/publish.yml` runs it and appends its `key=value` lines to `$GITHUB_OUTPUT`:
 * `node scripts/release-target.ts "$GITHUB_REF_NAME" >> "$GITHUB_OUTPUT"`.
 */
const ROOT = fileURLToPath(new URL('..', import.meta.url));

function fail(message: string): never {
  throw new Error(`release-target: ${message}`);
}

const tag = process.argv[2] ?? fail('name the release tag.');
const version = releaseVersion(tag) ?? fail(`unsupported release tag ${tag}; use v<version>.`);

for (const packageDir of RELEASE_PACKAGE_DIRS) {
  const manifest: unknown = JSON.parse(await readFile(path.join(ROOT, packageDir, 'package.json'), 'utf8'));
  const packageVersion = manifestField(manifest, 'version') ?? fail(`${packageDir}/package.json has no version.`);

  if (packageVersion !== version) {
    fail(`tag ${tag} does not match ${packageDir}/package.json version ${packageVersion}.`);
  }
}

process.stdout.write(`package_dirs=${RELEASE_PACKAGE_DIRS.join(' ')}\nversion=${version}\n`);
