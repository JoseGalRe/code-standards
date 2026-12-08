import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vite-plus/test';

import * as config from '../index.ts';

const PACKAGE_ROOT = fileURLToPath(new URL('../..', import.meta.url));

describe('oxlintConfig end-to-end', () => {
  it('loads every Lego layer cleanly in Oxlint without config errors or plugin crashes', () => {
    const tmpDir = mkdtempSync(path.join(os.tmpdir(), 'oxlint-config-e2e-'));

    try {
      const fullConfig = config.oxlintConfig(
        config.setup({ typeAware: false }),
        config.antfu(),
        config.javascript(),
        config.typescript(),
        config.promise(),
        config.node(),
        config.unicorn(),
        config.jsdoc(),
        config.sonar(),
        config.regexp(),
        config.security(),
        config.others(),
        config.perfectionist(),
        config.react(),
        config.stylistic(),
        config.testing(),
        config.custom(),
        config.overrides(),
      );

      const configPath = path.join(tmpDir, '.oxlintrc.json');
      const sampleTs = path.join(tmpDir, 'sample.ts');
      const sampleTsx = path.join(tmpDir, 'sample.tsx');
      const sampleTest = path.join(tmpDir, 'sample-test.tsx');

      writeFileSync(configPath, JSON.stringify(fullConfig, null, 2));
      writeFileSync(sampleTs, 'export function add(a: number, b: number): number {\n  return a + b;\n}\n');

      writeFileSync(
        sampleTsx,
        'export function Label() {\n  return <button type="button">ok</button>;\n}\n',
      );

      writeFileSync(
        sampleTest,
        'import { describe, expect, it } from \'vite-plus/test\';\n\ndescribe(\'label\', () => {\n  it(\'works\', () => {\n    expect(true).toBe(true);\n  });\n});\n',
      );

      /**
       * `--format json` pins the reporter: Oxlint switches to its compact `agent` format when it detects an AI
       * agent environment, so the human-readable summary is not stable across environments.
       */
      const result = spawnSync(
        'pnpm',
        ['exec', 'vp', 'lint', '--format', 'json', '-c', configPath, sampleTs, sampleTsx, sampleTest],
        { cwd: PACKAGE_ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
      );

      const crashPattern = new RegExp(
        [
          'Failed to parse',
          'Failed to load',
          'TypeError:',
          'ReferenceError:',
          'Error: You have used a rule',
          'Unknown rule',
          'panic',
        ].join('|'),
        'i',
      );

      expect(`${result.stdout}\n${result.stderr}`).not.toMatch(crashPattern);
      expect(result.status).toBe(0);

      const report: unknown = JSON.parse(result.stdout);

      expect(report).toMatchObject({ diagnostics: [], number_of_files: 3 });
    } finally {
      rmSync(tmpDir, { force: true, recursive: true });
    }
  });
});
