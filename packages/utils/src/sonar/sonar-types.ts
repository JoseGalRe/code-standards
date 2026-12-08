/**
 * Optional rule groups of the `sonarjs` layer.
 *
 * Runtime and library groups only matter when the project targets that runtime
 * or uses that library, so they are disabled by default.
 */
export type SonarConfigInclude = {
  /**
   * Angular sanitization rules.
   *
   * @default false
   */
  angular?: boolean;
  /**
   * AWS CDK infrastructure rules (`sonarjs/aws-*`).
   *
   * @default false
   */
  aws?: boolean;
  /**
   * Chai assertion rules.
   *
   * @default false
   */
  chai?: boolean;
  /**
   * Cypress assertion rules.
   *
   * @default false
   */
  cypress?: boolean;
  /**
   * jQuery rules that prefer native APIs.
   *
   * @default false
   */
  jquery?: boolean;
  /**
   * Lodash and Underscore.js rules (modular imports, `memoize` keys, debounced functions in render).
   *
   * @default false
   */
  lodash?: boolean;
  /**
   * Mocha timeout rules.
   *
   * @default false
   */
  mocha?: boolean;
  /**
   * Node.js runtime security rules: crypto, TLS, OS commands, file system, and clear-text protocols.
   *
   * @default false
   */
  node?: boolean;
  /**
   * Playwright wait rules.
   *
   * @default false
   */
  playwright?: boolean;
  /**
   * React rules (leaked renders, state setters, list keys, read-only props).
   *
   * @default false
   */
  react?: boolean;
  /**
   * Hard-coded credentials, secrets, and IP addresses.
   *
   * @default false
   */
  secrets?: boolean;
  /**
   * HTTP server security rules: headers, cookies, sessions, CORS, CSRF, uploads, SQL, XXE, and template engines.
   *
   * @default false
   */
  server?: boolean;
  /**
   * Testing Library query rules.
   *
   * @default false
   */
  testingLibrary?: boolean;
  /**
   * Framework-agnostic test rules (assertions, skipped and exclusive tests, titles, hooks).
   *
   * @default true
   */
  tests?: boolean;
  /**
   * Vitest mocking rules.
   *
   * @default false
   */
  vitest?: boolean;
  /**
   * Vue rules (mixins, class components, reactive state in `updated`).
   *
   * @default false
   */
  vue?: boolean;
};
