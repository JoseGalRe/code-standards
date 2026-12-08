import type { RuleGroup, SharedRulesMap } from '../rule-groups/rule-groups-types.ts';
import type { SonarConfigInclude } from './sonar-types.ts';

/**
 * Optional rule groups keyed by {@link SonarConfigInclude} flag.
 *
 * Grouping follows the `requiredDependency` and `scope` metadata that SonarJS ships with each rule.
 *
 * @see {@link https://sonarsource.github.io/rspec/#/rspec?lang=javascript} for the full rule catalog.
 */
export const sonarRuleGroups = {
  angular: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/no-angular-bypass-sanitization': ['off'],
    },
  },
  aws: {
    defaultEnabled: false,
    prefixes: ['sonarjs/aws-'],
  },
  chai: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/chai-determinate-assertion': ['off'],
    },
  },
  cypress: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/prefer-cypress-should': ['off'],
    },
  },
  jquery: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/prefer-native-jquery-alternative': ['off'],
    },
  },
  lodash: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/memoize-cache-key': ['off'],
      'sonarjs/no-debounce-throttle-in-render': ['off'],
      'sonarjs/no-default-utility-imports': ['off'],
    },
  },
  mocha: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/disabled-timeout': ['off'],
    },
  },
  node: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/encryption-secure-mode': ['off'],
      'sonarjs/file-permissions': ['off'],
      'sonarjs/hashing': ['off'],
      'sonarjs/insecure-jwt-token': ['off'],
      'sonarjs/no-clear-text-protocols': ['off'],
      'sonarjs/no-os-command-from-path': ['off'],
      'sonarjs/no-weak-cipher': ['off'],
      'sonarjs/no-weak-keys': ['off'],
      'sonarjs/pseudo-random': ['off'],
      'sonarjs/publicly-writable-directories': ['off'],
      'sonarjs/unverified-certificate': ['off'],
      'sonarjs/unverified-hostname': ['off'],
      'sonarjs/weak-ssl': ['off'],
    },
  },
  /**
   * `no-networkidle-wait` is off in the upstream recommended preset.
   */
  playwright: {
    defaultEnabled: false,
    whenEnabled: {
      'sonarjs/no-networkidle-wait': ['error'],
    },
  },
  react: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/jsx-no-leaked-render': ['off'],
      'sonarjs/no-hook-setter-in-body': ['off'],
      'sonarjs/no-uniq-key': ['off'],
      'sonarjs/no-useless-react-setstate': ['off'],
      'sonarjs/prefer-read-only-props': ['off'],
    },
  },
  secrets: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/hardcoded-secret-signatures': ['off'],
      'sonarjs/no-hardcoded-ip': ['off'],
      'sonarjs/no-hardcoded-passwords': ['off'],
      'sonarjs/no-hardcoded-secrets': ['off'],
    },
  },
  server: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/content-length': ['off'],
      'sonarjs/content-security-policy': ['off'],
      'sonarjs/cookie-no-httponly': ['off'],
      'sonarjs/cors': ['off'],
      'sonarjs/csrf': ['off'],
      'sonarjs/disabled-auto-escaping': ['off'],
      'sonarjs/dynamically-constructed-templates': ['off'],
      'sonarjs/file-uploads': ['off'],
      'sonarjs/insecure-cookie': ['off'],
      'sonarjs/no-mime-sniff': ['off'],
      'sonarjs/no-referrer-policy': ['off'],
      'sonarjs/no-session-cookies-on-static-assets': ['off'],
      'sonarjs/production-debug': ['off'],
      'sonarjs/session-regeneration': ['off'],
      'sonarjs/sql-queries': ['off'],
      'sonarjs/strict-transport-security': ['off'],
      'sonarjs/x-powered-by': ['off'],
      'sonarjs/xml-parser-xxe': ['off'],
    },
  },
  testingLibrary: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/testing-library-prefer-query-by-disappearance': ['off'],
      'sonarjs/testing-library-query-assertion': ['off'],
    },
  },
  tests: {
    defaultEnabled: true,
    whenDisabled: {
      'sonarjs/assertions-in-test-cases': ['off'],
      'sonarjs/assertions-in-tests': ['off'],
      'sonarjs/async-test-assertions': ['off'],
      'sonarjs/explicit-test-skip': ['off'],
      'sonarjs/hooks-before-test-cases': ['off'],
      'sonarjs/inverted-assertion-arguments': ['off'],
      'sonarjs/no-code-after-done': ['off'],
      'sonarjs/no-debug-commands-in-ui-tests': ['off'],
      'sonarjs/no-duplicate-parameterized-test-case': ['off'],
      'sonarjs/no-duplicate-test-title': ['off'],
      'sonarjs/no-empty-parameterized-test-dataset': ['off'],
      'sonarjs/no-empty-test-file': ['off'],
      'sonarjs/no-empty-test-title': ['off'],
      'sonarjs/no-exclusive-tests': ['off'],
      'sonarjs/no-fixed-wait-in-tests': ['off'],
      'sonarjs/no-forced-browser-interaction': ['off'],
      'sonarjs/no-incompatible-assertion-types': ['off'],
      'sonarjs/no-incomplete-assertions': ['off'],
      'sonarjs/no-interpolation-in-inline-snapshots': ['off'],
      'sonarjs/no-same-argument-assert': ['off'],
      'sonarjs/no-skipped-tests': ['off'],
      'sonarjs/no-trivial-assertions': ['off'],
      'sonarjs/parameterized-tests': ['off'],
      'sonarjs/prefer-specific-assertions': ['off'],
      'sonarjs/stable-tests': ['off'],
      'sonarjs/synchronous-exception-assertions': ['off'],
      'sonarjs/synchronous-suite-callback': ['off'],
      'sonarjs/test-check-exception': ['off'],
    },
  },
  vitest: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/vitest-mock-at-module-scope': ['off'],
    },
  },
  vue: {
    defaultEnabled: false,
    whenDisabled: {
      'sonarjs/no-mutate-reactive-state-in-updated-hook': ['off'],
      'sonarjs/no-vue-class-component': ['off'],
      'sonarjs/no-vue-mixins': ['off'],
    },
  },
} as const satisfies Record<keyof SonarConfigInclude, RuleGroup>;

/**
 * Shared SonarJS rule overrides (disabled duplicates/noisy rules and cognitive complexity threshold).
 */
export const sonarSharedRuleOverrides: Readonly<SharedRulesMap> = {
  'sonarjs/block-scoped-var': ['off'],
  'sonarjs/cognitive-complexity': ['error', 64],
  'sonarjs/concise-regex': ['off'],
  'sonarjs/constructor-for-side-effects': ['off'],
  'sonarjs/duplicates-in-character-class': ['off'],
  'sonarjs/generator-without-yield': ['off'],
  'sonarjs/no-control-regex': ['off'],
  'sonarjs/no-dead-store': ['off'],
  'sonarjs/no-delete-var': ['off'],
  'sonarjs/no-empty-character-class': ['off'],
  'sonarjs/no-empty-group': ['off'],
  'sonarjs/no-fallthrough': ['off'],
  'sonarjs/no-globals-shadowing': ['off'],
  'sonarjs/no-invalid-regexp': ['off'],
  'sonarjs/no-labels': ['off'],
  'sonarjs/no-misleading-character-class': ['off'],
  'sonarjs/no-nested-conditional': ['off'],
  'sonarjs/no-nested-functions': ['off'],
  'sonarjs/no-redundant-jump': ['off'],
  'sonarjs/no-regex-spaces': ['off'],
  'sonarjs/no-unenclosed-multiline-block': ['off'],
  'sonarjs/no-unused-vars': ['off'],
  'sonarjs/no-useless-catch': ['off'],
  'sonarjs/prefer-default-last': ['off'],
  'sonarjs/slow-regex': ['off'],
  'sonarjs/todo-tag': ['off'],
  'sonarjs/unused-import': ['off'],
  'sonarjs/updated-loop-counter': ['off'],
};
