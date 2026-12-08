/**
 * Workspace packages that every release publishes, together and with the same version, in publish order.
 */
export const RELEASE_PACKAGE_DIRS = ['packages/eslint-config', 'packages/oxlint-config'] as const;

export type PackageNotes = {
  readonly name: string;
  readonly notes: string;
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
 * A string field of a parsed package.json.
 *
 * @param manifest The parsed package.json.
 * @param field The field name, such as `name` or `version`.
 *
 * @returns The field, or `undefined` when the manifest is not an object or the field is not a string.
 */
export function manifestField(manifest: unknown, field: string): string | undefined {
  if (manifest === null || typeof manifest !== 'object') {
    return undefined;
  }

  const value: unknown = Object.getOwnPropertyDescriptor(manifest, field)?.value;

  return typeof value === 'string' ? value : undefined;
}

/**
 * The GitHub release notes of a release: each package's CHANGELOG.md section under a `## <package name>` heading.
 *
 * @param packages The name and CHANGELOG.md section of every released package, in order.
 *
 * @returns The release notes in Markdown.
 */
export function releaseNotes(packages: readonly PackageNotes[]): string {
  return packages.map(({ name, notes }) => `## ${name}\n\n${notes}`).join('\n\n');
}

/**
 * The version a release tag publishes: `v<version>` -> `<version>`.
 *
 * @param tag Git tag name (`GITHUB_REF_NAME`).
 *
 * @returns The version, or `null` when the tag is not `v` followed by a version.
 */
export function releaseVersion(tag: string): null | string {
  return /^v\d/.test(tag) ? tag.slice(1) : null;
}
