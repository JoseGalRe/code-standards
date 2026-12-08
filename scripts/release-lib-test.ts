import { describe, expect, it } from 'vite-plus/test';

import { changelogSection, resolveReleaseTarget } from './release-lib.ts';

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

describe('resolveReleaseTarget', () => {
  it('maps package-prefixed and legacy tags to their package directories', () => {
    expect(resolveReleaseTarget('oxlint-v0.1.0')).toEqual({
      packageDir: 'packages/oxlint-config',
      version: '0.1.0',
    });

    expect(resolveReleaseTarget('eslint-v0.2.0')).toEqual({
      packageDir: 'packages/eslint-config',
      version: '0.2.0',
    });

    expect(resolveReleaseTarget('v0.1.5')).toEqual({
      packageDir: 'packages/eslint-config',
      version: '0.1.5',
    });
  });

  it('returns null for unsupported or empty tag formats', () => {
    expect(resolveReleaseTarget('v')).toBeNull();
    expect(resolveReleaseTarget('oxlint-v')).toBeNull();
    expect(resolveReleaseTarget('release-1.0.0')).toBeNull();
  });
});
