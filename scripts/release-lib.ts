export type ReleaseTarget = {
  readonly packageDir: string;
  readonly version: string;
};

/**
 * The CHANGELOG.md section of a version: everything under its `## <version>` heading up to the next `## ` heading,
 * trimmed.
 *
 * @param changelog The whole CHANGELOG.md.
 * @param version The version, as in package.json (`0.1.4`).
 *
 * @returns The section, or `null` when there is none or it is empty.
 */
export function changelogSection(changelog: string, version: string): null | string {
  const lines = changelog.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trim() === `## ${version}`);

  if (start === -1) {
    return null;
  }

  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith('## '));
  const section = (end === -1 ? rest : rest.slice(0, end)).join('\n').trim();

  return section.length > 0 ? section : null;
}

/**
 * Maps a Git release tag to the workspace package directory and expected semver version.
 *
 * Supported tag formats:
 * - `oxlint-v<version>` -> `packages/oxlint-config`
 * - `eslint-v<version>` -> `packages/eslint-config`
 * - `v<version>` -> `packages/eslint-config` (backwards-compatible default)
 *
 * @param tag Git tag name (`GITHUB_REF_NAME`).
 *
 * @returns The target package directory and version, or `null` when the tag format is unsupported.
 */
export function resolveReleaseTarget(tag: string): null | ReleaseTarget {
  if (tag.startsWith('oxlint-v') && tag.length > 'oxlint-v'.length) {
    return {
      packageDir: 'packages/oxlint-config',
      version: tag.slice('oxlint-v'.length),
    };
  }

  if (tag.startsWith('eslint-v') && tag.length > 'eslint-v'.length) {
    return {
      packageDir: 'packages/eslint-config',
      version: tag.slice('eslint-v'.length),
    };
  }

  if (tag.startsWith('v') && tag.length > 1) {
    return {
      packageDir: 'packages/eslint-config',
      version: tag.slice(1),
    };
  }

  return null;
}
