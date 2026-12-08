import * as config from './packages/eslint-config/src/configs/index.ts';
import { eslintConfig } from './packages/eslint-config/src/index.ts';

export default eslintConfig(
  config.setup(),
  config.antfu(),
  config.javascript(),
  config.typescript(),
  config.promise(),
  config.node(),
  config.sonar(),
  config.regexp(),
  config.security(),
  config.unicorn(),
  config.others(),
  config.jsonc(),
  config.jsdoc(),
  config.yml(),
  config.stylistic(),
  config.perfectionist(),
  config.react(),
  config.testing(),
  config.custom(),
  config.overrides(),
  {
    // The published layer keeps SonarJS's default threshold (15); this repository's own code allows more.
    rules: {
      'sonarjs/cognitive-complexity': ['error', 64],
    },
  },
  {
    files: ['**/*-test.{ts,tsx}', '**/setup.ts'],
    rules: {
      'security/detect-non-literal-fs-filename': ['off'],
      'security/detect-non-literal-regexp': ['off'],
    },
  },
);
