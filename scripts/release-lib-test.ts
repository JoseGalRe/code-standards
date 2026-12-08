import { describe, expect, it } from 'vite-plus/test';

import { changelogSection, manifestField, releaseNotes, releaseVersion } from './release-lib.ts';

const CHANGELOG = `# @josegalre/code-standards-eslint

## 0.2.0

### Minor Changes

- Something new.

## 0.1.0

### Minor Changes

- First release.
`;

describe('changelogSection', () => {
  it('takes the section of the version, up to the next version', () => {
    expect(changelogSection(CHANGELOG, '0.2.0')).toBe('### Minor Changes\n\n- Something new.');
    expect(changelogSection(CHANGELOG, '0.1.0')).toBe('### Minor Changes\n\n- First release.');
  });

  it('is missing for a version without a section, or an empty one', () => {
    expect(changelogSection(CHANGELOG, '0.3.0')).toBeNull();
    expect(changelogSection(CHANGELOG, '0.2')).toBeNull();
    expect(changelogSection('# x\n\n## 2.0.0\n\n## 1.0.0\n\n- x\n', '2.0.0')).toBeNull();
  });
});

describe('manifestField', () => {
  it('reads string fields only', () => {
    expect(manifestField({ name: '@scope/a', version: '1.0.0' }, 'version')).toBe('1.0.0');
    expect(manifestField({ version: 1 }, 'version')).toBeUndefined();
    expect(manifestField({}, 'name')).toBeUndefined();
    expect(manifestField(null, 'name')).toBeUndefined();
    expect(manifestField('x', 'length')).toBeUndefined();
  });
});

describe('releaseVersion', () => {
  it('reads the version of a v<version> tag', () => {
    expect(releaseVersion('v0.2.1')).toBe('0.2.1');
    expect(releaseVersion('v1.0.0-beta.1')).toBe('1.0.0-beta.1');
  });

  it('returns null for package-prefixed, empty, or other tag formats', () => {
    expect(releaseVersion('eslint-v0.2.0')).toBeNull();
    expect(releaseVersion('oxlint-v0.2.0')).toBeNull();
    expect(releaseVersion('v')).toBeNull();
    expect(releaseVersion('version-1')).toBeNull();
    expect(releaseVersion('release-1.0.0')).toBeNull();
  });
});

describe('releaseNotes', () => {
  it('puts each package section under its package name, in order', () => {
    const notes = releaseNotes([
      { name: '@scope/a', notes: '### Patch Changes\n\n- A.' },
      { name: '@scope/b', notes: '### Minor Changes\n\n- B.' },
    ]);

    expect(notes).toBe('## @scope/a\n\n### Patch Changes\n\n- A.\n\n## @scope/b\n\n### Minor Changes\n\n- B.');
  });
});
