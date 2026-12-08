// @ts-nocheck
/* eslint-disable */
/* oxlint-disable */
/* cspell: disable */
/* prettier-ignore */

export type OxlintSeverity = 'allow' | 'deny' | 'error' | 'off' | 'warn' | 0 | 1 | 2;
export type OxlintTypedRuleEntry<T extends unknown[] = unknown[]> = T extends unknown[] ? OxlintSeverity | [OxlintSeverity, ...Partial<T>] : never;

export interface RuleOptions {
  /**
   * Enforce consistent line breaks for chaining member access
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/consistent-chaining.md
   */
  'antfu/consistent-chaining'?: OxlintTypedRuleEntry<AntfuConsistentChaining>;
  /**
   * Enforce consistent line breaks inside braces and parentheses
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/consistent-list-newline.md
   */
  'antfu/consistent-list-newline'?: OxlintTypedRuleEntry<AntfuConsistentListNewline>;
  /**
   * Enforce Anthony's style of curly bracket
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/curly.md
   */
  'antfu/curly'?: OxlintTypedRuleEntry<[]>;
  /**
   * Newline after if
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/if-newline.md
   */
  'antfu/if-newline'?: OxlintTypedRuleEntry<[]>;
  /**
   * Fix duplication in imports
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/import-dedupe.md
   */
  'antfu/import-dedupe'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce consistent indentation in `unindent` template tag
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/indent-unindent.md
   */
  'antfu/indent-unindent'?: OxlintTypedRuleEntry<AntfuIndentUnindent>;
  /**
   * Prevent importing modules in `dist` folder
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/no-import-dist.md
   */
  'antfu/no-import-dist'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prevent importing modules in `node_modules` folder by relative or absolute path
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/no-import-node-modules-by-path.md
   */
  'antfu/no-import-node-modules-by-path'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prevent using top-level await
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/no-top-level-await.md
   */
  'antfu/no-top-level-await'?: OxlintTypedRuleEntry<[]>;
  /**
   * Do not use `exports =`
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/no-ts-export-equal.md
   */
  'antfu/no-ts-export-equal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce multiline objects, arrays and ternaries when they are complex
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/reasonable-newline.md
   */
  'antfu/reasonable-newline'?: OxlintTypedRuleEntry<AntfuReasonableNewline>;
  /**
   * Enforce top-level functions to be declared with function keyword
   * @see https://github.com/antfu/eslint-plugin-antfu/blob/main/src/rules/top-level-function.md
   */
  'antfu/top-level-function'?: OxlintTypedRuleEntry<[]>;
  /**
   * Function and method names should comply with a naming convention
   * @see https://sonarsource.github.io/rspec/#/rspec/S100/javascript
   */
  'sonarjs/function-name'?: OxlintTypedRuleEntry<SonarjsFunctionName>;
  /**
   * Class names should comply with a naming convention
   * @see https://sonarsource.github.io/rspec/#/rspec/S101/javascript
   */
  'sonarjs/class-name'?: OxlintTypedRuleEntry<SonarjsClassName>;
  /**
   * Files should not have too many lines of code
   * @see https://sonarsource.github.io/rspec/#/rspec/S104/javascript
   */
  'sonarjs/max-lines'?: OxlintTypedRuleEntry<SonarjsMaxLines>;
  /**
   * Tabulation characters should not be used
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S105/javascript
   */
  'sonarjs/no-tab'?: OxlintTypedRuleEntry<[]>;
  /**
   * Variable, property and parameter names should comply with a naming convention
   * @see https://sonarsource.github.io/rspec/#/rspec/S117/javascript
   */
  'sonarjs/variable-name'?: OxlintTypedRuleEntry<SonarjsVariableName>;
  /**
   * Track comments matching a regular expression
   * @see https://sonarsource.github.io/rspec/#/rspec/S124/javascript
   */
  'sonarjs/comment-regex'?: OxlintTypedRuleEntry<SonarjsCommentRegex>;
  /**
   * Sections of code should not be commented out
   * @see https://sonarsource.github.io/rspec/#/rspec/S125/javascript
   */
  'sonarjs/no-commented-code'?: OxlintTypedRuleEntry<[]>;
  /**
   * "if ... else if" constructs should end with "else" clauses
   * @see https://sonarsource.github.io/rspec/#/rspec/S126/javascript
   */
  'sonarjs/elseif-without-else'?: OxlintTypedRuleEntry<[]>;
  /**
   * Switch cases should end with an unconditional "break" statement
   * @see https://sonarsource.github.io/rspec/#/rspec/S128/javascript
   */
  'sonarjs/no-fallthrough'?: OxlintTypedRuleEntry<[]>;
  /**
   * Control flow statements "if", "for", "while", "switch" and "try" should not be nested too deeply
   * @see https://sonarsource.github.io/rspec/#/rspec/S134/javascript
   */
  'sonarjs/nested-control-flow'?: OxlintTypedRuleEntry<SonarjsNestedControlFlow>;
  /**
   * Loops should not contain more than a single "break" or "continue" statement
   * @see https://sonarsource.github.io/rspec/#/rspec/S135/javascript
   */
  'sonarjs/too-many-break-or-continue-in-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Functions should not have too many lines of code
   * @see https://sonarsource.github.io/rspec/#/rspec/S138/javascript
   */
  'sonarjs/max-lines-per-function'?: OxlintTypedRuleEntry<SonarjsMaxLinesPerFunction>;
  /**
   * Increment (++) and decrement (--) operators should not be used in a method call or mixed with other operators in an expression
   * @see https://sonarsource.github.io/rspec/#/rspec/S881/javascript
   */
  'sonarjs/no-nested-incdec'?: OxlintTypedRuleEntry<[]>;
  /**
   * Equality operators should not be used in "for" loop termination conditions
   * @see https://sonarsource.github.io/rspec/#/rspec/S888/javascript
   */
  'sonarjs/no-equals-in-for-termination'?: OxlintTypedRuleEntry<[]>;
  /**
   * Function calls should not pass extra arguments
   * @see https://sonarsource.github.io/rspec/#/rspec/S930/javascript
   */
  'sonarjs/no-extra-arguments'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mergeable "if" statements should be combined
   * @see https://sonarsource.github.io/rspec/#/rspec/S1066/javascript
   */
  'sonarjs/no-collapsible-if'?: OxlintTypedRuleEntry<[]>;
  /**
   * Expressions should not be too complex
   * @see https://sonarsource.github.io/rspec/#/rspec/S1067/javascript
   */
  'sonarjs/expression-complexity'?: OxlintTypedRuleEntry<SonarjsExpressionComplexity>;
  /**
   * Links with identical accessible names should have identical targets
   * @see https://sonarsource.github.io/rspec/#/rspec/S1101/javascript
   */
  'sonarjs/links-identical-texts-different-targets'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redundant pairs of parentheses should be removed
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S1110/javascript
   */
  'sonarjs/no-redundant-parentheses'?: OxlintTypedRuleEntry<[]>;
  /**
   * Labels should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S1119/javascript
   */
  'sonarjs/no-labels'?: OxlintTypedRuleEntry<[]>;
  /**
   * Assignments should not be made from within sub-expressions
   * @see https://sonarsource.github.io/rspec/#/rspec/S1121/javascript
   */
  'sonarjs/no-nested-assignment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Boolean literals should not be used in comparisons
   * @see https://sonarsource.github.io/rspec/#/rspec/S1125/javascript
   */
  'sonarjs/no-redundant-boolean'?: OxlintTypedRuleEntry<[]>;
  /**
   * Return of boolean expressions should not be wrapped into an "if-then-else" statement
   * @see https://sonarsource.github.io/rspec/#/rspec/S1126/javascript
   */
  'sonarjs/prefer-single-boolean-return'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unnecessary imports should be removed
   * @see https://sonarsource.github.io/rspec/#/rspec/S1128/javascript
   */
  'sonarjs/unused-import'?: OxlintTypedRuleEntry<[]>;
  /**
   * Track uses of "FIXME" tags
   * @see https://sonarsource.github.io/rspec/#/rspec/S1134/javascript
   */
  'sonarjs/fixme-tag'?: OxlintTypedRuleEntry<[]>;
  /**
   * Track uses of "TODO" tags
   * @see https://sonarsource.github.io/rspec/#/rspec/S1135/javascript
   */
  'sonarjs/todo-tag'?: OxlintTypedRuleEntry<[]>;
  /**
   * Results of operations on strings should not be ignored
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S1154/javascript
   */
  'sonarjs/useless-string-operation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unused function parameters should be removed
   * @see https://sonarsource.github.io/rspec/#/rspec/S1172/javascript
   */
  'sonarjs/no-unused-function-argument'?: OxlintTypedRuleEntry<[]>;
  /**
   * String literals should not be duplicated
   * @see https://sonarsource.github.io/rspec/#/rspec/S1192/javascript
   */
  'sonarjs/no-duplicate-string'?: OxlintTypedRuleEntry<SonarjsNoDuplicateString>;
  /**
   * "switch" statements should not contain non-case labels
   * @see https://sonarsource.github.io/rspec/#/rspec/S1219/javascript
   */
  'sonarjs/no-case-label-in-switch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Initial values of parameters, caught exceptions, and loop variables should not be ignored
   * @see https://sonarsource.github.io/rspec/#/rspec/S1226/javascript
   */
  'sonarjs/no-parameter-reassignment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Floating point numbers should not be tested for equality
   * @see https://sonarsource.github.io/rspec/#/rspec/S1244/javascript
   */
  'sonarjs/no-floating-point-equality'?: OxlintTypedRuleEntry<[]>;
  /**
   * A "while" loop should be used instead of a "for" loop
   * @see https://sonarsource.github.io/rspec/#/rspec/S1264/javascript
   */
  'sonarjs/prefer-while'?: OxlintTypedRuleEntry<[]>;
  /**
   * Track uses of "NOSONAR" comments
   * @see https://sonarsource.github.io/rspec/#/rspec/S1291/javascript
   */
  'sonarjs/no-sonar-comments'?: OxlintTypedRuleEntry<[]>;
  /**
   * "if" statements should be preferred over "switch" when simpler
   * @see https://sonarsource.github.io/rspec/#/rspec/S1301/javascript
   */
  'sonarjs/no-small-switch'?: OxlintTypedRuleEntry<[]>;
  /**
   * IP addresses should not be hardcoded
   * @see https://sonarsource.github.io/rspec/#/rspec/S1313/javascript
   */
  'sonarjs/no-hardcoded-ip'?: OxlintTypedRuleEntry<[]>;
  /**
   * Only "while", "do", "for" and "switch" statements should be labelled
   * @see https://sonarsource.github.io/rspec/#/rspec/S1439/javascript
   */
  'sonarjs/label-position'?: OxlintTypedRuleEntry<[]>;
  /**
   * Public "static" fields should be read-only
   * @see https://sonarsource.github.io/rspec/#/rspec/S1444/javascript
   */
  'sonarjs/public-static-readonly'?: OxlintTypedRuleEntry<[]>;
  /**
   * Track lack of copyright and license headers
   * @see https://sonarsource.github.io/rspec/#/rspec/S1451/javascript
   */
  'sonarjs/file-header'?: OxlintTypedRuleEntry<SonarjsFileHeader>;
  /**
   * Function call arguments should not start on new lines
   * @see https://sonarsource.github.io/rspec/#/rspec/S1472/javascript
   */
  'sonarjs/call-argument-line'?: OxlintTypedRuleEntry<[]>;
  /**
   * "switch" statements should not have too many "case" clauses
   * @see https://sonarsource.github.io/rspec/#/rspec/S1479/javascript
   */
  'sonarjs/max-switch-cases'?: OxlintTypedRuleEntry<SonarjsMaxSwitchCases>;
  /**
   * Unused local variables and functions should be removed
   * @see https://sonarsource.github.io/rspec/#/rspec/S1481/javascript
   */
  'sonarjs/no-unused-vars'?: OxlintTypedRuleEntry<[]>;
  /**
   * Local variables should not be declared and then immediately returned or thrown
   * @see https://sonarsource.github.io/rspec/#/rspec/S1488/javascript
   */
  'sonarjs/prefer-immediate-return'?: OxlintTypedRuleEntry<[]>;
  /**
   * Functions should not be defined inside loops
   * @see https://sonarsource.github.io/rspec/#/rspec/S1515/javascript
   */
  'sonarjs/function-inside-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Dynamic code execution should not use user-controlled data
   * @see https://sonarsource.github.io/rspec/#/rspec/S1523/javascript
   */
  'sonarjs/code-eval'?: OxlintTypedRuleEntry<[]>;
  /**
   * Variables declared with "var" should be declared before they are used
   * @see https://sonarsource.github.io/rspec/#/rspec/S1526/javascript
   */
  'sonarjs/no-variable-usage-before-declaration'?: OxlintTypedRuleEntry<[]>;
  /**
   * Future reserved words should not be used as identifiers
   * @see https://sonarsource.github.io/rspec/#/rspec/S1527/javascript
   */
  'sonarjs/future-reserved-words'?: OxlintTypedRuleEntry<[]>;
  /**
   * Array constructors should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S1528/javascript
   */
  'sonarjs/array-constructor'?: OxlintTypedRuleEntry<[]>;
  /**
   * Bitwise operators should not be used in boolean contexts
   * @see https://sonarsource.github.io/rspec/#/rspec/S1529/javascript
   */
  'sonarjs/bitwise-operators'?: OxlintTypedRuleEntry<[]>;
  /**
   * Function declarations should not be made within blocks
   * @see https://sonarsource.github.io/rspec/#/rspec/S1530/javascript
   */
  'sonarjs/no-function-declaration-in-block'?: OxlintTypedRuleEntry<[]>;
  /**
   * Wrapper objects should not be used for primitive types
   * @see https://sonarsource.github.io/rspec/#/rspec/S1533/javascript
   */
  'sonarjs/no-primitive-wrappers'?: OxlintTypedRuleEntry<[]>;
  /**
   * "for...in" loops should filter properties before acting on them
   * @see https://sonarsource.github.io/rspec/#/rspec/S1535/javascript
   */
  'sonarjs/for-in'?: OxlintTypedRuleEntry<[]>;
  /**
   * Cyclomatic Complexity of functions should not be too high
   * @see https://sonarsource.github.io/rspec/#/rspec/S1541/javascript
   */
  'sonarjs/cyclomatic-complexity'?: OxlintTypedRuleEntry<SonarjsCyclomaticComplexity>;
  /**
   * Tests should not be skipped without providing a reason
   * @see https://sonarsource.github.io/rspec/#/rspec/S1607/javascript
   */
  'sonarjs/no-skipped-tests'?: OxlintTypedRuleEntry<[]>;
  /**
   * Identical expressions should not be used on both sides of a binary operator
   * @see https://sonarsource.github.io/rspec/#/rspec/S1764/javascript
   */
  'sonarjs/no-identical-expressions'?: OxlintTypedRuleEntry<[]>;
  /**
   * "switch" statements should not be nested
   * @see https://sonarsource.github.io/rspec/#/rspec/S1821/javascript
   */
  'sonarjs/no-nested-switch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Objects should not be created to be dropped immediately without being used
   * @see https://sonarsource.github.io/rspec/#/rspec/S1848/javascript
   */
  'sonarjs/constructor-for-side-effects'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unused assignments should be removed
   * @see https://sonarsource.github.io/rspec/#/rspec/S1854/javascript
   */
  'sonarjs/no-dead-store'?: OxlintTypedRuleEntry<[]>;
  /**
   * "if/else if" chains and "switch" cases should not have the same condition
   * @see https://sonarsource.github.io/rspec/#/rspec/S1862/javascript
   */
  'sonarjs/no-identical-conditions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Two branches in a conditional structure should not have exactly the same implementation
   * @see https://sonarsource.github.io/rspec/#/rspec/S1871/javascript
   */
  'sonarjs/no-duplicated-branches'?: OxlintTypedRuleEntry<[]>;
  /**
   * Deprecated APIs should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S1874/javascript
   */
  'sonarjs/deprecation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Boolean checks should not be inverted
   * @see https://sonarsource.github.io/rspec/#/rspec/S1940/javascript
   */
  'sonarjs/no-inverted-boolean-check'?: OxlintTypedRuleEntry<[]>;
  /**
   * "for" loop increment clauses should modify the loops' counters
   * @see https://sonarsource.github.io/rspec/#/rspec/S1994/javascript
   */
  'sonarjs/misplaced-loop-counter'?: OxlintTypedRuleEntry<[]>;
  /**
   * Functions should not be nested too deeply
   * @see https://sonarsource.github.io/rspec/#/rspec/S2004/javascript
   */
  'sonarjs/no-nested-functions'?: OxlintTypedRuleEntry<SonarjsNoNestedFunctions>;
  /**
   * Credentials should not be hard-coded
   * @see https://sonarsource.github.io/rspec/#/rspec/S2068/javascript
   */
  'sonarjs/no-hardcoded-passwords'?: OxlintTypedRuleEntry<SonarjsNoHardcodedPasswords>;
  /**
   * SQL queries should not be dynamically formatted
   * @see https://sonarsource.github.io/rspec/#/rspec/S2077/javascript
   */
  'sonarjs/sql-queries'?: OxlintTypedRuleEntry<[]>;
  /**
   * Cookies should have the "secure" flag
   * @see https://sonarsource.github.io/rspec/#/rspec/S2092/javascript
   */
  'sonarjs/insecure-cookie'?: OxlintTypedRuleEntry<[]>;
  /**
   * Values should not be uselessly incremented
   * @see https://sonarsource.github.io/rspec/#/rspec/S2123/javascript
   */
  'sonarjs/no-useless-increment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Special identifiers should not be bound or assigned
   * @see https://sonarsource.github.io/rspec/#/rspec/S2137/javascript
   */
  'sonarjs/no-globals-shadowing'?: OxlintTypedRuleEntry<[]>;
  /**
   * "undefined" should not be assigned
   * @see https://sonarsource.github.io/rspec/#/rspec/S2138/javascript
   */
  'sonarjs/no-undefined-assignment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Test files should contain at least one test case
   * @see https://sonarsource.github.io/rspec/#/rspec/S2187/javascript
   */
  'sonarjs/no-empty-test-file'?: OxlintTypedRuleEntry<[]>;
  /**
   * Return values from functions without side effects should not be ignored
   * @see https://sonarsource.github.io/rspec/#/rspec/S2201/javascript
   */
  'sonarjs/no-ignored-return'?: OxlintTypedRuleEntry<[]>;
  /**
   * Wildcard imports should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S2208/javascript
   */
  'sonarjs/no-wildcard-import'?: OxlintTypedRuleEntry<[]>;
  /**
   * Parameters should be passed in the correct order
   * @see https://sonarsource.github.io/rspec/#/rspec/S2234/javascript
   */
  'sonarjs/arguments-order'?: OxlintTypedRuleEntry<[]>;
  /**
   * Pseudorandom number generators (PRNGs) should not be used in security contexts
   * @see https://sonarsource.github.io/rspec/#/rspec/S2245/javascript
   */
  'sonarjs/pseudo-random'?: OxlintTypedRuleEntry<[]>;
  /**
   * A "for" loop update clause should move the counter in the right direction
   * @see https://sonarsource.github.io/rspec/#/rspec/S2251/javascript
   */
  'sonarjs/for-loop-increment-sign'?: OxlintTypedRuleEntry<[]>;
  /**
   * Properties of variables with "null" or "undefined" values should not be accessed
   * @see https://sonarsource.github.io/rspec/#/rspec/S2259/javascript
   */
  'sonarjs/null-dereference'?: OxlintTypedRuleEntry<[]>;
  /**
   * Methods should not contain selector parameters
   * @see https://sonarsource.github.io/rspec/#/rspec/S2301/javascript
   */
  'sonarjs/no-selector-parameter'?: OxlintTypedRuleEntry<[]>;
  /**
   * Loop counters should not be assigned within the loop body
   * @see https://sonarsource.github.io/rspec/#/rspec/S2310/javascript
   */
  'sonarjs/updated-loop-counter'?: OxlintTypedRuleEntry<[]>;
  /**
   * Variables should be used in the blocks where they are declared
   * @see https://sonarsource.github.io/rspec/#/rspec/S2392/javascript
   */
  'sonarjs/block-scoped-var'?: OxlintTypedRuleEntry<[]>;
  /**
   * Built-in objects should not be overridden
   * @see https://sonarsource.github.io/rspec/#/rspec/S2424/javascript
   */
  'sonarjs/no-built-in-override'?: OxlintTypedRuleEntry<[]>;
  /**
   * Object literal syntax should be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S2428/javascript
   */
  'sonarjs/prefer-object-literal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Exceptions should not be ignored
   * @see https://sonarsource.github.io/rspec/#/rspec/S2486/javascript
   */
  'sonarjs/no-ignored-exceptions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Boolean expressions should not be gratuitous
   * @see https://sonarsource.github.io/rspec/#/rspec/S2589/javascript
   */
  'sonarjs/no-gratuitous-expressions'?: OxlintTypedRuleEntry<[]>;
  /**
   * File uploads should be restricted
   * @see https://sonarsource.github.io/rspec/#/rspec/S2598/javascript
   */
  'sonarjs/file-uploads'?: OxlintTypedRuleEntry<[]>;
  /**
   * File permissions should not be set to world-accessible values
   * @see https://sonarsource.github.io/rspec/#/rspec/S2612/javascript
   */
  'sonarjs/file-permissions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Empty character classes should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S2639/javascript
   */
  'sonarjs/no-empty-character-class'?: OxlintTypedRuleEntry<[]>;
  /**
   * Multiline blocks should be enclosed in curly braces
   * @see https://sonarsource.github.io/rspec/#/rspec/S2681/javascript
   */
  'sonarjs/no-unenclosed-multiline-block'?: OxlintTypedRuleEntry<[]>;
  /**
   * "indexOf" checks should not be for positive numbers
   * @see https://sonarsource.github.io/rspec/#/rspec/S2692/javascript
   */
  'sonarjs/index-of-compare-to-positive-number'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tests should include assertions
   * @see https://sonarsource.github.io/rspec/#/rspec/S2699/javascript
   */
  'sonarjs/assertions-in-tests'?: OxlintTypedRuleEntry<[]>;
  /**
   * Variables should be declared explicitly
   * @see https://sonarsource.github.io/rspec/#/rspec/S2703/javascript
   */
  'sonarjs/no-implicit-global'?: OxlintTypedRuleEntry<[]>;
  /**
   * "catch" clauses should do more than rethrow
   * @see https://sonarsource.github.io/rspec/#/rspec/S2737/javascript
   */
  'sonarjs/no-useless-catch'?: OxlintTypedRuleEntry<[]>;
  /**
   * XML parsers should not be vulnerable to XXE attacks
   * @see https://sonarsource.github.io/rspec/#/rspec/S2755/javascript
   */
  'sonarjs/xml-parser-xxe'?: OxlintTypedRuleEntry<[]>;
  /**
   * Non-existent operators '=+', '=-' and '=!' should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S2757/javascript
   */
  'sonarjs/non-existent-operator'?: OxlintTypedRuleEntry<[]>;
  /**
   * Web SQL databases should not be used
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S2817/javascript
   */
  'sonarjs/web-sql-database'?: OxlintTypedRuleEntry<[]>;
  /**
   * Origins should be verified during cross-origin communications
   * @see https://sonarsource.github.io/rspec/#/rspec/S2819/javascript
   */
  'sonarjs/post-message'?: OxlintTypedRuleEntry<[]>;
  /**
   * "delete" should not be used on arrays
   * @see https://sonarsource.github.io/rspec/#/rspec/S2870/javascript
   */
  'sonarjs/no-array-delete'?: OxlintTypedRuleEntry<[]>;
  /**
   * "Array.prototype.sort()" and "Array.prototype.toSorted()" should use a compare function
   * @see https://sonarsource.github.io/rspec/#/rspec/S2871/javascript
   */
  'sonarjs/no-alphabetical-sort'?: OxlintTypedRuleEntry<[]>;
  /**
   * Fixed waits should not be used in tests
   * @see https://sonarsource.github.io/rspec/#/rspec/S2925/javascript
   */
  'sonarjs/no-fixed-wait-in-tests'?: OxlintTypedRuleEntry<[]>;
  /**
   * Assertions should be complete
   * @see https://sonarsource.github.io/rspec/#/rspec/S2970/javascript
   */
  'sonarjs/no-incomplete-assertions'?: OxlintTypedRuleEntry<[]>;
  /**
   * The global "this" object should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S2990/javascript
   */
  'sonarjs/no-global-this'?: OxlintTypedRuleEntry<[]>;
  /**
   * "new" should only be used with functions and classes
   * @see https://sonarsource.github.io/rspec/#/rspec/S2999/javascript
   */
  'sonarjs/new-operator-misuse'?: OxlintTypedRuleEntry<SonarjsNewOperatorMisuse>;
  /**
   * "delete" should be used only with object properties
   * @see https://sonarsource.github.io/rspec/#/rspec/S3001/javascript
   */
  'sonarjs/no-delete-var'?: OxlintTypedRuleEntry<[]>;
  /**
   * Comparison operators should not be used with strings
   * @see https://sonarsource.github.io/rspec/#/rspec/S3003/javascript
   */
  'sonarjs/strings-comparison'?: OxlintTypedRuleEntry<[]>;
  /**
   * Default export names and file names should match
   * @see https://sonarsource.github.io/rspec/#/rspec/S3317/javascript
   */
  'sonarjs/file-name-differ-from-class'?: OxlintTypedRuleEntry<[]>;
  /**
   * Cookies should have the "HttpOnly" flag
   * @see https://sonarsource.github.io/rspec/#/rspec/S3330/javascript
   */
  'sonarjs/cookie-no-httponly'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ternary operators should not be nested
   * @see https://sonarsource.github.io/rspec/#/rspec/S3358/javascript
   */
  'sonarjs/no-nested-conditional'?: OxlintTypedRuleEntry<[]>;
  /**
   * Strings and non-strings should not be added
   * @see https://sonarsource.github.io/rspec/#/rspec/S3402/javascript
   */
  'sonarjs/no-incorrect-string-concat'?: OxlintTypedRuleEntry<[]>;
  /**
   * Strict equality operators should not be used with dissimilar types
   * @see https://sonarsource.github.io/rspec/#/rspec/S3403/javascript
   */
  'sonarjs/different-types-comparison'?: OxlintTypedRuleEntry<[]>;
  /**
   * Assertion arguments should be passed in the correct order
   * @see https://sonarsource.github.io/rspec/#/rspec/S3415/javascript
   */
  'sonarjs/inverted-assertion-arguments'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shorthand object properties should be grouped at the beginning or end of an object declaration
   * @see https://sonarsource.github.io/rspec/#/rspec/S3499/javascript
   */
  'sonarjs/shorthand-property-grouping'?: OxlintTypedRuleEntry<[]>;
  /**
   * "const" variables should not be reassigned
   * @see https://sonarsource.github.io/rspec/#/rspec/S3500/javascript
   */
  'sonarjs/updated-const-var'?: OxlintTypedRuleEntry<[]>;
  /**
   * "arguments" should not be accessed directly
   * @see https://sonarsource.github.io/rspec/#/rspec/S3513/javascript
   */
  'sonarjs/arguments-usage'?: OxlintTypedRuleEntry<[]>;
  /**
   * Destructuring syntax should be used for assignments
   * @see https://sonarsource.github.io/rspec/#/rspec/S3514/javascript
   */
  'sonarjs/destructuring-assignment-syntax'?: OxlintTypedRuleEntry<[]>;
  /**
   * Function returns should not be invariant
   * @see https://sonarsource.github.io/rspec/#/rspec/S3516/javascript
   */
  'sonarjs/no-invariant-returns'?: OxlintTypedRuleEntry<[]>;
  /**
   * Braces and parentheses should be used consistently with arrow functions
   * @see https://sonarsource.github.io/rspec/#/rspec/S3524/javascript
   */
  'sonarjs/arrow-function-convention'?: OxlintTypedRuleEntry<SonarjsArrowFunctionConvention>;
  /**
   * Class methods should be used instead of "prototype" assignments
   * @see https://sonarsource.github.io/rspec/#/rspec/S3525/javascript
   */
  'sonarjs/class-prototype'?: OxlintTypedRuleEntry<[]>;
  /**
   * Generators should explicitly "yield" a value
   * @see https://sonarsource.github.io/rspec/#/rspec/S3531/javascript
   */
  'sonarjs/generator-without-yield'?: OxlintTypedRuleEntry<[]>;
  /**
   * "import" should be used to include external code
   * @see https://sonarsource.github.io/rspec/#/rspec/S3533/javascript
   */
  'sonarjs/no-require-or-define'?: OxlintTypedRuleEntry<[]>;
  /**
   * Array indexes should be numeric
   * @see https://sonarsource.github.io/rspec/#/rspec/S3579/javascript
   */
  'sonarjs/no-associative-arrays'?: OxlintTypedRuleEntry<[]>;
  /**
   * Comma and logical OR operators should not be used in switch cases
   * @see https://sonarsource.github.io/rspec/#/rspec/S3616/javascript
   */
  'sonarjs/comma-or-logical-or-case'?: OxlintTypedRuleEntry<[]>;
  /**
   * Jump statements should not be redundant
   * @see https://sonarsource.github.io/rspec/#/rspec/S3626/javascript
   */
  'sonarjs/no-redundant-jump'?: OxlintTypedRuleEntry<[]>;
  /**
   * Functions should be called consistently with or without "new"
   * @see https://sonarsource.github.io/rspec/#/rspec/S3686/javascript
   */
  'sonarjs/inconsistent-function-call'?: OxlintTypedRuleEntry<[]>;
  /**
   * The return value of void functions should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S3699/javascript
   */
  'sonarjs/no-use-of-empty-return-value'?: OxlintTypedRuleEntry<[]>;
  /**
   * "void" should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S3735/javascript
   */
  'sonarjs/void-use'?: OxlintTypedRuleEntry<[]>;
  /**
   * Arithmetic operations should not result in "NaN"
   * @see https://sonarsource.github.io/rspec/#/rspec/S3757/javascript
   */
  'sonarjs/operation-returning-nan'?: OxlintTypedRuleEntry<[]>;
  /**
   * Values not convertible to numbers should not be used in numeric comparisons
   * @see https://sonarsource.github.io/rspec/#/rspec/S3758/javascript
   */
  'sonarjs/values-not-convertible-to-numbers'?: OxlintTypedRuleEntry<[]>;
  /**
   * Arithmetic operators should only have numbers as operands
   * @see https://sonarsource.github.io/rspec/#/rspec/S3760/javascript
   */
  'sonarjs/non-number-in-arithmetic-expression'?: OxlintTypedRuleEntry<[]>;
  /**
   * Cognitive Complexity of functions should not be too high
   * @see https://sonarsource.github.io/rspec/#/rspec/S3776/javascript
   */
  'sonarjs/cognitive-complexity'?: OxlintTypedRuleEntry<SonarjsCognitiveComplexity>;
  /**
   * Arguments to built-in functions should match documented types
   * @see https://sonarsource.github.io/rspec/#/rspec/S3782/javascript
   */
  'sonarjs/argument-type'?: OxlintTypedRuleEntry<[]>;
  /**
   * "in" should not be used with primitive types
   * @see https://sonarsource.github.io/rspec/#/rspec/S3785/javascript
   */
  'sonarjs/in-operator-type-error'?: OxlintTypedRuleEntry<[]>;
  /**
   * Callbacks of array methods should have return statements
   * @see https://sonarsource.github.io/rspec/#/rspec/S3796/javascript
   */
  'sonarjs/array-callback-without-return'?: OxlintTypedRuleEntry<[]>;
  /**
   * Variables and functions should not be declared in the global scope
   * @see https://sonarsource.github.io/rspec/#/rspec/S3798/javascript
   */
  'sonarjs/declarations-in-global-scope'?: OxlintTypedRuleEntry<[]>;
  /**
   * Functions should always return the same type
   * @see https://sonarsource.github.io/rspec/#/rspec/S3800/javascript
   */
  'sonarjs/function-return-type'?: OxlintTypedRuleEntry<[]>;
  /**
   * Functions should use "return" consistently
   * @see https://sonarsource.github.io/rspec/#/rspec/S3801/javascript
   */
  'sonarjs/no-inconsistent-returns'?: OxlintTypedRuleEntry<[]>;
  /**
   * Variables should be defined before being used
   * @see https://sonarsource.github.io/rspec/#/rspec/S3827/javascript
   */
  'sonarjs/no-reference-error'?: OxlintTypedRuleEntry<[]>;
  /**
   * All branches in a conditional structure should not have exactly the same implementation
   * @see https://sonarsource.github.io/rspec/#/rspec/S3923/javascript
   */
  'sonarjs/no-all-duplicated-branches'?: OxlintTypedRuleEntry<[]>;
  /**
   * Conditionals should start on new lines
   * @see https://sonarsource.github.io/rspec/#/rspec/S3972/javascript
   */
  'sonarjs/no-same-line-conditional'?: OxlintTypedRuleEntry<[]>;
  /**
   * A conditionally executed single line should be denoted by indentation
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S3973/javascript
   */
  'sonarjs/conditional-indentation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Collection size and array length comparisons should make sense
   * @see https://sonarsource.github.io/rspec/#/rspec/S3981/javascript
   */
  'sonarjs/no-collection-size-mischeck'?: OxlintTypedRuleEntry<[]>;
  /**
   * Errors should not be created without being thrown
   * @see https://sonarsource.github.io/rspec/#/rspec/S3984/javascript
   */
  'sonarjs/no-unthrown-error'?: OxlintTypedRuleEntry<[]>;
  /**
   * Collection contents should be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S4030/javascript
   */
  'sonarjs/no-unused-collection'?: OxlintTypedRuleEntry<[]>;
  /**
   * OS commands should not rely on PATH resolution
   * @see https://sonarsource.github.io/rspec/#/rspec/S4036/javascript
   */
  'sonarjs/no-os-command-from-path'?: OxlintTypedRuleEntry<[]>;
  /**
   * Array-mutating methods should not be used misleadingly
   * @see https://sonarsource.github.io/rspec/#/rspec/S4043/javascript
   */
  'sonarjs/no-misleading-array-reverse'?: OxlintTypedRuleEntry<[]>;
  /**
   * "for in" should not be used with iterables
   * @see https://sonarsource.github.io/rspec/#/rspec/S4139/javascript
   */
  'sonarjs/no-for-in-iterable'?: OxlintTypedRuleEntry<[]>;
  /**
   * Collection elements should not be replaced unconditionally
   * @see https://sonarsource.github.io/rspec/#/rspec/S4143/javascript
   */
  'sonarjs/no-element-overwrite'?: OxlintTypedRuleEntry<[]>;
  /**
   * Functions should not have identical implementations
   * @see https://sonarsource.github.io/rspec/#/rspec/S4144/javascript
   */
  'sonarjs/no-identical-functions'?: OxlintTypedRuleEntry<SonarjsNoIdenticalFunctions>;
  /**
   * Empty collections should not be accessed or iterated
   * @see https://sonarsource.github.io/rspec/#/rspec/S4158/javascript
   */
  'sonarjs/no-empty-collection'?: OxlintTypedRuleEntry<[]>;
  /**
   * Assignments should not be redundant
   * @see https://sonarsource.github.io/rspec/#/rspec/S4165/javascript
   */
  'sonarjs/no-redundant-assignments'?: OxlintTypedRuleEntry<[]>;
  /**
   * Type predicates should be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S4322/javascript
   */
  'sonarjs/prefer-type-guard'?: OxlintTypedRuleEntry<[]>;
  /**
   * Type aliases should be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S4323/javascript
   */
  'sonarjs/use-type-alias'?: OxlintTypedRuleEntry<[]>;
  /**
   * Primitive return types should be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S4324/javascript
   */
  'sonarjs/no-return-type-any'?: OxlintTypedRuleEntry<[]>;
  /**
   * Dependencies should be explicit
   * @see https://sonarsource.github.io/rspec/#/rspec/S4328/javascript
   */
  'sonarjs/no-implicit-dependencies'?: OxlintTypedRuleEntry<SonarjsNoImplicitDependencies>;
  /**
   * Type intersections should use meaningful types
   * @see https://sonarsource.github.io/rspec/#/rspec/S4335/javascript
   */
  'sonarjs/no-useless-intersection'?: OxlintTypedRuleEntry<[]>;
  /**
   * Weak SSL/TLS protocols should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S4423/javascript
   */
  'sonarjs/weak-ssl'?: OxlintTypedRuleEntry<[]>;
  /**
   * Cryptographic keys should be robust
   * @see https://sonarsource.github.io/rspec/#/rspec/S4426/javascript
   */
  'sonarjs/no-weak-keys'?: OxlintTypedRuleEntry<[]>;
  /**
   * CSRF protections should not be disabled
   * @see https://sonarsource.github.io/rspec/#/rspec/S4502/javascript
   */
  'sonarjs/csrf'?: OxlintTypedRuleEntry<[]>;
  /**
   * Debugging features should not be enabled in production
   * @see https://sonarsource.github.io/rspec/#/rspec/S4507/javascript
   */
  'sonarjs/production-debug'?: OxlintTypedRuleEntry<[]>;
  /**
   * "default" clauses should be last
   * @see https://sonarsource.github.io/rspec/#/rspec/S4524/javascript
   */
  'sonarjs/prefer-default-last'?: OxlintTypedRuleEntry<[]>;
  /**
   * "in" should not be used on arrays
   * @see https://sonarsource.github.io/rspec/#/rspec/S4619/javascript
   */
  'sonarjs/no-in-misuse'?: OxlintTypedRuleEntry<[]>;
  /**
   * Union and intersection types should not include duplicated constituents
   * @see https://sonarsource.github.io/rspec/#/rspec/S4621/javascript
   */
  'sonarjs/no-duplicate-in-composite'?: OxlintTypedRuleEntry<[]>;
  /**
   * Union types should not have too many elements
   * @see https://sonarsource.github.io/rspec/#/rspec/S4622/javascript
   */
  'sonarjs/max-union-size'?: OxlintTypedRuleEntry<SonarjsMaxUnionSize>;
  /**
   * "undefined" should not be passed as the value of optional parameters
   * @see https://sonarsource.github.io/rspec/#/rspec/S4623/javascript
   */
  'sonarjs/no-undefined-argument'?: OxlintTypedRuleEntry<[]>;
  /**
   * Template literals should not be nested
   * @see https://sonarsource.github.io/rspec/#/rspec/S4624/javascript
   */
  'sonarjs/no-nested-template-literals'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shorthand promises should be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S4634/javascript
   */
  'sonarjs/prefer-promise-shorthand'?: OxlintTypedRuleEntry<[]>;
  /**
   * OS commands should not be executed using a shell interpreter
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S4721/javascript
   */
  'sonarjs/os-command'?: OxlintTypedRuleEntry<[]>;
  /**
   * Optional properties should not redundantly include 'undefined'
   * @see https://sonarsource.github.io/rspec/#/rspec/S4782/javascript
   */
  'sonarjs/no-redundant-optional'?: OxlintTypedRuleEntry<[]>;
  /**
   * Weak hashing algorithms should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S4790/javascript
   */
  'sonarjs/hashing'?: OxlintTypedRuleEntry<[]>;
  /**
   * Optional boolean parameters should have default value
   * @see https://sonarsource.github.io/rspec/#/rspec/S4798/javascript
   */
  'sonarjs/bool-param-default'?: OxlintTypedRuleEntry<[]>;
  /**
   * Promise rejections should not be caught by "try" blocks
   * @see https://sonarsource.github.io/rspec/#/rspec/S4822/javascript
   */
  'sonarjs/no-try-promise'?: OxlintTypedRuleEntry<[]>;
  /**
   * Server certificates should be verified during SSL/TLS connections
   * @see https://sonarsource.github.io/rspec/#/rspec/S4830/javascript
   */
  'sonarjs/unverified-certificate'?: OxlintTypedRuleEntry<[]>;
  /**
   * Expanding archive files should not be done without controlling resource consumption
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S5042/javascript
   */
  'sonarjs/no-unsafe-unzip'?: OxlintTypedRuleEntry<[]>;
  /**
   * Cross-Origin Resource Sharing (CORS) policy should be restricted to trusted origins
   * @see https://sonarsource.github.io/rspec/#/rspec/S5122/javascript
   */
  'sonarjs/cors'?: OxlintTypedRuleEntry<[]>;
  /**
   * Opened windows should not have access to the originating page
   * @see https://sonarsource.github.io/rspec/#/rspec/S5148/javascript
   */
  'sonarjs/link-with-target-blank'?: OxlintTypedRuleEntry<[]>;
  /**
   * Auto-escaping in HTML template engines should not be disabled
   * @see https://sonarsource.github.io/rspec/#/rspec/S5247/javascript
   */
  'sonarjs/disabled-auto-escaping'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tables should have headers
   * @see https://sonarsource.github.io/rspec/#/rspec/S5256/javascript
   */
  'sonarjs/table-header'?: OxlintTypedRuleEntry<[]>;
  /**
   * HTML "<table>" should not be used for layout purposes
   * @see https://sonarsource.github.io/rspec/#/rspec/S5257/javascript
   */
  'sonarjs/no-table-as-layout'?: OxlintTypedRuleEntry<[]>;
  /**
   * Table cells should reference their headers
   * @see https://sonarsource.github.io/rspec/#/rspec/S5260/javascript
   */
  'sonarjs/table-header-reference'?: OxlintTypedRuleEntry<[]>;
  /**
   * "<object>" tags should provide an alternative content
   * @see https://sonarsource.github.io/rspec/#/rspec/S5264/javascript
   */
  'sonarjs/object-alt-content'?: OxlintTypedRuleEntry<[]>;
  /**
   * Clear-text protocols should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S5332/javascript
   */
  'sonarjs/no-clear-text-protocols'?: OxlintTypedRuleEntry<[]>;
  /**
   * Temporary files should not be created in publicly writable directories
   * @see https://sonarsource.github.io/rspec/#/rspec/S5443/javascript
   */
  'sonarjs/publicly-writable-directories'?: OxlintTypedRuleEntry<[]>;
  /**
   * Server hostnames should be verified during SSL/TLS connections
   * @see https://sonarsource.github.io/rspec/#/rspec/S5527/javascript
   */
  'sonarjs/unverified-hostname'?: OxlintTypedRuleEntry<[]>;
  /**
   * Encryption algorithms should be used with secure mode and padding scheme
   * @see https://sonarsource.github.io/rspec/#/rspec/S5542/javascript
   */
  'sonarjs/encryption-secure-mode'?: OxlintTypedRuleEntry<[]>;
  /**
   * Cipher algorithms should be robust
   * @see https://sonarsource.github.io/rspec/#/rspec/S5547/javascript
   */
  'sonarjs/no-weak-cipher'?: OxlintTypedRuleEntry<[]>;
  /**
   * Sensitive permissions should not be requested unnecessarily
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S5604/javascript
   */
  'sonarjs/no-intrusive-permissions'?: OxlintTypedRuleEntry<SonarjsNoIntrusivePermissions>;
  /**
   * JWT should be signed and verified with strong cipher algorithms
   * @see https://sonarsource.github.io/rspec/#/rspec/S5659/javascript
   */
  'sonarjs/insecure-jwt-token'?: OxlintTypedRuleEntry<[]>;
  /**
   * Web application technologies should not disclose version information
   * @see https://sonarsource.github.io/rspec/#/rspec/S5689/javascript
   */
  'sonarjs/x-powered-by'?: OxlintTypedRuleEntry<[]>;
  /**
   * Hidden files should not be served statically
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S5691/javascript
   */
  'sonarjs/hidden-files'?: OxlintTypedRuleEntry<[]>;
  /**
   * HTTP request content length should be limited
   * @see https://sonarsource.github.io/rspec/#/rspec/S5693/javascript
   */
  'sonarjs/content-length'?: OxlintTypedRuleEntry<SonarjsContentLength>;
  /**
   * Remote artifacts should not be used without integrity checks
   * @see https://sonarsource.github.io/rspec/#/rspec/S5725/javascript
   */
  'sonarjs/disabled-resource-integrity'?: OxlintTypedRuleEntry<[]>;
  /**
   * Content security policy fetch directives should not be disabled
   * @see https://sonarsource.github.io/rspec/#/rspec/S5728/javascript
   */
  'sonarjs/content-security-policy'?: OxlintTypedRuleEntry<[]>;
  /**
   * Content Security Policy should block mixed-content
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S5730/javascript
   */
  'sonarjs/no-mixed-content'?: OxlintTypedRuleEntry<[]>;
  /**
   * Content Security Policy frame-ancestors directive should not be disabled
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S5732/javascript
   */
  'sonarjs/frame-ancestors'?: OxlintTypedRuleEntry<[]>;
  /**
   * Browsers should not be allowed to perform MIME type sniffing
   * @see https://sonarsource.github.io/rspec/#/rspec/S5734/javascript
   */
  'sonarjs/no-mime-sniff'?: OxlintTypedRuleEntry<[]>;
  /**
   * HTTP Referrer-Policy should not be set to an unsafe value
   * @see https://sonarsource.github.io/rspec/#/rspec/S5736/javascript
   */
  'sonarjs/no-referrer-policy'?: OxlintTypedRuleEntry<[]>;
  /**
   * HTTP Strict-Transport-Security policy should not be disabled
   * @see https://sonarsource.github.io/rspec/#/rspec/S5739/javascript
   */
  'sonarjs/strict-transport-security'?: OxlintTypedRuleEntry<[]>;
  /**
   * Confidential information should not be logged
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S5757/javascript
   */
  'sonarjs/confidential-information-logging'?: OxlintTypedRuleEntry<[]>;
  /**
   * Client IP address should not be forwarded to proxies
   * @deprecated
   * @see https://sonarsource.github.io/rspec/#/rspec/S5759/javascript
   */
  'sonarjs/no-ip-forward'?: OxlintTypedRuleEntry<[]>;
  /**
   * Repeated patterns in regular expressions should not match the empty string
   * @see https://sonarsource.github.io/rspec/#/rspec/S5842/javascript
   */
  'sonarjs/empty-string-repetition'?: OxlintTypedRuleEntry<[]>;
  /**
   * Regular expressions should not be too complicated
   * @see https://sonarsource.github.io/rspec/#/rspec/S5843/javascript
   */
  'sonarjs/regex-complexity'?: OxlintTypedRuleEntry<SonarjsRegexComplexity>;
  /**
   * Assertions comparing incompatible types should not be made
   * @see https://sonarsource.github.io/rspec/#/rspec/S5845/javascript
   */
  'sonarjs/no-incompatible-assertion-types'?: OxlintTypedRuleEntry<[]>;
  /**
   * Alternatives in regular expressions should be grouped when used with anchors
   * @see https://sonarsource.github.io/rspec/#/rspec/S5850/javascript
   */
  'sonarjs/anchor-precedence'?: OxlintTypedRuleEntry<[]>;
  /**
   * Regular expressions should not cause catastrophic backtracking
   * @see https://sonarsource.github.io/rspec/#/rspec/S5852/javascript
   */
  'sonarjs/slow-regex'?: OxlintTypedRuleEntry<[]>;
  /**
   * Regular expressions should be syntactically valid
   * @see https://sonarsource.github.io/rspec/#/rspec/S5856/javascript
   */
  'sonarjs/no-invalid-regexp'?: OxlintTypedRuleEntry<[]>;
  /**
   * Names of regular expressions named groups should be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S5860/javascript
   */
  'sonarjs/unused-named-groups'?: OxlintTypedRuleEntry<[]>;
  /**
   * Assertions should not be given twice the same argument
   * @see https://sonarsource.github.io/rspec/#/rspec/S5863/javascript
   */
  'sonarjs/no-same-argument-assert'?: OxlintTypedRuleEntry<[]>;
  /**
   * Regular expressions using Unicode character classes or property escapes should enable the unicode flag
   * @see https://sonarsource.github.io/rspec/#/rspec/S5867/javascript
   */
  'sonarjs/unicode-aware-regex'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unicode Grapheme Clusters should be avoided inside regex character classes
   * @see https://sonarsource.github.io/rspec/#/rspec/S5868/javascript
   */
  'sonarjs/no-misleading-character-class'?: OxlintTypedRuleEntry<[]>;
  /**
   * Character classes in regular expressions should not contain the same character twice
   * @see https://sonarsource.github.io/rspec/#/rspec/S5869/javascript
   */
  'sonarjs/duplicates-in-character-class'?: OxlintTypedRuleEntry<[]>;
  /**
   * A new session should be created during user authentication
   * @see https://sonarsource.github.io/rspec/#/rspec/S5876/javascript
   */
  'sonarjs/session-regeneration'?: OxlintTypedRuleEntry<[]>;
  /**
   * The most specific assertion should be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S5906/javascript
   */
  'sonarjs/prefer-specific-assertions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Assertions should not be trivially true
   * @see https://sonarsource.github.io/rspec/#/rspec/S5914/javascript
   */
  'sonarjs/no-trivial-assertions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tests should check which exception is thrown
   * @see https://sonarsource.github.io/rspec/#/rspec/S5958/javascript
   */
  'sonarjs/test-check-exception'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tests should be stable
   * @see https://sonarsource.github.io/rspec/#/rspec/S5973/javascript
   */
  'sonarjs/stable-tests'?: OxlintTypedRuleEntry<[]>;
  /**
   * Similar tests should be grouped in a single Parameterized test
   * @see https://sonarsource.github.io/rspec/#/rspec/S5976/javascript
   */
  'sonarjs/parameterized-tests'?: OxlintTypedRuleEntry<[]>;
  /**
   * Reluctant quantifiers in regular expressions should be followed by an expression that can't match the empty string
   * @see https://sonarsource.github.io/rspec/#/rspec/S6019/javascript
   */
  'sonarjs/no-empty-after-reluctant'?: OxlintTypedRuleEntry<[]>;
  /**
   * Single-character alternations in regular expressions should be replaced with character classes
   * @see https://sonarsource.github.io/rspec/#/rspec/S6035/javascript
   */
  'sonarjs/single-character-alternation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tests should not execute any code after "done()" is called
   * @see https://sonarsource.github.io/rspec/#/rspec/S6079/javascript
   */
  'sonarjs/no-code-after-done'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disabling Mocha timeouts should be explicit
   * @see https://sonarsource.github.io/rspec/#/rspec/S6080/javascript
   */
  'sonarjs/disabled-timeout'?: OxlintTypedRuleEntry<[]>;
  /**
   * Chai assertions should have only one reason to succeed
   * @see https://sonarsource.github.io/rspec/#/rspec/S6092/javascript
   */
  'sonarjs/chai-determinate-assertion'?: OxlintTypedRuleEntry<[]>;
  /**
   * S3 buckets should enforce HTTPS-only access
   * @see https://sonarsource.github.io/rspec/#/rspec/S6249/javascript
   */
  'sonarjs/aws-s3-bucket-insecure-http'?: OxlintTypedRuleEntry<[]>;
  /**
   * Amazon S3 buckets should have versioning enabled
   * @see https://sonarsource.github.io/rspec/#/rspec/S6252/javascript
   */
  'sonarjs/aws-s3-bucket-versioning'?: OxlintTypedRuleEntry<[]>;
  /**
   * S3 buckets should not grant access to all users or authenticated users
   * @see https://sonarsource.github.io/rspec/#/rspec/S6265/javascript
   */
  'sonarjs/aws-s3-bucket-granted-access'?: OxlintTypedRuleEntry<[]>;
  /**
   * Angular built-in sanitization should not be disabled
   * @see https://sonarsource.github.io/rspec/#/rspec/S6268/javascript
   */
  'sonarjs/no-angular-bypass-sanitization'?: OxlintTypedRuleEntry<[]>;
  /**
   * AWS resource-based policies should not grant public access
   * @see https://sonarsource.github.io/rspec/#/rspec/S6270/javascript
   */
  'sonarjs/aws-iam-public-access'?: OxlintTypedRuleEntry<[]>;
  /**
   * EBS volumes should be encrypted
   * @see https://sonarsource.github.io/rspec/#/rspec/S6275/javascript
   */
  'sonarjs/aws-ec2-unencrypted-ebs-volume'?: OxlintTypedRuleEntry<[]>;
  /**
   * Amazon S3 bucket public access should be fully blocked
   * @see https://sonarsource.github.io/rspec/#/rspec/S6281/javascript
   */
  'sonarjs/aws-s3-bucket-public-access'?: OxlintTypedRuleEntry<[]>;
  /**
   * Policies should not grant all privileges
   * @see https://sonarsource.github.io/rspec/#/rspec/S6302/javascript
   */
  'sonarjs/aws-iam-all-privileges'?: OxlintTypedRuleEntry<[]>;
  /**
   * Amazon RDS resources should be encrypted at rest
   * @see https://sonarsource.github.io/rspec/#/rspec/S6303/javascript
   */
  'sonarjs/aws-rds-unencrypted-databases'?: OxlintTypedRuleEntry<[]>;
  /**
   * IAM policies should not grant access to all account resources
   * @see https://sonarsource.github.io/rspec/#/rspec/S6304/javascript
   */
  'sonarjs/aws-iam-all-resources-accessible'?: OxlintTypedRuleEntry<[]>;
  /**
   * OpenSearch domains should have encryption at rest enabled
   * @see https://sonarsource.github.io/rspec/#/rspec/S6308/javascript
   */
  'sonarjs/aws-opensearchservice-domain'?: OxlintTypedRuleEntry<[]>;
  /**
   * AWS IAM policies should limit the scope of permissions given
   * @see https://sonarsource.github.io/rspec/#/rspec/S6317/javascript
   */
  'sonarjs/aws-iam-privilege-escalation'?: OxlintTypedRuleEntry<[]>;
  /**
   * SageMaker notebook instances should be encrypted at rest
   * @see https://sonarsource.github.io/rspec/#/rspec/S6319/javascript
   */
  'sonarjs/aws-sagemaker-unencrypted-notebook'?: OxlintTypedRuleEntry<[]>;
  /**
   * Administration services access should be restricted to specific IP addresses
   * @see https://sonarsource.github.io/rspec/#/rspec/S6321/javascript
   */
  'sonarjs/aws-restricted-ip-admin-access'?: OxlintTypedRuleEntry<[]>;
  /**
   * Alternation in regular expressions should not contain empty alternatives
   * @see https://sonarsource.github.io/rspec/#/rspec/S6323/javascript
   */
  'sonarjs/no-empty-alternatives'?: OxlintTypedRuleEntry<[]>;
  /**
   * Regular expressions should not contain control characters
   * @see https://sonarsource.github.io/rspec/#/rspec/S6324/javascript
   */
  'sonarjs/no-control-regex'?: OxlintTypedRuleEntry<[]>;
  /**
   * Regular expressions should not contain multiple spaces
   * @see https://sonarsource.github.io/rspec/#/rspec/S6326/javascript
   */
  'sonarjs/no-regex-spaces'?: OxlintTypedRuleEntry<[]>;
  /**
   * Amazon SNS topics should be encrypted at rest
   * @see https://sonarsource.github.io/rspec/#/rspec/S6327/javascript
   */
  'sonarjs/aws-sns-unencrypted-topics'?: OxlintTypedRuleEntry<[]>;
  /**
   * Replacement strings should reference existing regular expression groups
   * @see https://sonarsource.github.io/rspec/#/rspec/S6328/javascript
   */
  'sonarjs/existing-groups'?: OxlintTypedRuleEntry<[]>;
  /**
   * Public network access to cloud resources should be disabled
   * @see https://sonarsource.github.io/rspec/#/rspec/S6329/javascript
   */
  'sonarjs/aws-ec2-rds-dms-public'?: OxlintTypedRuleEntry<[]>;
  /**
   * SQS queues should be encrypted
   * @see https://sonarsource.github.io/rspec/#/rspec/S6330/javascript
   */
  'sonarjs/aws-sqs-unencrypted-queue'?: OxlintTypedRuleEntry<[]>;
  /**
   * Regular expressions should not contain empty groups
   * @see https://sonarsource.github.io/rspec/#/rspec/S6331/javascript
   */
  'sonarjs/no-empty-group'?: OxlintTypedRuleEntry<[]>;
  /**
   * Amazon EFS file systems should be encrypted
   * @see https://sonarsource.github.io/rspec/#/rspec/S6332/javascript
   */
  'sonarjs/aws-efs-unencrypted'?: OxlintTypedRuleEntry<[]>;
  /**
   * AWS API Gateway should require authentication
   * @see https://sonarsource.github.io/rspec/#/rspec/S6333/javascript
   */
  'sonarjs/aws-apigateway-public-api'?: OxlintTypedRuleEntry<[]>;
  /**
   * Regular expressions with the global flag should be used with caution
   * @see https://sonarsource.github.io/rspec/#/rspec/S6351/javascript
   */
  'sonarjs/stateful-regex'?: OxlintTypedRuleEntry<[]>;
  /**
   * Regular expression quantifiers and character classes should be used concisely
   * @see https://sonarsource.github.io/rspec/#/rspec/S6353/javascript
   */
  'sonarjs/concise-regex'?: OxlintTypedRuleEntry<[]>;
  /**
   * Character classes in regular expressions should not contain only one character
   * @see https://sonarsource.github.io/rspec/#/rspec/S6397/javascript
   */
  'sonarjs/single-char-in-character-classes'?: OxlintTypedRuleEntry<[]>;
  /**
   * Secrets should not be hard-coded
   * @see https://sonarsource.github.io/rspec/#/rspec/S6418/javascript
   */
  'sonarjs/no-hardcoded-secrets'?: OxlintTypedRuleEntry<SonarjsNoHardcodedSecrets>;
  /**
   * Exclusive tests should not be committed to version control
   * @see https://sonarsource.github.io/rspec/#/rspec/S6426/javascript
   */
  'sonarjs/no-exclusive-tests'?: OxlintTypedRuleEntry<[]>;
  /**
   * Credentials should not be hard-coded
   * @see https://sonarsource.github.io/rspec/#/rspec/S6437/javascript
   */
  'sonarjs/hardcoded-secret-signatures'?: OxlintTypedRuleEntry<[]>;
  /**
   * React components should not render non-boolean condition values
   * @see https://sonarsource.github.io/rspec/#/rspec/S6439/javascript
   */
  'sonarjs/jsx-no-leaked-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * React's useState hook should not be used directly in the render function or body of a component
   * @see https://sonarsource.github.io/rspec/#/rspec/S6442/javascript
   */
  'sonarjs/no-hook-setter-in-body'?: OxlintTypedRuleEntry<[]>;
  /**
   * React state setter function should not be called with its matching state variable
   * @see https://sonarsource.github.io/rspec/#/rspec/S6443/javascript
   */
  'sonarjs/no-useless-react-setstate'?: OxlintTypedRuleEntry<[]>;
  /**
   * JSX list components keys should match up between renders
   * @see https://sonarsource.github.io/rspec/#/rspec/S6486/javascript
   */
  'sonarjs/no-uniq-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redundant type aliases should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S6564/javascript
   */
  'sonarjs/redundant-type-aliases'?: OxlintTypedRuleEntry<[]>;
  /**
   * "RegExp.exec()" should be preferred over "String.match()"
   * @see https://sonarsource.github.io/rspec/#/rspec/S6594/javascript
   */
  'sonarjs/prefer-regexp-exec'?: OxlintTypedRuleEntry<[]>;
  /**
   * Users should not use internal APIs
   * @see https://sonarsource.github.io/rspec/#/rspec/S6627/javascript
   */
  'sonarjs/no-internal-api-use'?: OxlintTypedRuleEntry<[]>;
  /**
   * React props should be read-only
   * @see https://sonarsource.github.io/rspec/#/rspec/S6759/javascript
   */
  'sonarjs/prefer-read-only-props'?: OxlintTypedRuleEntry<[]>;
  /**
   * Literals should not be used as functions
   * @see https://sonarsource.github.io/rspec/#/rspec/S6958/javascript
   */
  'sonarjs/no-literal-call'?: OxlintTypedRuleEntry<[]>;
  /**
   * "Array.reduce()" calls should include an initial value
   * @see https://sonarsource.github.io/rspec/#/rspec/S6959/javascript
   */
  'sonarjs/reduce-initial-value'?: OxlintTypedRuleEntry<[]>;
  /**
   * Constructors should not contain asynchronous operations
   * @see https://sonarsource.github.io/rspec/#/rspec/S7059/javascript
   */
  'sonarjs/no-async-constructor'?: OxlintTypedRuleEntry<[]>;
  /**
   * Wallet phrases should not be hard-coded
   * @see https://sonarsource.github.io/rspec/#/rspec/S7639/javascript
   */
  'sonarjs/review-blockchain-mnemonic'?: OxlintTypedRuleEntry<[]>;
  /**
   * Templates should not be constructed dynamically
   * @see https://sonarsource.github.io/rspec/#/rspec/S7790/javascript
   */
  'sonarjs/dynamically-constructed-templates'?: OxlintTypedRuleEntry<[]>;
  /**
   * Static Assets should not serve session cookies
   * @see https://sonarsource.github.io/rspec/#/rspec/S8441/javascript
   */
  'sonarjs/no-session-cookies-on-static-assets'?: OxlintTypedRuleEntry<[]>;
  /**
   * DOMPurify configuration should not be bypassable
   * @see https://sonarsource.github.io/rspec/#/rspec/S8479/javascript
   */
  'sonarjs/dompurify-unsafe-config'?: OxlintTypedRuleEntry<[]>;
  /**
   * Test titles should be unique within the same suite
   * @see https://sonarsource.github.io/rspec/#/rspec/S8754/javascript
   */
  'sonarjs/no-duplicate-test-title'?: OxlintTypedRuleEntry<[]>;
  /**
   * Async test assertions should be awaited or returned
   * @see https://sonarsource.github.io/rspec/#/rspec/S8780/javascript
   */
  'sonarjs/async-test-assertions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Test and suite titles should not be empty or whitespace-only
   * @see https://sonarsource.github.io/rspec/#/rspec/S8781/javascript
   */
  'sonarjs/no-empty-test-title'?: OxlintTypedRuleEntry<[]>;
  /**
   * Lifecycle hooks should not be interleaved with test cases or nested suites
   * @see https://sonarsource.github.io/rspec/#/rspec/S8782/javascript
   */
  'sonarjs/hooks-before-test-cases'?: OxlintTypedRuleEntry<[]>;
  /**
   * Forced browser interactions should not bypass actionability checks
   * @see https://sonarsource.github.io/rspec/#/rspec/S8783/javascript
   */
  'sonarjs/no-forced-browser-interaction'?: OxlintTypedRuleEntry<[]>;
  /**
   * Assertions should be placed inside test cases or hooks
   * @see https://sonarsource.github.io/rspec/#/rspec/S8784/javascript
   */
  'sonarjs/assertions-in-test-cases'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tests should not be registered asynchronously in suite callbacks
   * @see https://sonarsource.github.io/rspec/#/rspec/S8785/javascript
   */
  'sonarjs/synchronous-suite-callback'?: OxlintTypedRuleEntry<[]>;
  /**
   * Regular expressions should not cause non-linear backtracking
   * @see https://sonarsource.github.io/rspec/#/rspec/S8786/javascript
   */
  'sonarjs/super-linear-regex'?: OxlintTypedRuleEntry<[]>;
  /**
   * Native APIs should be preferred over Lodash and Underscore.js methods
   * @see https://sonarsource.github.io/rspec/#/rspec/S8907/javascript
   */
  'sonarjs/prefer-native-lodash-alternative'?: OxlintTypedRuleEntry<[]>;
  /**
   * Default imports from modular utility libraries should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S8927/javascript
   */
  'sonarjs/no-default-utility-imports'?: OxlintTypedRuleEntry<[]>;
  /**
   * Lodash and Underscore.js `memoize` calls on functions with multiple parameters should use an explicit cache key function
   * @see https://sonarsource.github.io/rspec/#/rspec/S8932/javascript
   */
  'sonarjs/memoize-cache-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * UI test debug commands should not be committed to version control
   * @see https://sonarsource.github.io/rspec/#/rspec/S8959/javascript
   */
  'sonarjs/no-debug-commands-in-ui-tests'?: OxlintTypedRuleEntry<[]>;
  /**
   * Test and hook callbacks should use a single completion style
   * @see https://sonarsource.github.io/rspec/#/rspec/S8960/javascript
   */
  'sonarjs/no-mixed-completion-style'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inline snapshots should not contain interpolations
   * @see https://sonarsource.github.io/rspec/#/rspec/S8967/javascript
   */
  'sonarjs/no-interpolation-in-inline-snapshots'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tests should be skipped explicitly
   * @see https://sonarsource.github.io/rspec/#/rspec/S8968/javascript
   */
  'sonarjs/explicit-test-skip'?: OxlintTypedRuleEntry<[]>;
  /**
   * Parameterized tests should not have empty datasets
   * @see https://sonarsource.github.io/rspec/#/rspec/S8998/javascript
   */
  'sonarjs/no-empty-parameterized-test-dataset'?: OxlintTypedRuleEntry<[]>;
  /**
   * Testing Library queries should match presence assertions
   * @see https://sonarsource.github.io/rspec/#/rspec/S9027/javascript
   */
  'sonarjs/testing-library-query-assertion'?: OxlintTypedRuleEntry<[]>;
  /**
   * Synchronous exception assertions should receive synchronous callbacks
   * @see https://sonarsource.github.io/rspec/#/rspec/S9072/javascript
   */
  'sonarjs/synchronous-exception-assertions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Composite assertions should be split
   * @see https://sonarsource.github.io/rspec/#/rspec/S9073/javascript
   */
  'sonarjs/composite-assertions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Parameterized tests should not contain duplicate test cases
   * @see https://sonarsource.github.io/rspec/#/rspec/S9078/javascript
   */
  'sonarjs/no-duplicate-parameterized-test-case'?: OxlintTypedRuleEntry<[]>;
  /**
   * Lodash and Underscore.js debounced or throttled functions should not be recreated on every React render
   * @see https://sonarsource.github.io/rspec/#/rspec/S9114/javascript
   */
  'sonarjs/no-debounce-throttle-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Nested properties of Lodash and Underscore.js clone results should not be mutated
   * @see https://sonarsource.github.io/rspec/#/rspec/S9135/javascript
   */
  'sonarjs/avoid-mutating-nested-properties-of-shallow-clones'?: OxlintTypedRuleEntry<[]>;
  /**
   * Native APIs should be preferred over jQuery utility methods
   * @see https://sonarsource.github.io/rspec/#/rspec/S9144/javascript
   */
  'sonarjs/prefer-native-jquery-alternative'?: OxlintTypedRuleEntry<[]>;
  /**
   * Vue components should not use the deprecated "vue-class-component" or "vue-property-decorator" libraries
   * @see https://sonarsource.github.io/rspec/#/rspec/S9145/javascript
   */
  'sonarjs/no-vue-class-component'?: OxlintTypedRuleEntry<[]>;
  /**
   * Vue components should not use mixins
   * @see https://sonarsource.github.io/rspec/#/rspec/S9150/javascript
   */
  'sonarjs/no-vue-mixins'?: OxlintTypedRuleEntry<[]>;
  /**
   * Testing Library disappearance waits should use non-throwing queries
   * @see https://sonarsource.github.io/rspec/#/rspec/S9153/javascript
   */
  'sonarjs/testing-library-prefer-query-by-disappearance'?: OxlintTypedRuleEntry<[]>;
  /**
   * Cypress assertions should be retryable
   * @see https://sonarsource.github.io/rspec/#/rspec/S9162/javascript
   */
  'sonarjs/prefer-cypress-should'?: OxlintTypedRuleEntry<[]>;
  /**
   * Reactive state should not be unconditionally mutated inside Vue's "updated" lifecycle hook
   * @see https://sonarsource.github.io/rspec/#/rspec/S9163/javascript
   */
  'sonarjs/no-mutate-reactive-state-in-updated-hook'?: OxlintTypedRuleEntry<[]>;
  /**
   * vi.mock should be declared at module scope
   * @see https://sonarsource.github.io/rspec/#/rspec/S9169/javascript
   */
  'sonarjs/vitest-mock-at-module-scope'?: OxlintTypedRuleEntry<[]>;
  /**
   * Playwright "networkidle" waits should not be used
   * @see https://sonarsource.github.io/rspec/#/rspec/S9332/javascript
   */
  'sonarjs/no-networkidle-wait'?: OxlintTypedRuleEntry<[]>;
  /**
   * Native APIs should be preferred over Axios utility methods
   * @see https://sonarsource.github.io/rspec/#/rspec/S9339/javascript
   */
  'sonarjs/prefer-native-axios-alternative'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow confusing quantifiers
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/confusing-quantifier.html
   */
  'regexp/confusing-quantifier'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce consistent escaping of control characters
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/control-character-escape.html
   */
  'regexp/control-character-escape'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce single grapheme in string literal
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/grapheme-string-literal.html
   */
  'regexp/grapheme-string-literal'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce consistent usage of hexadecimal escape
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/hexadecimal-escape.html
   */
  'regexp/hexadecimal-escape'?: OxlintTypedRuleEntry<RegexpHexadecimalEscape>;
  /**
   * enforce into your favorite case
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/letter-case.html
   */
  'regexp/letter-case'?: OxlintTypedRuleEntry<RegexpLetterCase>;
  /**
   * enforce match any character style
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/match-any.html
   */
  'regexp/match-any'?: OxlintTypedRuleEntry<RegexpMatchAny>;
  /**
   * enforce use of escapes on negation
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/negation.html
   */
  'regexp/negation'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow elements that contradict assertions
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-contradiction-with-assertion.html
   */
  'regexp/no-contradiction-with-assertion'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow control characters
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-control-character.html
   */
  'regexp/no-control-character'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow duplicate characters in the RegExp character class
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-dupe-characters-character-class.html
   */
  'regexp/no-dupe-characters-character-class'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow duplicate disjunctions
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-dupe-disjunctions.html
   */
  'regexp/no-dupe-disjunctions'?: OxlintTypedRuleEntry<RegexpNoDupeDisjunctions>;
  /**
   * disallow alternatives without elements
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-alternative.html
   */
  'regexp/no-empty-alternative'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow capturing group that captures empty.
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-capturing-group.html
   */
  'regexp/no-empty-capturing-group'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow character classes that match no characters
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-character-class.html
   */
  'regexp/no-empty-character-class'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow empty group
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-group.html
   */
  'regexp/no-empty-group'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow empty lookahead assertion or empty lookbehind assertion
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-lookarounds-assertion.html
   */
  'regexp/no-empty-lookarounds-assertion'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow empty string literals in character classes
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-empty-string-literal.html
   */
  'regexp/no-empty-string-literal'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow escape backspace (`[\b]`)
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-escape-backspace.html
   */
  'regexp/no-escape-backspace'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow unnecessary nested lookaround assertions
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-extra-lookaround-assertions.html
   */
  'regexp/no-extra-lookaround-assertions'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow invalid regular expression strings in `RegExp` constructors
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-invalid-regexp.html
   */
  'regexp/no-invalid-regexp'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow invisible raw character
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-invisible-character.html
   */
  'regexp/no-invisible-character'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow lazy quantifiers at the end of an expression
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-lazy-ends.html
   */
  'regexp/no-lazy-ends'?: OxlintTypedRuleEntry<RegexpNoLazyEnds>;
  /**
   * disallow legacy RegExp features
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-legacy-features.html
   */
  'regexp/no-legacy-features'?: OxlintTypedRuleEntry<RegexpNoLegacyFeatures>;
  /**
   * disallow capturing groups that do not behave as one would expect
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-misleading-capturing-group.html
   */
  'regexp/no-misleading-capturing-group'?: OxlintTypedRuleEntry<RegexpNoMisleadingCapturingGroup>;
  /**
   * disallow multi-code-point characters in character classes and quantifiers
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-misleading-unicode-character.html
   */
  'regexp/no-misleading-unicode-character'?: OxlintTypedRuleEntry<RegexpNoMisleadingUnicodeCharacter>;
  /**
   * disallow missing `g` flag in patterns used in `String#matchAll` and `String#replaceAll`
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-missing-g-flag.html
   */
  'regexp/no-missing-g-flag'?: OxlintTypedRuleEntry<RegexpNoMissingGFlag>;
  /**
   * disallow non-standard flags
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-non-standard-flag.html
   */
  'regexp/no-non-standard-flag'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow obscure character ranges
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-obscure-range.html
   */
  'regexp/no-obscure-range'?: OxlintTypedRuleEntry<RegexpNoObscureRange>;
  /**
   * disallow octal escape sequence
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-octal.html
   */
  'regexp/no-octal'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow optional assertions
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-optional-assertion.html
   */
  'regexp/no-optional-assertion'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow backreferences that reference a group that might not be matched
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-potentially-useless-backreference.html
   */
  'regexp/no-potentially-useless-backreference'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow standalone backslashes (`\`)
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-standalone-backslash.html
   */
  'regexp/no-standalone-backslash'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow exponential and polynomial backtracking
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-super-linear-backtracking.html
   */
  'regexp/no-super-linear-backtracking'?: OxlintTypedRuleEntry<RegexpNoSuperLinearBacktracking>;
  /**
   * disallow quantifiers that cause quadratic moves
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-super-linear-move.html
   */
  'regexp/no-super-linear-move'?: OxlintTypedRuleEntry<RegexpNoSuperLinearMove>;
  /**
   * disallow trivially nested assertions
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-trivially-nested-assertion.html
   */
  'regexp/no-trivially-nested-assertion'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow nested quantifiers that can be rewritten as one quantifier
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-trivially-nested-quantifier.html
   */
  'regexp/no-trivially-nested-quantifier'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow unused capturing group
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-unused-capturing-group.html
   */
  'regexp/no-unused-capturing-group'?: OxlintTypedRuleEntry<RegexpNoUnusedCapturingGroup>;
  /**
   * disallow assertions that are known to always accept (or reject)
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-assertions.html
   */
  'regexp/no-useless-assertions'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow useless backreferences in regular expressions
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-backreference.html
   */
  'regexp/no-useless-backreference'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow character class with one character
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-character-class.html
   */
  'regexp/no-useless-character-class'?: OxlintTypedRuleEntry<RegexpNoUselessCharacterClass>;
  /**
   * disallow useless `$` replacements in replacement string
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-dollar-replacements.html
   */
  'regexp/no-useless-dollar-replacements'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow unnecessary escape characters in RegExp
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-escape.html
   */
  'regexp/no-useless-escape'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow unnecessary regex flags
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-flag.html
   */
  'regexp/no-useless-flag'?: OxlintTypedRuleEntry<RegexpNoUselessFlag>;
  /**
   * disallow unnecessarily non-greedy quantifiers
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-lazy.html
   */
  'regexp/no-useless-lazy'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow unnecessary non-capturing group
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-non-capturing-group.html
   */
  'regexp/no-useless-non-capturing-group'?: OxlintTypedRuleEntry<RegexpNoUselessNonCapturingGroup>;
  /**
   * disallow quantifiers that can be removed
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-quantifier.html
   */
  'regexp/no-useless-quantifier'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow unnecessary character ranges
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-range.html
   */
  'regexp/no-useless-range'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow unnecessary elements in expression character classes
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-set-operand.html
   */
  'regexp/no-useless-set-operand'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow string disjunction of single characters in `\q{...}`
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-string-literal.html
   */
  'regexp/no-useless-string-literal'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow unnecessary `{n,m}` quantifier
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-useless-two-nums-quantifier.html
   */
  'regexp/no-useless-two-nums-quantifier'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow quantifiers with a maximum of zero
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/no-zero-quantifier.html
   */
  'regexp/no-zero-quantifier'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow the alternatives of lookarounds that end with a non-constant quantifier
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/optimal-lookaround-quantifier.html
   */
  'regexp/optimal-lookaround-quantifier'?: OxlintTypedRuleEntry<[]>;
  /**
   * require optimal quantifiers for concatenated quantifiers
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/optimal-quantifier-concatenation.html
   */
  'regexp/optimal-quantifier-concatenation'?: OxlintTypedRuleEntry<RegexpOptimalQuantifierConcatenation>;
  /**
   * enforce using character class
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-character-class.html
   */
  'regexp/prefer-character-class'?: OxlintTypedRuleEntry<RegexpPreferCharacterClass>;
  /**
   * enforce using `\d`
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-d.html
   */
  'regexp/prefer-d'?: OxlintTypedRuleEntry<RegexpPreferD>;
  /**
   * enforces escape of replacement `$` character (`$$`).
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-escape-replacement-dollar-char.html
   */
  'regexp/prefer-escape-replacement-dollar-char'?: OxlintTypedRuleEntry<[]>;
  /**
   * prefer lookarounds over capturing group that do not replace
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-lookaround.html
   */
  'regexp/prefer-lookaround'?: OxlintTypedRuleEntry<RegexpPreferLookaround>;
  /**
   * enforce using named backreferences
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-named-backreference.html
   */
  'regexp/prefer-named-backreference'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce using named capture groups
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-named-capture-group.html
   */
  'regexp/prefer-named-capture-group'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce using named replacement
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-named-replacement.html
   */
  'regexp/prefer-named-replacement'?: OxlintTypedRuleEntry<RegexpPreferNamedReplacement>;
  /**
   * enforce using `+` quantifier
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-plus-quantifier.html
   */
  'regexp/prefer-plus-quantifier'?: OxlintTypedRuleEntry<[]>;
  /**
   * prefer predefined assertion over equivalent lookarounds
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-predefined-assertion.html
   */
  'regexp/prefer-predefined-assertion'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce using quantifier
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-quantifier.html
   */
  'regexp/prefer-quantifier'?: OxlintTypedRuleEntry<RegexpPreferQuantifier>;
  /**
   * enforce using `?` quantifier
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-question-quantifier.html
   */
  'regexp/prefer-question-quantifier'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce using character class range
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-range.html
   */
  'regexp/prefer-range'?: OxlintTypedRuleEntry<RegexpPreferRange>;
  /**
   * enforce that `RegExp#exec` is used instead of `String#match` if no global flag is provided
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-regexp-exec.html
   */
  'regexp/prefer-regexp-exec'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce that `RegExp#test` is used instead of `String#match` and `RegExp#exec`
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-regexp-test.html
   */
  'regexp/prefer-regexp-test'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce using result array `groups`
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-result-array-groups.html
   */
  'regexp/prefer-result-array-groups'?: OxlintTypedRuleEntry<RegexpPreferResultArrayGroups>;
  /**
   * prefer character class set operations instead of lookarounds
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-set-operation.html
   */
  'regexp/prefer-set-operation'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce using `*` quantifier
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-star-quantifier.html
   */
  'regexp/prefer-star-quantifier'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce use of unicode codepoint escapes
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-unicode-codepoint-escapes.html
   */
  'regexp/prefer-unicode-codepoint-escapes'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce using `\w`
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/prefer-w.html
   */
  'regexp/prefer-w'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce the use of the `u` flag
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/require-unicode-regexp.html
   */
  'regexp/require-unicode-regexp'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce the use of the `v` flag
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/require-unicode-sets-regexp.html
   */
  'regexp/require-unicode-sets-regexp'?: OxlintTypedRuleEntry<[]>;
  /**
   * require simplify set operations
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/simplify-set-operations.html
   */
  'regexp/simplify-set-operations'?: OxlintTypedRuleEntry<[]>;
  /**
   * sort alternatives if order doesn't matter
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/sort-alternatives.html
   */
  'regexp/sort-alternatives'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforces elements order in character class
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/sort-character-class-elements.html
   */
  'regexp/sort-character-class-elements'?: OxlintTypedRuleEntry<RegexpSortCharacterClassElements>;
  /**
   * require regex flags to be sorted
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/sort-flags.html
   */
  'regexp/sort-flags'?: OxlintTypedRuleEntry<[]>;
  /**
   * disallow not strictly valid regular expressions
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/strict.html
   */
  'regexp/strict'?: OxlintTypedRuleEntry<[]>;
  /**
   * enforce consistent usage of unicode escape or unicode codepoint escape
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/unicode-escape.html
   */
  'regexp/unicode-escape'?: OxlintTypedRuleEntry<RegexpUnicodeEscape>;
  /**
   * enforce consistent naming of unicode properties
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/unicode-property.html
   */
  'regexp/unicode-property'?: OxlintTypedRuleEntry<RegexpUnicodeProperty>;
  /**
   * use the `i` flag if it simplifies the pattern
   * @see https://ota-meshi.github.io/eslint-plugin-regexp/rules/use-ignore-case.html
   */
  'regexp/use-ignore-case'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects potentially unsafe regular expressions, which may take a very long time to run, blocking the event loop.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-unsafe-regex.md
   */
  'security/detect-unsafe-regex'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects "RegExp(variable)", which might allow an attacker to DOS your server with a long-running regular expression.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-non-literal-regexp.md
   */
  'security/detect-non-literal-regexp'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects "require(variable)", which might allow an attacker to load and run arbitrary code, or access arbitrary files on disk.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-non-literal-require.md
   */
  'security/detect-non-literal-require'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects variable in filename argument of "fs" calls, which might allow an attacker to access anything on your system.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-non-literal-fs-filename.md
   */
  'security/detect-non-literal-fs-filename'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects "eval(variable)" which can allow an attacker to run arbitrary code inside your process.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-eval-with-expression.md
   */
  'security/detect-eval-with-expression'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects if "pseudoRandomBytes()" is in use, which might not give you the randomness you need and expect.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-pseudoRandomBytes.md
   */
  'security/detect-pseudoRandomBytes'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects insecure comparisons (`==`, `!=`, `!==` and `===`), which check input sequentially.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-possible-timing-attacks.md
   */
  'security/detect-possible-timing-attacks'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects Express "csrf" middleware setup before "method-override" middleware.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-no-csrf-before-method-override.md
   */
  'security/detect-no-csrf-before-method-override'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects calls to "buffer" with "noAssert" flag set.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-buffer-noassert.md
   */
  'security/detect-buffer-noassert'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects instances of "child_process" & non-literal "exec()" calls.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-child-process.md
   */
  'security/detect-child-process'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects "object.escapeMarkup = false", which can be used with some template engines to disable escaping of HTML entities.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-disable-mustache-escape.md
   */
  'security/detect-disable-mustache-escape'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects "variable[key]" as a left- or right-hand assignment operand.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-object-injection.md
   */
  'security/detect-object-injection'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects instances of new Buffer(argument) where argument is any non-literal value.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-new-buffer.md
   */
  'security/detect-new-buffer'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects trojan source attacks that employ unicode bidi attacks to inject malicious code.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-bidi-characters.md
   */
  'security/detect-bidi-characters'?: OxlintTypedRuleEntry<[]>;
  /**
   * Detects invisible characters that have no visible glyph and can be used to hide malicious code.
   * @see https://github.com/eslint-community/eslint-plugin-security/blob/main/docs/rules/detect-invisible-characters.md
   */
  'security/detect-invisible-characters'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer Array.prototype.at() over length-based indexing
   */
  'e18e/prefer-array-at'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer Array.prototype.fill() over Array.from or map with constant values
   */
  'e18e/prefer-array-fill'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer Array.from(iterable, mapper) over [...iterable].map(mapper) to avoid intermediate array allocation
   */
  'e18e/prefer-array-from-map'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer .includes() over indexOf() comparisons for arrays and strings
   */
  'e18e/prefer-includes'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer Array.prototype.toReversed() over copying and reversing arrays
   */
  'e18e/prefer-array-to-reversed'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer Array.prototype.toSorted() over copying and sorting arrays
   */
  'e18e/prefer-array-to-sorted'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer Array.prototype.toSpliced() over copying and splicing arrays
   */
  'e18e/prefer-array-to-spliced'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer the exponentiation operator ** over Math.pow()
   */
  'e18e/prefer-exponentiation-operator'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer nullish coalescing operator (?? and ??=) over verbose null checks
   */
  'e18e/prefer-nullish-coalescing'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer Object.hasOwn() over Object.prototype.hasOwnProperty.call() and obj.hasOwnProperty()
   */
  'e18e/prefer-object-has-own'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer spread syntax over Array.concat(), Array.from(), Object.assign({}, ...), and Function.apply()
   */
  'e18e/prefer-spread-syntax'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer URL.canParse() over try-catch blocks for URL validation
   */
  'e18e/prefer-url-canparse'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer optimized alternatives to `indexOf()` equality checks
   */
  'e18e/no-indexof-equality'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer passing function and arguments directly to setTimeout/setInterval instead of wrapping in an arrow function or using bind
   */
  'e18e/prefer-timer-args'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer Date.now() over new Date().getTime() and +new Date()
   */
  'e18e/prefer-date-now'?: OxlintTypedRuleEntry<[]>;
  /**
   * prefer `RegExp.test()` over `String.match()` and `RegExp.exec()` when only checking for match existence
   */
  'e18e/prefer-regex-test'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer Array.some() over Array.find() and Array.filter().length checks when checking for element existence
   */
  'e18e/prefer-array-some'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer defining regular expressions at module scope to avoid re-compilation on every function call
   */
  'e18e/prefer-static-regex'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer inline equality checks over temporary object creation for simple comparisons
   */
  'e18e/prefer-inline-equality'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer String.fromCharCode() over String.fromCodePoint() for code points below 0x10000
   */
  'e18e/prefer-string-fromcharcode'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer String.prototype.{includes,startsWith,endsWith} over equivalent regex.test() calls
   */
  'e18e/prefer-includes-over-regex-test'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow `delete` on properties — V8 deoptimizes the object to dictionary mode
   */
  'e18e/no-delete-property'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow spreading the accumulator inside a `reduce` callback (O(N²) growth)
   */
  'e18e/no-spread-in-reduce'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer Array.prototype.flatMap() over .map(fn).flat() to avoid the intermediate array
   */
  'e18e/prefer-flatmap-over-map-flat'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer hoisting an `Intl.Collator` instance over calling localeCompare in a sort callback
   */
  'e18e/prefer-static-collator'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer `Map.prototype.getOrInsert()` over reading an entry with a default and writing it back
   */
  'e18e/prefer-get-or-insert'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer `charCodeAt()` over indexed string access for single-character comparisons inside loops
   */
  'e18e/prefer-charcode-at-in-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer `indexOf(needle)` and `slice(...)` over `split()[N]` when splitting a string into two pieces.
   */
  'e18e/prefer-slice-over-split-index'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer `{throwIfNoEntry: false}` over relying on a thrown error for missing fs entries from sync stat calls
   */
  'e18e/prefer-throw-if-no-entry'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow dependencies in favor of more performant or secure alternatives
   */
  'e18e/ban-dependencies'?: OxlintTypedRuleEntry<E18eBanDependencies>;
  /**
   * Transforms the negation of a conjunction !(A && B) into the equivalent !A || !B according to De Morgan’s law
   * @see https://github.com/azat-io/eslint-plugin-de-morgan/blob/main/docs/no-negated-conjunction.md
   */
  'de-morgan/no-negated-conjunction'?: OxlintTypedRuleEntry<[]>;
  /**
   * Transforms the negation of a disjunction !(A || B) into the equivalent !A && !B according to De Morgan’s law
   * @see https://github.com/azat-io/eslint-plugin-de-morgan/blob/main/docs/no-negated-disjunction.md
   */
  'de-morgan/no-negated-disjunction'?: OxlintTypedRuleEntry<DeMorganNoNegatedDisjunction>;
  /**
   * Enforce consistent Zod array style
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/array-style.md
   */
  'zod/array-style'?: OxlintTypedRuleEntry<ZodArrayStyle>;
  /**
   * Enforce consistent source from Zod imports
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/consistent-import-source.md
   */
  'zod/consistent-import-source'?: OxlintTypedRuleEntry<ZodConsistentImportSource>;
  /**
   * Enforce a consistent import style for Zod
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/consistent-import.md
   */
  'zod/consistent-import'?: OxlintTypedRuleEntry<ZodConsistentImport>;
  /**
   * Enforce consistent Zod object property key style
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/consistent-object-property-key-style.md
   */
  'zod/consistent-object-property-key-style'?: OxlintTypedRuleEntry<ZodConsistentObjectPropertyKeyStyle>;
  /**
   * Enforce consistent usage of Zod schema methods
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/consistent-object-schema-type.md
   */
  'zod/consistent-object-schema-type'?: OxlintTypedRuleEntry<ZodConsistentObjectSchemaType>;
  /**
   * Enforce a consistent naming convention for Zod schema variables
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/consistent-schema-var-name.md
   */
  'zod/consistent-schema-var-name'?: OxlintTypedRuleEntry<ZodConsistentSchemaVarName>;
  /**
   * Enforce consistent use of z.infer or z.output for schema type inference
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/consistent-schema-output-type-style.md
   */
  'zod/consistent-schema-output-type-style'?: OxlintTypedRuleEntry<ZodConsistentSchemaOutputTypeStyle>;
  /**
   * Disallow usage of `z.any()` in Zod schemas
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-any-schema.md
   */
  'zod/no-any-schema'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow `z.coerce.boolean()` because it treats any non-empty string as `true`.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-coerce-boolean.md
   */
  'zod/no-coerce-boolean'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow check combinations that can never match, are redundant, or do not apply to the schema type
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-conflicting-checks.md
   */
  'zod/no-conflicting-checks'?: OxlintTypedRuleEntry<ZodNoConflictingChecks>;
  /**
   * Disallow calling the same schema method more than once in a single chain
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-duplicate-schema-methods.md
   */
  'zod/no-duplicate-schema-methods'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow repeated members in `z.union()`, `z.discriminatedUnion()`, `z.enum()` and `z.literal()`
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-duplicate-union-members.md
   */
  'zod/no-duplicate-union-members'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow non-static values passed as arguments in a Zod schema expression
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-dynamic-schema-value.md
   */
  'zod/no-dynamic-schema-value'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow usage of `z.custom()` without arguments
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-empty-custom-schema.md
   */
  'zod/no-empty-custom-schema'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow constructing a Zod schema inside a function body
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-function-scoped-schema.md
   */
  'zod/no-function-scoped-schema'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow deprecated `z.nativeEnum()` in favor of `z.enum()`.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-native-enum.md
   */
  'zod/no-native-enum'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow deprecated `z.number().finite()`. In Zod 4+ number schemas do not allow infinite values by default, so it is a no-op.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-number-schema-with-finite.md
   */
  'zod/no-number-schema-with-finite'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow usage of `z.number().int()` as it is considered legacy
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-number-schema-with-int.md
   */
  'zod/no-number-schema-with-int'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow using deprecated `isFinite` on a Zod number schema; in v4+ it is always `true`.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-number-schema-with-is-finite.md
   */
  'zod/no-number-schema-with-is-finite'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow using deprecated `isInt` on a Zod number schema; check the `format` property instead.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-number-schema-with-is-int.md
   */
  'zod/no-number-schema-with-is-int'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow deprecated `z.number().safe()`. Use `z.int()`; `.safe()` is now identical to `.int()`.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-number-schema-with-safe.md
   */
  'zod/no-number-schema-with-safe'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow deprecated `z.number().step()`. Use `.multipleOf()` instead.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-number-schema-with-step.md
   */
  'zod/no-number-schema-with-step'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow using both `.optional()` and `.default()` on the same Zod schema
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-optional-and-default-together.md
   */
  'zod/no-optional-and-default-together'?: OxlintTypedRuleEntry<ZodNoOptionalAndDefaultTogether>;
  /**
   * Disallow deprecated `z.promise()` schemas.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-promise-schema.md
   */
  'zod/no-promise-schema'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow reshaping an object schema after a refinement, which throws at runtime
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-reshape-on-refined-object.md
   */
  'zod/no-reshape-on-refined-object'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow deprecated `.isNullable()` on a Zod schema; use `safeParse(null).success` instead.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-schema-with-is-nullable.md
   */
  'zod/no-schema-with-is-nullable'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow deprecated `.isOptional()` on a Zod schema; use `safeParse(undefined).success` instead.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-schema-with-is-optional.md
   */
  'zod/no-schema-with-is-optional'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow throwing errors directly inside Zod refine callbacks
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-throw-in-refine.md
   */
  'zod/no-throw-in-refine'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow transforms in z.record() key schemas, which can cause silent key mutations and data loss through key collisions
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-transform-in-record-key.md
   */
  'zod/no-transform-in-record-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow usage of `z.unknown()` in Zod schemas
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-unknown-schema.md
   */
  'zod/no-unknown-schema'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow `.readonly()` on schemas whose output is already immutable
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/no-unnecessary-readonly.md
   */
  'zod/no-unnecessary-readonly'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer `z.enum()` over `z.union()` when all members are string literals.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-enum-over-literal-union.md
   */
  'zod/prefer-enum-over-literal-union'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer `z.looseObject()` over `z.object().passthrough()` and `z.object().loose()`
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-loose-object.md
   */
  'zod/prefer-loose-object'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer `.size(n)` over `.min(n).max(n)` with the same value on a set or map schema
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-map-set-size-over-min-max.md
   */
  'zod/prefer-map-set-size-over-min-max'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce usage of `.meta()` over `.describe()`
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-meta.md
   */
  'zod/prefer-meta'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce `.meta()` as last method
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-meta-last.md
   */
  'zod/prefer-meta-last'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce `.nullish()` instead of combining `.optional()` and `.nullable()`
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-nullish.md
   */
  'zod/prefer-nullish'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer `z.strictObject()` over `z.object().strict()`
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-strict-object.md
   */
  'zod/prefer-strict-object'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer `.length(n)` over `.min(n).max(n)` with the same value on a string schema
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-string-length-over-min-max.md
   */
  'zod/prefer-string-length-over-min-max'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer top-level string format schemas over deprecated `z.string().<format>()` methods
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-top-level-string-formats.md
   */
  'zod/prefer-top-level-string-formats'?: OxlintTypedRuleEntry<ZodPreferTopLevelStringFormats>;
  /**
   * Enforce `z.string().trim()` to prevent accidental leading/trailing whitespace
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-string-schema-with-trim.md
   */
  'zod/prefer-string-schema-with-trim'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce `.trim()` is called before string length checks to ensure accurate validation
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-trim-before-string-length-checks.md
   */
  'zod/prefer-trim-before-string-length-checks'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer `z.tuple()` over a length-constrained `z.array()` so the length is preserved in the inferred type.
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-tuple-over-array-length.md
   */
  'zod/prefer-tuple-over-array-length'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer boolean validation when only the success of parsing is used
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/prefer-validate.md
   */
  'zod/prefer-validate'?: OxlintTypedRuleEntry<[]>;
  /**
   * Require type parameter on `.brand()` functions
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/require-brand-type-parameter.md
   */
  'zod/require-brand-type-parameter'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce that custom refinements include an error message
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/require-error-message.md
   */
  'zod/require-error-message'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce consistent style for error messages in Zod schema validation (using ESQuery patterns)
   * @see https://github.com/marcalexiei/eslint-zod/blob/HEAD/plugins/eslint-plugin-zod/docs/rules/schema-error-property-style.md
   */
  'zod/schema-error-property-style'?: OxlintTypedRuleEntry<ZodSchemaErrorPropertyStyle>;
  /**
   * Enforce sorted variable declarations.
   * @see https://perfectionist.dev/rules/sort-variable-declarations
   */
  'perfectionist/sort-variable-declarations'?: OxlintTypedRuleEntry<PerfectionistSortVariableDeclarations>;
  /**
   * Enforce sorted intersection types.
   * @see https://perfectionist.dev/rules/sort-intersection-types
   */
  'perfectionist/sort-intersection-types'?: OxlintTypedRuleEntry<PerfectionistSortIntersectionTypes>;
  /**
   * Enforce sorted import attributes.
   * @see https://perfectionist.dev/rules/sort-import-attributes
   */
  'perfectionist/sort-import-attributes'?: OxlintTypedRuleEntry<PerfectionistSortImportAttributes>;
  /**
   * Enforce sorted export attributes.
   * @see https://perfectionist.dev/rules/sort-export-attributes
   */
  'perfectionist/sort-export-attributes'?: OxlintTypedRuleEntry<PerfectionistSortExportAttributes>;
  /**
   * Enforce sorted heritage clauses.
   * @see https://perfectionist.dev/rules/sort-heritage-clauses
   */
  'perfectionist/sort-heritage-clauses'?: OxlintTypedRuleEntry<PerfectionistSortHeritageClauses>;
  /**
   * Enforce sorted arrays before include method.
   * @see https://perfectionist.dev/rules/sort-array-includes
   */
  'perfectionist/sort-array-includes'?: OxlintTypedRuleEntry<PerfectionistSortArrayIncludes>;
  /**
   * Enforce sorted named imports.
   * @see https://perfectionist.dev/rules/sort-named-imports
   */
  'perfectionist/sort-named-imports'?: OxlintTypedRuleEntry<PerfectionistSortNamedImports>;
  /**
   * Enforce sorted named exports.
   * @see https://perfectionist.dev/rules/sort-named-exports
   */
  'perfectionist/sort-named-exports'?: OxlintTypedRuleEntry<PerfectionistSortNamedExports>;
  /**
   * Enforce sorted object types.
   * @see https://perfectionist.dev/rules/sort-object-types
   */
  'perfectionist/sort-object-types'?: OxlintTypedRuleEntry<PerfectionistSortObjectTypes>;
  /**
   * Enforce sorted union types.
   * @see https://perfectionist.dev/rules/sort-union-types
   */
  'perfectionist/sort-union-types'?: OxlintTypedRuleEntry<PerfectionistSortUnionTypes>;
  /**
   * Enforce sorted switch cases.
   * @see https://perfectionist.dev/rules/sort-switch-case
   */
  'perfectionist/sort-switch-case'?: OxlintTypedRuleEntry<PerfectionistSortSwitchCase>;
  /**
   * Enforce sorted decorators.
   * @see https://perfectionist.dev/rules/sort-decorators
   */
  'perfectionist/sort-decorators'?: OxlintTypedRuleEntry<PerfectionistSortDecorators>;
  /**
   * Enforce sorted interface properties.
   * @see https://perfectionist.dev/rules/sort-interfaces
   */
  'perfectionist/sort-interfaces'?: OxlintTypedRuleEntry<PerfectionistSortInterfaces>;
  /**
   * Enforce sorted JSX props.
   * @see https://perfectionist.dev/rules/sort-jsx-props
   */
  'perfectionist/sort-jsx-props'?: OxlintTypedRuleEntry<PerfectionistSortJsxProps>;
  /**
   * Enforce sorted modules.
   * @see https://perfectionist.dev/rules/sort-modules
   */
  'perfectionist/sort-modules'?: OxlintTypedRuleEntry<PerfectionistSortModules>;
  /**
   * Enforce sorted classes.
   * @see https://perfectionist.dev/rules/sort-classes
   */
  'perfectionist/sort-classes'?: OxlintTypedRuleEntry<PerfectionistSortClasses>;
  /**
   * Enforce sorted imports.
   * @see https://perfectionist.dev/rules/sort-imports
   */
  'perfectionist/sort-imports'?: OxlintTypedRuleEntry<PerfectionistSortImports>;
  /**
   * Enforce sorted exports.
   * @see https://perfectionist.dev/rules/sort-exports
   */
  'perfectionist/sort-exports'?: OxlintTypedRuleEntry<PerfectionistSortExports>;
  /**
   * Enforce sorted objects.
   * @see https://perfectionist.dev/rules/sort-objects
   */
  'perfectionist/sort-objects'?: OxlintTypedRuleEntry<PerfectionistSortObjects>;
  /**
   * Enforce sorted TypeScript enums.
   * @see https://perfectionist.dev/rules/sort-enums
   */
  'perfectionist/sort-enums'?: OxlintTypedRuleEntry<PerfectionistSortEnums>;
  /**
   * Enforce sorted sets.
   * @see https://perfectionist.dev/rules/sort-sets
   */
  'perfectionist/sort-sets'?: OxlintTypedRuleEntry<PerfectionistSortSets>;
  /**
   * Enforce sorted Map elements.
   * @see https://perfectionist.dev/rules/sort-maps
   */
  'perfectionist/sort-maps'?: OxlintTypedRuleEntry<PerfectionistSortMaps>;
  /**
   * Enforce sorted constructor parameters.
   * @see https://perfectionist.dev/rules/sort-constructor-parameters
   */
  'perfectionist/sort-constructor-parameters'?: OxlintTypedRuleEntry<PerfectionistSortConstructorParameters>;
  /**
   * Enforce sorted arrays.
   * @see https://perfectionist.dev/rules/sort-arrays
   */
  'perfectionist/sort-arrays'?: OxlintTypedRuleEntry<PerfectionistSortArrays>;
  /**
   * Executable SVG exposure
   * @see https://react.doctor/docs/rules/react-doctor/active-static-asset
   */
  'react-doctor/active-static-asset'?: OxlintTypedRuleEntry<[]>;
  /**
   * Activity wraps an effect-heavy subtree
   * @see https://react.doctor/docs/rules/react-doctor/activity-wraps-effect-heavy-subtree
   */
  'react-doctor/activity-wraps-effect-heavy-subtree'?: OxlintTypedRuleEntry<[]>;
  /**
   * Listener re-subscribes on every handler change
   * @see https://react.doctor/docs/rules/react-doctor/advanced-event-handler-refs
   */
  'react-doctor/advanced-event-handler-refs'?: OxlintTypedRuleEntry<[]>;
  /**
   * Agent tool exposes dangerous capability
   * @see https://react.doctor/docs/rules/react-doctor/agent-tool-capability-risk
   */
  'react-doctor/agent-tool-capability-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Image missing alt text
   * @see https://react.doctor/docs/rules/react-doctor/alt-text
   */
  'react-doctor/alt-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ambiguous link text
   * @see https://react.doctor/docs/rules/react-doctor/anchor-ambiguous-text
   */
  'react-doctor/anchor-ambiguous-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Anchor has no content
   * @see https://react.doctor/docs/rules/react-doctor/anchor-has-content
   */
  'react-doctor/anchor-has-content'?: OxlintTypedRuleEntry<[]>;
  /**
   * Anchor used as a button
   * @see https://react.doctor/docs/rules/react-doctor/anchor-is-valid
   */
  'react-doctor/anchor-is-valid'?: OxlintTypedRuleEntry<[]>;
  /**
   * Fragment link target is missing
   * @see https://react.doctor/docs/rules/react-doctor/anchor-target-exists
   */
  'react-doctor/anchor-target-exists'?: OxlintTypedRuleEntry<[]>;
  /**
   * aria-activedescendant missing tabindex
   * @see https://react.doctor/docs/rules/react-doctor/aria-activedescendant-has-tabindex
   */
  'react-doctor/aria-activedescendant-has-tabindex'?: OxlintTypedRuleEntry<[]>;
  /**
   * Braille-only accessible description
   * @see https://react.doctor/docs/rules/react-doctor/aria-braille-equivalent
   */
  'react-doctor/aria-braille-equivalent'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid ARIA attribute
   * @see https://react.doctor/docs/rules/react-doctor/aria-props
   */
  'react-doctor/aria-props'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid ARIA attribute value
   * @see https://react.doctor/docs/rules/react-doctor/aria-proptypes
   */
  'react-doctor/aria-proptypes'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid ARIA role
   * @see https://react.doctor/docs/rules/react-doctor/aria-role
   */
  'react-doctor/aria-role'?: OxlintTypedRuleEntry<[]>;
  /**
   * ARIA on unsupported element
   * @see https://react.doctor/docs/rules/react-doctor/aria-unsupported-elements
   */
  'react-doctor/aria-unsupported-elements'?: OxlintTypedRuleEntry<[]>;
  /**
   * BaaS authority map shipped in browser artifact
   * @see https://react.doctor/docs/rules/react-doctor/artifact-baas-authority-surface
   */
  'react-doctor/artifact-baas-authority-surface'?: OxlintTypedRuleEntry<[]>;
  /**
   * Server env leaked to browser artifact
   * @see https://react.doctor/docs/rules/react-doctor/artifact-env-leak
   */
  'react-doctor/artifact-env-leak'?: OxlintTypedRuleEntry<[]>;
  /**
   * Secret shipped in browser artifact
   * @see https://react.doctor/docs/rules/react-doctor/artifact-secret-leak
   */
  'react-doctor/artifact-secret-leak'?: OxlintTypedRuleEntry<[]>;
  /**
   * await inside a loop
   * @see https://react.doctor/docs/rules/react-doctor/async-await-in-loop
   */
  'react-doctor/async-await-in-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * await before an early-return guard
   * @see https://react.doctor/docs/rules/react-doctor/async-defer-await
   */
  'react-doctor/async-defer-await'?: OxlintTypedRuleEntry<[]>;
  /**
   * Independent awaits run sequentially
   * @see https://react.doctor/docs/rules/react-doctor/async-parallel
   */
  'react-doctor/async-parallel'?: OxlintTypedRuleEntry<[]>;
  /**
   * Auth token in web storage
   * @see https://react.doctor/docs/rules/react-doctor/auth-token-in-web-storage
   */
  'react-doctor/auth-token-in-web-storage'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid autocomplete value
   * @see https://react.doctor/docs/rules/react-doctor/autocomplete-valid
   */
  'react-doctor/autocomplete-valid'?: OxlintTypedRuleEntry<[]>;
  /**
   * Base UI dialog popup without a title
   * @see https://react.doctor/docs/rules/react-doctor/base-ui-dialog-popup-requires-title
   */
  'react-doctor/base-ui-dialog-popup-requires-title'?: OxlintTypedRuleEntry<[]>;
  /**
   * Base UI field control without a label
   * @see https://react.doctor/docs/rules/react-doctor/base-ui-field-requires-label
   */
  'react-doctor/base-ui-field-requires-label'?: OxlintTypedRuleEntry<[]>;
  /**
   * Base UI tab is outside Tabs.List
   * @see https://react.doctor/docs/rules/react-doctor/base-ui-tabs-tab-requires-list
   */
  'react-doctor/base-ui-tabs-tab-requires-list'?: OxlintTypedRuleEntry<[]>;
  /**
   * Build pipeline runs code near secrets
   * @see https://react.doctor/docs/rules/react-doctor/build-pipeline-secret-boundary
   */
  'react-doctor/build-pipeline-secret-boundary'?: OxlintTypedRuleEntry<[]>;
  /**
   * Button missing explicit type
   * @see https://react.doctor/docs/rules/react-doctor/button-has-type
   */
  'react-doctor/button-has-type'?: OxlintTypedRuleEntry<[]>;
  /**
   * Checked input without onChange
   * @see https://react.doctor/docs/rules/react-doctor/checked-requires-onchange-or-readonly
   */
  'react-doctor/checked-requires-onchange-or-readonly'?: OxlintTypedRuleEntry<[]>;
  /**
   * Runtime import cycle
   * @see https://react.doctor/docs/rules/react-doctor/circular-dependency
   */
  'react-doctor/circular-dependency'?: OxlintTypedRuleEntry<[]>;
  /**
   * Class component acquires a resource with no teardown
   * @see https://react.doctor/docs/rules/react-doctor/class-component-missing-component-will-unmount-teardown
   */
  'react-doctor/class-component-missing-component-will-unmount-teardown'?: OxlintTypedRuleEntry<[]>;
  /**
   * Click handler missing keyboard handler
   * @see https://react.doctor/docs/rules/react-doctor/click-events-have-key-events
   */
  'react-doctor/click-events-have-key-events'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redirect or frame boundary risk
   * @see https://react.doctor/docs/rules/react-doctor/clickjacking-redirect-risk
   */
  'react-doctor/clickjacking-redirect-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unversioned localStorage key
   * @see https://react.doctor/docs/rules/react-doctor/client-localstorage-no-version
   */
  'react-doctor/client-localstorage-no-version'?: OxlintTypedRuleEntry<[]>;
  /**
   * Non-passive scroll listener
   * @see https://react.doctor/docs/rules/react-doctor/client-passive-event-listeners
   */
  'react-doctor/client-passive-event-listeners'?: OxlintTypedRuleEntry<[]>;
  /**
   * Command execution uses caller-shaped input
   * @see https://react.doctor/docs/rules/react-doctor/command-execution-input-risk
   */
  'react-doctor/command-execution-input-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Context value from an unmemoized local literal
   * @see https://react.doctor/docs/rules/react-doctor/context-provider-value-from-unmemoized-local-literal
   */
  'react-doctor/context-provider-value-from-unmemoized-local-literal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Control missing accessible label
   * @see https://react.doctor/docs/rules/react-doctor/control-has-associated-label
   */
  'react-doctor/control-has-associated-label'?: OxlintTypedRuleEntry<[]>;
  /**
   * Broad cookie or credentialed CORS trust
   * @see https://react.doctor/docs/rules/react-doctor/cors-cookie-trust-risk
   */
  'react-doctor/cors-cookie-trust-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * HTML injection sink with dynamic content
   * @see https://react.doctor/docs/rules/react-doctor/dangerous-html-sink
   */
  'react-doctor/dangerous-html-sink'?: OxlintTypedRuleEntry<[]>;
  /**
   * Data table has no accessible name
   * @see https://react.doctor/docs/rules/react-doctor/data-table-requires-accessible-name
   */
  'react-doctor/data-table-requires-accessible-name'?: OxlintTypedRuleEntry<[]>;
  /**
   * Memoized debounce never cancelled on unmount
   * @see https://react.doctor/docs/rules/react-doctor/debounce-no-cleanup
   */
  'react-doctor/debounce-no-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Em dash in JSX text
   * @see https://react.doctor/docs/rules/react-doctor/design-no-em-dash-in-jsx-text
   */
  'react-doctor/design-no-em-dash-in-jsx-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redundant padding axes
   * @see https://react.doctor/docs/rules/react-doctor/design-no-redundant-padding-axes
   */
  'react-doctor/design-no-redundant-padding-axes'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redundant width and height axes
   * @see https://react.doctor/docs/rules/react-doctor/design-no-redundant-size-axes
   */
  'react-doctor/design-no-redundant-size-axes'?: OxlintTypedRuleEntry<[]>;
  /**
   * space-* utility on flex children
   * @see https://react.doctor/docs/rules/react-doctor/design-no-space-on-flex-children
   */
  'react-doctor/design-no-space-on-flex-children'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three dots instead of ellipsis
   * @see https://react.doctor/docs/rules/react-doctor/design-no-three-period-ellipsis
   */
  'react-doctor/design-no-three-period-ellipsis'?: OxlintTypedRuleEntry<[]>;
  /**
   * Vague button label
   * @see https://react.doctor/docs/rules/react-doctor/design-no-vague-button-label
   */
  'react-doctor/design-no-vague-button-label'?: OxlintTypedRuleEntry<[]>;
  /**
   * Details disclosure has no explicit summary
   * @see https://react.doctor/docs/rules/react-doctor/details-requires-summary
   */
  'react-doctor/details-requires-summary'?: OxlintTypedRuleEntry<[]>;
  /**
   * Dialog without accessible name
   * @see https://react.doctor/docs/rules/react-doctor/dialog-has-accessible-name
   */
  'react-doctor/dialog-has-accessible-name'?: OxlintTypedRuleEntry<[]>;
  /**
   * Component missing display name
   * @see https://react.doctor/docs/rules/react-doctor/display-name
   */
  'react-doctor/display-name'?: OxlintTypedRuleEntry<[]>;
  /**
   * Duplicated JSX structure
   * @see https://react.doctor/docs/rules/react-doctor/duplicate-jsx-subtree
   */
  'react-doctor/duplicate-jsx-subtree'?: OxlintTypedRuleEntry<[]>;
  /**
   * Effect cleanup does not match its event listener
   * @see https://react.doctor/docs/rules/react-doctor/effect-listener-cleanup-mismatch
   */
  'react-doctor/effect-listener-cleanup-mismatch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Effect cleanup removes the wrong listener reference
   * @see https://react.doctor/docs/rules/react-doctor/effect-listener-cleanup-reference-mismatch
   */
  'react-doctor/effect-listener-cleanup-reference-mismatch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Effect subscription or timer never cleaned up
   * @see https://react.doctor/docs/rules/react-doctor/effect-needs-cleanup
   */
  'react-doctor/effect-needs-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Observer created in an effect never disconnected
   * @see https://react.doctor/docs/rules/react-doctor/effect-observer-needs-disconnect
   */
  'react-doctor/effect-observer-needs-disconnect'?: OxlintTypedRuleEntry<[]>;
  /**
   * requestAnimationFrame loop never cancelled
   * @see https://react.doctor/docs/rules/react-doctor/effect-raf-loop-needs-cancel
   */
  'react-doctor/effect-raf-loop-needs-cancel'?: OxlintTypedRuleEntry<[]>;
  /**
   * removeEventListener called with a fresh inline handler
   * @see https://react.doctor/docs/rules/react-doctor/effect-remove-listener-inline-handler
   */
  'react-doctor/effect-remove-listener-inline-handler'?: OxlintTypedRuleEntry<[]>;
  /**
   * Table header has no accessible text
   * @see https://react.doctor/docs/rules/react-doctor/empty-table-header
   */
  'react-doctor/empty-table-header'?: OxlintTypedRuleEntry<[]>;
  /**
   * Missing effect dependencies
   * @see https://react.doctor/docs/rules/react-doctor/exhaustive-deps
   */
  'react-doctor/exhaustive-deps'?: OxlintTypedRuleEntry<[]>;
  /**
   * Non-inlinable process.env access (Expo)
   * @see https://react.doctor/docs/rules/react-doctor/expo-no-non-inlined-env
   */
  'react-doctor/expo-no-non-inlined-env'?: OxlintTypedRuleEntry<[]>;
  /**
   * Fieldset group has no legend
   * @see https://react.doctor/docs/rules/react-doctor/fieldset-requires-legend
   */
  'react-doctor/fieldset-requires-legend'?: OxlintTypedRuleEntry<[]>;
  /**
   * Client writes authorization field
   * @see https://react.doctor/docs/rules/react-doctor/firebase-client-owned-authz-field
   */
  'react-doctor/firebase-client-owned-authz-field'?: OxlintTypedRuleEntry<[]>;
  /**
   * Permissive Firebase security rule
   * @see https://react.doctor/docs/rules/react-doctor/firebase-permissive-rules
   */
  'react-doctor/firebase-permissive-rules'?: OxlintTypedRuleEntry<[]>;
  /**
   * Firestore query filter used as authorization
   * @see https://react.doctor/docs/rules/react-doctor/firebase-query-filter-as-auth
   */
  'react-doctor/firebase-query-filter-as-auth'?: OxlintTypedRuleEntry<[]>;
  /**
   * Blocked component prop bypasses API contract
   * @see https://react.doctor/docs/rules/react-doctor/forbid-component-props
   */
  'react-doctor/forbid-component-props'?: OxlintTypedRuleEntry<[]>;
  /**
   * Blocked DOM prop bypasses project contract
   * @see https://react.doctor/docs/rules/react-doctor/forbid-dom-props
   */
  'react-doctor/forbid-dom-props'?: OxlintTypedRuleEntry<[]>;
  /**
   * Blocked element bypasses approved UI primitives
   * @see https://react.doctor/docs/rules/react-doctor/forbid-elements
   */
  'react-doctor/forbid-elements'?: OxlintTypedRuleEntry<[]>;
  /**
   * Form control is omitted from named submission data
   * @see https://react.doctor/docs/rules/react-doctor/form-control-requires-name
   */
  'react-doctor/form-control-requires-name'?: OxlintTypedRuleEntry<[]>;
  /**
   * forwardRef without ref parameter
   * @see https://react.doctor/docs/rules/react-doctor/forward-ref-uses-ref
   */
  'react-doctor/forward-ref-uses-ref'?: OxlintTypedRuleEntry<[]>;
  /**
   * setState in effect through a helper
   * @see https://react.doctor/docs/rules/react-doctor/forwarded-set-state-in-effect
   */
  'react-doctor/forwarded-set-state-in-effect'?: OxlintTypedRuleEntry<[]>;
  /**
   * Git provider URL built from interpolation
   * @see https://react.doctor/docs/rules/react-doctor/git-provider-url-injection-risk
   */
  'react-doctor/git-provider-url-injection-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Heading has no content
   * @see https://react.doctor/docs/rules/react-doctor/heading-has-content
   */
  'react-doctor/heading-has-content'?: OxlintTypedRuleEntry<[]>;
  /**
   * Hook import alias disables hook lint checks
   * @see https://react.doctor/docs/rules/react-doctor/hook-import-rename-loses-use-prefix
   */
  'react-doctor/hook-import-rename-loses-use-prefix'?: OxlintTypedRuleEntry<[]>;
  /**
   * useState not destructured
   * @see https://react.doctor/docs/rules/react-doctor/hook-use-state
   */
  'react-doctor/hook-use-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * NaN in a hook dependency array
   * @see https://react.doctor/docs/rules/react-doctor/hooks-no-nan-in-deps
   */
  'react-doctor/hooks-no-nan-in-deps'?: OxlintTypedRuleEntry<[]>;
  /**
   * html element missing lang
   * @see https://react.doctor/docs/rules/react-doctor/html-has-lang
   */
  'react-doctor/html-has-lang'?: OxlintTypedRuleEntry<[]>;
  /**
   * Label wraps multiple native controls
   * @see https://react.doctor/docs/rules/react-doctor/html-label-has-single-control
   */
  'react-doctor/html-label-has-single-control'?: OxlintTypedRuleEntry<[]>;
  /**
   * Block element inside a paragraph
   * @see https://react.doctor/docs/rules/react-doctor/html-no-invalid-paragraph-child
   */
  'react-doctor/html-no-invalid-paragraph-child'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid table element nesting
   * @see https://react.doctor/docs/rules/react-doctor/html-no-invalid-table-nesting
   */
  'react-doctor/html-no-invalid-table-nesting'?: OxlintTypedRuleEntry<[]>;
  /**
   * Form nested inside another form
   * @see https://react.doctor/docs/rules/react-doctor/html-no-nested-form
   */
  'react-doctor/html-no-nested-form'?: OxlintTypedRuleEntry<[]>;
  /**
   * Interactive control contains another focusable control
   * @see https://react.doctor/docs/rules/react-doctor/html-no-nested-interactive
   */
  'react-doctor/html-no-nested-interactive'?: OxlintTypedRuleEntry<[]>;
  /**
   * Conflicting document language declarations
   * @see https://react.doctor/docs/rules/react-doctor/html-xml-lang-mismatch
   */
  'react-doctor/html-xml-lang-mismatch'?: OxlintTypedRuleEntry<[]>;
  /**
   * iframe missing title
   * @see https://react.doctor/docs/rules/react-doctor/iframe-has-title
   */
  'react-doctor/iframe-has-title'?: OxlintTypedRuleEntry<[]>;
  /**
   * iframe sandbox configuration needs review
   * @see https://react.doctor/docs/rules/react-doctor/iframe-missing-sandbox
   */
  'react-doctor/iframe-missing-sandbox'?: OxlintTypedRuleEntry<[]>;
  /**
   * Frame title is duplicated
   * @see https://react.doctor/docs/rules/react-doctor/iframe-title-unique
   */
  'react-doctor/iframe-title-unique'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redundant words in image alt
   * @see https://react.doctor/docs/rules/react-doctor/img-redundant-alt
   */
  'react-doctor/img-redundant-alt'?: OxlintTypedRuleEntry<[]>;
  /**
   * Imported metadata reaches code execution
   * @see https://react.doctor/docs/rules/react-doctor/import-metadata-execution-risk
   */
  'react-doctor/import-metadata-execution-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ctrl-C handler is unreachable
   * @see https://react.doctor/docs/rules/react-doctor/ink-ctrl-c-handler-requires-exit-option
   */
  'react-doctor/ink-ctrl-c-handler-requires-exit-option'?: OxlintTypedRuleEntry<[]>;
  /**
   * Retired: Ink Newline placement
   * @see https://react.doctor/docs/rules/react-doctor/ink-newline-inside-text
   */
  'react-doctor/ink-newline-inside-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Process exits before Ink cleanup
   * @see https://react.doctor/docs/rules/react-doctor/ink-no-bare-process-exit
   */
  'react-doctor/ink-no-bare-process-exit'?: OxlintTypedRuleEntry<[]>;
  /**
   * Raw mode changed during render
   * @see https://react.doctor/docs/rules/react-doctor/ink-no-direct-raw-mode
   */
  'react-doctor/ink-no-direct-raw-mode'?: OxlintTypedRuleEntry<[]>;
  /**
   * DOM element used in an Ink tree
   * @see https://react.doctor/docs/rules/react-doctor/ink-no-dom-host-elements
   */
  'react-doctor/ink-no-dom-host-elements'?: OxlintTypedRuleEntry<[]>;
  /**
   * DOM router used in an Ink tree
   * @see https://react.doctor/docs/rules/react-doctor/ink-no-dom-router
   */
  'react-doctor/ink-no-dom-router'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ink focus changed during render
   * @see https://react.doctor/docs/rules/react-doctor/ink-no-focus-in-render
   */
  'react-doctor/ink-no-focus-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Layout component nested in Ink Text
   * @see https://react.doctor/docs/rules/react-doctor/ink-no-layout-inside-text
   */
  'react-doctor/ink-no-layout-inside-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inert input hook used during string rendering
   * @see https://react.doctor/docs/rules/react-doctor/ink-no-live-hooks-in-render-to-string
   */
  'react-doctor/ink-no-live-hooks-in-render-to-string'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ink element measured during render
   * @see https://react.doctor/docs/rules/react-doctor/ink-no-measure-element-in-render
   */
  'react-doctor/ink-no-measure-element-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Multiple unconditional Static regions in one render root
   * @see https://react.doctor/docs/rules/react-doctor/ink-no-multiple-static
   */
  'react-doctor/ink-no-multiple-static'?: OxlintTypedRuleEntry<[]>;
  /**
   * Raw text outside Ink Text
   * @see https://react.doctor/docs/rules/react-doctor/ink-no-raw-text
   */
  'react-doctor/ink-no-raw-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ink render reused before unmount
   * @see https://react.doctor/docs/rules/react-doctor/ink-no-repeated-render
   */
  'react-doctor/ink-no-repeated-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Animation loop implemented with setInterval
   * @see https://react.doctor/docs/rules/react-doctor/ink-prefer-use-animation
   */
  'react-doctor/ink-prefer-use-animation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Paste interpreted through useInput
   * @see https://react.doctor/docs/rules/react-doctor/ink-prefer-use-paste
   */
  'react-doctor/ink-prefer-use-paste'?: OxlintTypedRuleEntry<[]>;
  /**
   * Static receives a non-append-only collection
   * @see https://react.doctor/docs/rules/react-doctor/ink-static-is-append-only
   */
  'react-doctor/ink-static-is-append-only'?: OxlintTypedRuleEntry<[]>;
  /**
   * Static item root missing a key
   * @see https://react.doctor/docs/rules/react-doctor/ink-static-requires-key
   */
  'react-doctor/ink-static-requires-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * Retired: Ink Suspense rendering mode
   * @see https://react.doctor/docs/rules/react-doctor/ink-suspense-requires-concurrent
   */
  'react-doctor/ink-suspense-requires-concurrent'?: OxlintTypedRuleEntry<[]>;
  /**
   * Terminal dimensions read non-reactively
   * @see https://react.doctor/docs/rules/react-doctor/ink-use-reactive-window-size
   */
  'react-doctor/ink-use-reactive-window-size'?: OxlintTypedRuleEntry<[]>;
  /**
   * String length used as terminal column width
   * @see https://react.doctor/docs/rules/react-doctor/ink-use-string-width-for-cursor
   */
  'react-doctor/ink-use-string-width-for-cursor'?: OxlintTypedRuleEntry<[]>;
  /**
   * Interactive child process bypasses Ink suspension
   * @see https://react.doctor/docs/rules/react-doctor/ink-use-suspend-terminal
   */
  'react-doctor/ink-use-suspend-terminal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid Ink accessibility semantics
   * @see https://react.doctor/docs/rules/react-doctor/ink-valid-aria-semantics
   */
  'react-doctor/ink-valid-aria-semantics'?: OxlintTypedRuleEntry<[]>;
  /**
   * Weak cryptography in security context
   * @see https://react.doctor/docs/rules/react-doctor/insecure-crypto-risk
   */
  'react-doctor/insecure-crypto-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Auth cookie missing HttpOnly protection
   * @see https://react.doctor/docs/rules/react-doctor/insecure-session-cookie
   */
  'react-doctor/insecure-session-cookie'?: OxlintTypedRuleEntry<[]>;
  /**
   * Interactive element not focusable
   * @see https://react.doctor/docs/rules/react-doctor/interactive-supports-focus
   */
  'react-doctor/interactive-supports-focus'?: OxlintTypedRuleEntry<[]>;
  /**
   * Derived atom returns fresh object
   * @see https://react.doctor/docs/rules/react-doctor/jotai-derived-atom-returns-fresh-object
   */
  'react-doctor/jotai-derived-atom-returns-fresh-object'?: OxlintTypedRuleEntry<[]>;
  /**
   * selectAtom called during render
   * @see https://react.doctor/docs/rules/react-doctor/jotai-select-atom-in-render-body
   */
  'react-doctor/jotai-select-atom-in-render-body'?: OxlintTypedRuleEntry<[]>;
  /**
   * Subscribing to raw query atom
   * @see https://react.doctor/docs/rules/react-doctor/jotai-tq-use-raw-query-atom
   */
  'react-doctor/jotai-tq-use-raw-query-atom'?: OxlintTypedRuleEntry<[]>;
  /**
   * Async reduce drops its accumulator
   * @see https://react.doctor/docs/rules/react-doctor/js-async-reduce-without-awaited-acc
   */
  'react-doctor/js-async-reduce-without-awaited-acc'?: OxlintTypedRuleEntry<[]>;
  /**
   * Repeated inline style writes
   * @see https://react.doctor/docs/rules/react-doctor/js-batch-dom-css
   */
  'react-doctor/js-batch-dom-css'?: OxlintTypedRuleEntry<[]>;
  /**
   * Repeated property access in a loop
   * @see https://react.doctor/docs/rules/react-doctor/js-cache-property-access
   */
  'react-doctor/js-cache-property-access'?: OxlintTypedRuleEntry<[]>;
  /**
   * Repeated localStorage reads
   * @see https://react.doctor/docs/rules/react-doctor/js-cache-storage
   */
  'react-doctor/js-cache-storage'?: OxlintTypedRuleEntry<[]>;
  /**
   * Chained array iterations
   * @see https://react.doctor/docs/rules/react-doctor/js-combine-iterations
   */
  'react-doctor/js-combine-iterations'?: OxlintTypedRuleEntry<[]>;
  /**
   * Deeply nested if statements
   * @see https://react.doctor/docs/rules/react-doctor/js-early-exit
   */
  'react-doctor/js-early-exit'?: OxlintTypedRuleEntry<[]>;
  /**
   * .map().filter(Boolean) loops twice
   * @see https://react.doctor/docs/rules/react-doctor/js-flatmap-filter
   */
  'react-doctor/js-flatmap-filter'?: OxlintTypedRuleEntry<[]>;
  /**
   * Intl formatter rebuilt each call
   * @see https://react.doctor/docs/rules/react-doctor/js-hoist-intl
   */
  'react-doctor/js-hoist-intl'?: OxlintTypedRuleEntry<[]>;
  /**
   * RegExp built inside a loop
   * @see https://react.doctor/docs/rules/react-doctor/js-hoist-regexp
   */
  'react-doctor/js-hoist-regexp'?: OxlintTypedRuleEntry<[]>;
  /**
   * array.find() inside a loop
   * @see https://react.doctor/docs/rules/react-doctor/js-index-maps
   */
  'react-doctor/js-index-maps'?: OxlintTypedRuleEntry<[]>;
  /**
   * Array compare without length check
   * @see https://react.doctor/docs/rules/react-doctor/js-length-check-first
   */
  'react-doctor/js-length-check-first'?: OxlintTypedRuleEntry<[]>;
  /**
   * sort() to find min or max
   * @see https://react.doctor/docs/rules/react-doctor/js-min-max-loop
   */
  'react-doctor/js-min-max-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Array lookup inside a loop
   * @see https://react.doctor/docs/rules/react-doctor/js-set-map-lookups
   */
  'react-doctor/js-set-map-lookups'?: OxlintTypedRuleEntry<[]>;
  /**
   * Spread copy before sort()
   * @see https://react.doctor/docs/rules/react-doctor/js-tosorted-immutable
   */
  'react-doctor/js-tosorted-immutable'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inconsistent boolean prop notation
   * @see https://react.doctor/docs/rules/react-doctor/jsx-boolean-value
   */
  'react-doctor/jsx-boolean-value'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unnecessary curly braces in JSX
   * @see https://react.doctor/docs/rules/react-doctor/jsx-curly-brace-presence
   */
  'react-doctor/jsx-curly-brace-presence'?: OxlintTypedRuleEntry<[]>;
  /**
   * JSX in disallowed file extension
   * @see https://react.doctor/docs/rules/react-doctor/jsx-filename-extension
   */
  'react-doctor/jsx-filename-extension'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inconsistent fragment syntax
   * @see https://react.doctor/docs/rules/react-doctor/jsx-fragments
   */
  'react-doctor/jsx-fragments'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inconsistent event handler names
   * @see https://react.doctor/docs/rules/react-doctor/jsx-handler-names
   */
  'react-doctor/jsx-handler-names'?: OxlintTypedRuleEntry<[]>;
  /**
   * Missing key in list
   * @see https://react.doctor/docs/rules/react-doctor/jsx-key
   */
  'react-doctor/jsx-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * JSX nested too deeply
   * @see https://react.doctor/docs/rules/react-doctor/jsx-max-depth
   */
  'react-doctor/jsx-max-depth'?: OxlintTypedRuleEntry<[]>;
  /**
   * Comment rendered as JSX text
   * @see https://react.doctor/docs/rules/react-doctor/jsx-no-comment-textnodes
   */
  'react-doctor/jsx-no-comment-textnodes'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unstable context provider value
   * @see https://react.doctor/docs/rules/react-doctor/jsx-no-constructed-context-values
   */
  'react-doctor/jsx-no-constructed-context-values'?: OxlintTypedRuleEntry<[]>;
  /**
   * Duplicate props on element
   * @see https://react.doctor/docs/rules/react-doctor/jsx-no-duplicate-props
   */
  'react-doctor/jsx-no-duplicate-props'?: OxlintTypedRuleEntry<[]>;
  /**
   * JSX element passed as a prop
   * @see https://react.doctor/docs/rules/react-doctor/jsx-no-jsx-as-prop
   */
  'react-doctor/jsx-no-jsx-as-prop'?: OxlintTypedRuleEntry<[]>;
  /**
   * New array passed as a prop
   * @see https://react.doctor/docs/rules/react-doctor/jsx-no-new-array-as-prop
   */
  'react-doctor/jsx-no-new-array-as-prop'?: OxlintTypedRuleEntry<[]>;
  /**
   * New function passed as a prop
   * @see https://react.doctor/docs/rules/react-doctor/jsx-no-new-function-as-prop
   */
  'react-doctor/jsx-no-new-function-as-prop'?: OxlintTypedRuleEntry<[]>;
  /**
   * New object passed as a prop
   * @see https://react.doctor/docs/rules/react-doctor/jsx-no-new-object-as-prop
   */
  'react-doctor/jsx-no-new-object-as-prop'?: OxlintTypedRuleEntry<[]>;
  /**
   * javascript: URL in JSX
   * @see https://react.doctor/docs/rules/react-doctor/jsx-no-script-url
   */
  'react-doctor/jsx-no-script-url'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unsafe target=_blank link
   * @see https://react.doctor/docs/rules/react-doctor/jsx-no-target-blank
   */
  'react-doctor/jsx-no-target-blank'?: OxlintTypedRuleEntry<[]>;
  /**
   * Undefined JSX component
   * @see https://react.doctor/docs/rules/react-doctor/jsx-no-undef
   */
  'react-doctor/jsx-no-undef'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unnecessary React fragment
   * @see https://react.doctor/docs/rules/react-doctor/jsx-no-useless-fragment
   */
  'react-doctor/jsx-no-useless-fragment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Numeric && renders a stray 0
   * @see https://react.doctor/docs/rules/react-doctor/jsx-numeric-and-leaked-render
   */
  'react-doctor/jsx-numeric-and-leaked-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Component name not PascalCase
   * @see https://react.doctor/docs/rules/react-doctor/jsx-pascal-case
   */
  'react-doctor/jsx-pascal-case'?: OxlintTypedRuleEntry<[]>;
  /**
   * Same prop spread multiple times
   * @see https://react.doctor/docs/rules/react-doctor/jsx-props-no-spread-multi
   */
  'react-doctor/jsx-props-no-spread-multi'?: OxlintTypedRuleEntry<[]>;
  /**
   * Props spread onto element
   * @see https://react.doctor/docs/rules/react-doctor/jsx-props-no-spreading
   */
  'react-doctor/jsx-props-no-spreading'?: OxlintTypedRuleEntry<[]>;
  /**
   * JWT verified with the 'none' algorithm
   * @see https://react.doctor/docs/rules/react-doctor/jwt-insecure-verification
   */
  'react-doctor/jwt-insecure-verification'?: OxlintTypedRuleEntry<[]>;
  /**
   * Long-lived key material in repository
   * @see https://react.doctor/docs/rules/react-doctor/key-lifecycle-risk
   */
  'react-doctor/key-lifecycle-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Label missing associated control
   * @see https://react.doctor/docs/rules/react-doctor/label-has-associated-control
   */
  'react-doctor/label-has-associated-control'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid lang attribute value
   * @see https://react.doctor/docs/rules/react-doctor/lang
   */
  'react-doctor/lang'?: OxlintTypedRuleEntry<[]>;
  /**
   * Loading state removes its initiating action
   * @see https://react.doctor/docs/rules/react-doctor/loading-action-preserves-trigger
   */
  'react-doctor/loading-action-preserves-trigger'?: OxlintTypedRuleEntry<[]>;
  /**
   * Weak localhost native bridge boundary
   * @see https://react.doctor/docs/rules/react-doctor/local-rpc-native-bridge-risk
   */
  'react-doctor/local-rpc-native-bridge-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * MCP tool exposes dangerous capability
   * @see https://react.doctor/docs/rules/react-doctor/mcp-tool-capability-risk
   */
  'react-doctor/mcp-tool-capability-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Server-rendered MDX can execute code
   * @see https://react.doctor/docs/rules/react-doctor/mdx-ssr-execution-risk
   */
  'react-doctor/mdx-ssr-execution-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Media missing captions
   * @see https://react.doctor/docs/rules/react-doctor/media-has-caption
   */
  'react-doctor/media-has-caption'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unsupported MobX auto-observable inheritance
   * @see https://react.doctor/docs/rules/react-doctor/mobx-no-make-auto-observable-in-inheritance
   */
  'react-doctor/mobx-no-make-auto-observable-in-inheritance'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid MobX observer wrapper order
   * @see https://react.doctor/docs/rules/react-doctor/mobx-no-observer-wrapped-memo
   */
  'react-doctor/mobx-no-observer-wrapped-memo'?: OxlintTypedRuleEntry<[]>;
  /**
   * MobX reaction disposer discarded
   * @see https://react.doctor/docs/rules/react-doctor/mobx-reaction-disposer-discarded
   */
  'react-doctor/mobx-reaction-disposer-discarded'?: OxlintTypedRuleEntry<[]>;
  /**
   * AnimatePresence unmounts with its exiting child
   * @see https://react.doctor/docs/rules/react-doctor/motion-animate-presence-must-outlive-child
   */
  'react-doctor/motion-animate-presence-must-outlive-child'?: OxlintTypedRuleEntry<[]>;
  /**
   * AnimatePresence child is missing a key
   * @see https://react.doctor/docs/rules/react-doctor/motion-animate-presence-requires-key
   */
  'react-doctor/motion-animate-presence-requires-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * AnimatePresence wait mode has multiple children
   * @see https://react.doctor/docs/rules/react-doctor/motion-animate-presence-wait-single-child
   */
  'react-doctor/motion-animate-presence-wait-single-child'?: OxlintTypedRuleEntry<[]>;
  /**
   * Motion component is created during render
   * @see https://react.doctor/docs/rules/react-doctor/motion-create-in-render
   */
  'react-doctor/motion-create-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Motion drag constraints do not match the drag axis
   * @see https://react.doctor/docs/rules/react-doctor/motion-drag-axis-constraint-mismatch
   */
  'react-doctor/motion-drag-axis-constraint-mismatch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Imperative Motion animation runs during render
   * @see https://react.doctor/docs/rules/react-doctor/motion-imperative-animation-in-render
   */
  'react-doctor/motion-imperative-animation-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Motion keyframes and times have different lengths
   * @see https://react.doctor/docs/rules/react-doctor/motion-keyframe-times-mismatch
   */
  'react-doctor/motion-keyframe-times-mismatch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Motion layout animation targets an inline element
   * @see https://react.doctor/docs/rules/react-doctor/motion-layout-on-inline-element
   */
  'react-doctor/motion-layout-on-inline-element'?: OxlintTypedRuleEntry<[]>;
  /**
   * Motion layout ID is unstable in an iteration
   * @see https://react.doctor/docs/rules/react-doctor/motion-unstable-layout-id-in-iteration
   */
  'react-doctor/motion-unstable-layout-id-in-iteration'?: OxlintTypedRuleEntry<[]>;
  /**
   * Motion transform ranges have different lengths
   * @see https://react.doctor/docs/rules/react-doctor/motion-use-transform-range-length
   */
  'react-doctor/motion-use-transform-range-length'?: OxlintTypedRuleEntry<[]>;
  /**
   * Motion value is recreated during render
   * @see https://react.doctor/docs/rules/react-doctor/motion-value-constructor-in-render
   */
  'react-doctor/motion-value-constructor-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Motion value subscription is created during render
   * @see https://react.doctor/docs/rules/react-doctor/motion-value-subscription-in-render
   */
  'react-doctor/motion-value-subscription-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mouse handler missing focus handler
   * @see https://react.doctor/docs/rules/react-doctor/mouse-events-have-key-events
   */
  'react-doctor/mouse-events-have-key-events'?: OxlintTypedRuleEntry<[]>;
  /**
   * Async client component
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-async-client-component
   */
  'react-doctor/nextjs-async-client-component'?: OxlintTypedRuleEntry<[]>;
  /**
   * Synchronous Next.js request API access
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-async-dynamic-api-not-awaited
   */
  'react-doctor/nextjs-async-dynamic-api-not-awaited'?: OxlintTypedRuleEntry<[]>;
  /**
   * Error boundary missing 'use client'
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-error-boundary-missing-use-client
   */
  'react-doctor/nextjs-error-boundary-missing-use-client'?: OxlintTypedRuleEntry<[]>;
  /**
   * global-error.tsx missing <html>/<body>
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-global-error-missing-html-body
   */
  'react-doctor/nextjs-global-error-missing-html-body'?: OxlintTypedRuleEntry<[]>;
  /**
   * next/image fill image is missing sizes
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-image-missing-sizes
   */
  'react-doctor/nextjs-image-missing-sizes'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inline script missing id
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-inline-script-missing-id
   */
  'react-doctor/nextjs-inline-script-missing-id'?: OxlintTypedRuleEntry<[]>;
  /**
   * Canonical and Open Graph URLs disagree
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-metadata-url-consistency
   */
  'react-doctor/nextjs-metadata-url-consistency'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page missing metadata for search previews
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-missing-metadata
   */
  'react-doctor/nextjs-missing-metadata'?: OxlintTypedRuleEntry<[]>;
  /**
   * Plain anchor reloads internal Next.js links
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-a-element
   */
  'react-doctor/nextjs-no-a-element'?: OxlintTypedRuleEntry<[]>;
  /**
   * Client fetch for server data
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-client-fetch-for-server-data
   */
  'react-doctor/nextjs-no-client-fetch-for-server-data'?: OxlintTypedRuleEntry<[]>;
  /**
   * Client-side redirect for navigation
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-client-side-redirect
   */
  'react-doctor/nextjs-no-client-side-redirect'?: OxlintTypedRuleEntry<[]>;
  /**
   * Linked stylesheet bypasses Next.js CSS optimization
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-css-link
   */
  'react-doctor/nextjs-no-css-link'?: OxlintTypedRuleEntry<[]>;
  /**
   * Default export in route handler
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-default-export-in-route-handler
   */
  'react-doctor/nextjs-no-default-export-in-route-handler'?: OxlintTypedRuleEntry<[]>;
  /**
   * Edge runtime in OG image route
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-edge-og-runtime
   */
  'react-doctor/nextjs-no-edge-og-runtime'?: OxlintTypedRuleEntry<[]>;
  /**
   * Google Fonts loaded via link
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-font-link
   */
  'react-doctor/nextjs-no-font-link'?: OxlintTypedRuleEntry<[]>;
  /**
   * Manual Google Analytics script blocks optimized loading
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-google-analytics-script
   */
  'react-doctor/nextjs-no-google-analytics-script'?: OxlintTypedRuleEntry<[]>;
  /**
   * next/head in App Router
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-head-import
   */
  'react-doctor/nextjs-no-head-import'?: OxlintTypedRuleEntry<[]>;
  /**
   * Plain img ships unoptimized images
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-img-element
   */
  'react-doctor/nextjs-no-img-element'?: OxlintTypedRuleEntry<[]>;
  /**
   * Plain script can block Next.js rendering
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-native-script
   */
  'react-doctor/nextjs-no-native-script'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redundant polyfill script
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-polyfill-script
   */
  'react-doctor/nextjs-no-polyfill-script'?: OxlintTypedRuleEntry<[]>;
  /**
   * redirect() inside try-catch
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-redirect-in-try-catch
   */
  'react-doctor/nextjs-no-redirect-in-try-catch'?: OxlintTypedRuleEntry<[]>;
  /**
   * next/script inside next/head
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-script-in-head
   */
  'react-doctor/nextjs-no-script-in-head'?: OxlintTypedRuleEntry<[]>;
  /**
   * Side effect in GET handler
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-side-effect-in-get-handler
   */
  'react-doctor/nextjs-no-side-effect-in-get-handler'?: OxlintTypedRuleEntry<[]>;
  /**
   * useSearchParams without Suspense
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-use-search-params-without-suspense
   */
  'react-doctor/nextjs-no-use-search-params-without-suspense'?: OxlintTypedRuleEntry<[]>;
  /**
   * @vercel/og import instead of next/og
   * @see https://react.doctor/docs/rules/react-doctor/nextjs-no-vercel-og-import
   */
  'react-doctor/nextjs-no-vercel-og-import'?: OxlintTypedRuleEntry<[]>;
  /**
   * accessKey attribute used
   * @see https://react.doctor/docs/rules/react-doctor/no-access-key
   */
  'react-doctor/no-access-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * State adjusted after a prop changes
   * @see https://react.doctor/docs/rules/react-doctor/no-adjust-state-on-prop-change
   */
  'react-doctor/no-adjust-state-on-prop-change'?: OxlintTypedRuleEntry<[]>;
  /**
   * Long body copy is set in all caps
   * @see https://react.doctor/docs/rules/react-doctor/no-all-caps-body-text
   */
  'react-doctor/no-all-caps-body-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Pixel arbitrary font size
   * @see https://react.doctor/docs/rules/react-doctor/no-arbitrary-px-font-size
   */
  'react-doctor/no-arbitrary-px-font-size'?: OxlintTypedRuleEntry<[]>;
  /**
   * Document body hidden from assistive technology
   * @see https://react.doctor/docs/rules/react-doctor/no-aria-hidden-on-body
   */
  'react-doctor/no-aria-hidden-on-body'?: OxlintTypedRuleEntry<[]>;
  /**
   * aria-hidden on focusable element
   * @see https://react.doctor/docs/rules/react-doctor/no-aria-hidden-on-focusable
   */
  'react-doctor/no-aria-hidden-on-focusable'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid control has no error description
   * @see https://react.doctor/docs/rules/react-doctor/no-aria-invalid-without-description
   */
  'react-doctor/no-aria-invalid-without-description'?: OxlintTypedRuleEntry<[]>;
  /**
   * Multiplicative math on optional-chained value can be NaN
   * @see https://react.doctor/docs/rules/react-doctor/no-arithmetic-on-optional-chained-operand
   */
  'react-doctor/no-arithmetic-on-optional-chained-operand'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unguarded member access on find() result
   * @see https://react.doctor/docs/rules/react-doctor/no-array-find-result-member-access-without-guard
   */
  'react-doctor/no-array-find-result-member-access-without-guard'?: OxlintTypedRuleEntry<[]>;
  /**
   * Array index used as a key
   * @see https://react.doctor/docs/rules/react-doctor/no-array-index-as-key
   */
  'react-doctor/no-array-index-as-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * Array index result dereferenced without a guard
   * @see https://react.doctor/docs/rules/react-doctor/no-array-index-deref-without-bounds-or-empty-guard
   */
  'react-doctor/no-array-index-deref-without-bounds-or-empty-guard'?: OxlintTypedRuleEntry<[]>;
  /**
   * Array index used as a key
   * @see https://react.doctor/docs/rules/react-doctor/no-array-index-key
   */
  'react-doctor/no-array-index-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * Status live region interrupts assistive technology
   * @see https://react.doctor/docs/rules/react-doctor/no-assertive-status
   */
  'react-doctor/no-assertive-status'?: OxlintTypedRuleEntry<[]>;
  /**
   * Async effect callback
   * @see https://react.doctor/docs/rules/react-doctor/no-async-effect-callback
   */
  'react-doctor/no-async-effect-callback'?: OxlintTypedRuleEntry<[]>;
  /**
   * Async mutating handler without re-entry guard
   * @see https://react.doctor/docs/rules/react-doctor/no-async-event-handler-without-reentry-guard
   */
  'react-doctor/no-async-event-handler-without-reentry-guard'?: OxlintTypedRuleEntry<[]>;
  /**
   * Content auto-scrolls forever
   * @see https://react.doctor/docs/rules/react-doctor/no-auto-scrolling-content
   */
  'react-doctor/no-auto-scrolling-content'?: OxlintTypedRuleEntry<[]>;
  /**
   * Autofocus on an element
   * @see https://react.doctor/docs/rules/react-doctor/no-autofocus
   */
  'react-doctor/no-autofocus'?: OxlintTypedRuleEntry<[]>;
  /**
   * Autoplaying media without muted
   * @see https://react.doctor/docs/rules/react-doctor/no-autoplay-without-muted
   */
  'react-doctor/no-autoplay-without-muted'?: OxlintTypedRuleEntry<[]>;
  /**
   * Import from a barrel file
   * @see https://react.doctor/docs/rules/react-doctor/no-barrel-import
   */
  'react-doctor/no-barrel-import'?: OxlintTypedRuleEntry<[]>;
  /**
   * Paste blocked in an authentication field
   * @see https://react.doctor/docs/rules/react-doctor/no-blocked-paste
   */
  'react-doctor/no-blocked-paste'?: OxlintTypedRuleEntry<[]>;
  /**
   * Boolean toggle reads a stale value
   * @see https://react.doctor/docs/rules/react-doctor/no-boolean-toggle-without-functional-update
   */
  'react-doctor/no-boolean-toggle-without-functional-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * Image has no usable source
   * @see https://react.doctor/docs/rules/react-doctor/no-broken-image-source
   */
  'react-doctor/no-broken-image-source'?: OxlintTypedRuleEntry<[]>;
  /**
   * Component called as a function
   * @see https://react.doctor/docs/rules/react-doctor/no-call-component-as-function
   */
  'react-doctor/no-call-component-as-function'?: OxlintTypedRuleEntry<[]>;
  /**
   * Multiple setState calls in one effect
   * @see https://react.doctor/docs/rules/react-doctor/no-cascading-set-state
   */
  'react-doctor/no-cascading-set-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * State updates chained through effects
   * @see https://react.doctor/docs/rules/react-doctor/no-chain-state-updates
   */
  'react-doctor/no-chain-state-updates'?: OxlintTypedRuleEntry<[]>;
  /**
   * Children passed as a prop
   * @see https://react.doctor/docs/rules/react-doctor/no-children-prop
   */
  'react-doctor/no-children-prop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Overlay can be clipped by an overflow container
   * @see https://react.doctor/docs/rules/react-doctor/no-clipped-overlay
   */
  'react-doctor/no-clipped-overlay'?: OxlintTypedRuleEntry<[]>;
  /**
   * cloneElement makes child props fragile
   * @see https://react.doctor/docs/rules/react-doctor/no-clone-element
   */
  'react-doctor/no-clone-element'?: OxlintTypedRuleEntry<[]>;
  /**
   * Request failure rendered as an empty result
   * @see https://react.doctor/docs/rules/react-doctor/no-collapse-request-error-to-empty-state
   */
  'react-doctor/no-collapse-request-error-to-empty-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * All-literal logical chain used as a multi-value expression
   * @see https://react.doctor/docs/rules/react-doctor/no-collapsed-literal-or-chain-as-value
   */
  'react-doctor/no-collapsed-literal-or-chain-as-value'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page root uses a generic default font choice
   * @see https://react.doctor/docs/rules/react-doctor/no-common-root-font
   */
  'react-doctor/no-common-root-font'?: OxlintTypedRuleEntry<[]>;
  /**
   * Motion spring mixes incompatible option modes
   * @see https://react.doctor/docs/rules/react-doctor/no-conflicting-spring-options
   */
  'react-doctor/no-conflicting-spring-options'?: OxlintTypedRuleEntry<[]>;
  /**
   * Controlled input value is a fixed literal
   * @see https://react.doctor/docs/rules/react-doctor/no-controlled-input-value-without-state-update
   */
  'react-doctor/no-controlled-input-value-without-state-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * Controlled selection change steals focus
   * @see https://react.doctor/docs/rules/react-doctor/no-controlled-selection-focus-effect
   */
  'react-doctor/no-controlled-selection-focus-effect'?: OxlintTypedRuleEntry<[]>;
  /**
   * Bounded text container has cramped padding
   * @see https://react.doctor/docs/rules/react-doctor/no-cramped-container-padding
   */
  'react-doctor/no-cramped-container-padding'?: OxlintTypedRuleEntry<[]>;
  /**
   * createContext called during render
   * @see https://react.doctor/docs/rules/react-doctor/no-create-context-in-render
   */
  'react-doctor/no-create-context-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Object URL is created during render
   * @see https://react.doctor/docs/rules/react-doctor/no-create-object-url-in-render
   */
  'react-doctor/no-create-object-url-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * createObjectURL without revokeObjectURL
   * @see https://react.doctor/docs/rules/react-doctor/no-create-object-url-without-revoke
   */
  'react-doctor/no-create-object-url-without-revoke'?: OxlintTypedRuleEntry<[]>;
  /**
   * createRef in function component
   * @see https://react.doctor/docs/rules/react-doctor/no-create-ref-in-function-component
   */
  'react-doctor/no-create-ref-in-function-component'?: OxlintTypedRuleEntry<[]>;
  /**
   * Store created during render
   * @see https://react.doctor/docs/rules/react-doctor/no-create-store-in-render
   */
  'react-doctor/no-create-store-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Letter spacing compresses text excessively
   * @see https://react.doctor/docs/rules/react-doctor/no-crushed-letter-spacing
   */
  'react-doctor/no-crushed-letter-spacing'?: OxlintTypedRuleEntry<[]>;
  /**
   * Raw HTML injection can run unsafe markup
   * @see https://react.doctor/docs/rules/react-doctor/no-danger
   */
  'react-doctor/no-danger'?: OxlintTypedRuleEntry<[]>;
  /**
   * dangerouslySetInnerHTML with children
   * @see https://react.doctor/docs/rules/react-doctor/no-danger-with-children
   */
  'react-doctor/no-danger-with-children'?: OxlintTypedRuleEntry<[]>;
  /**
   * Colored glow on dark background
   * @see https://react.doctor/docs/rules/react-doctor/no-dark-mode-glow
   */
  'react-doctor/no-dark-mode-glow'?: OxlintTypedRuleEntry<[]>;
  /**
   * Empty blurred color orb decorates the layout
   * @see https://react.doctor/docs/rules/react-doctor/no-decorative-blur-orb
   */
  'react-doctor/no-decorative-blur-orb'?: OxlintTypedRuleEntry<[]>;
  /**
   * Surface draws a decorative grid background
   * @see https://react.doctor/docs/rules/react-doctor/no-decorative-grid-background
   */
  'react-doctor/no-decorative-grid-background'?: OxlintTypedRuleEntry<[]>;
  /**
   * Stable copy pulses for attention
   * @see https://react.doctor/docs/rules/react-doctor/no-decorative-pulse
   */
  'react-doctor/no-decorative-pulse'?: OxlintTypedRuleEntry<[]>;
  /**
   * Large decorative radial spotlight
   * @see https://react.doctor/docs/rules/react-doctor/no-decorative-radial-spotlight
   */
  'react-doctor/no-decorative-radial-spotlight'?: OxlintTypedRuleEntry<[]>;
  /**
   * defaultProps removed in React 19
   * @see https://react.doctor/docs/rules/react-doctor/no-default-props
   */
  'react-doctor/no-default-props'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page root uses a default purple-spectrum gradient
   * @see https://react.doctor/docs/rules/react-doctor/no-default-purple-page-gradient
   */
  'react-doctor/no-default-purple-page-gradient'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page defaults to a warm off-white surface
   * @see https://react.doctor/docs/rules/react-doctor/no-default-warm-page-surface
   */
  'react-doctor/no-default-warm-page-surface'?: OxlintTypedRuleEntry<[]>;
  /**
   * Deprecated KeyboardEvent keyCode or which
   * @see https://react.doctor/docs/rules/react-doctor/no-deprecated-keyboard-event-keycode-which
   */
  'react-doctor/no-deprecated-keyboard-event-keycode-which'?: OxlintTypedRuleEntry<[]>;
  /**
   * Deprecated Tailwind v4 utility
   * @see https://react.doctor/docs/rules/react-doctor/no-deprecated-tailwind-class
   */
  'react-doctor/no-deprecated-tailwind-class'?: OxlintTypedRuleEntry<[]>;
  /**
   * Derived value copied into state
   * @see https://react.doctor/docs/rules/react-doctor/no-derived-state
   */
  'react-doctor/no-derived-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Derived state stored in an effect
   * @see https://react.doctor/docs/rules/react-doctor/no-derived-state-effect
   */
  'react-doctor/no-derived-state-effect'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prop derived into useState
   * @see https://react.doctor/docs/rules/react-doctor/no-derived-useState
   */
  'react-doctor/no-derived-useState'?: OxlintTypedRuleEntry<[]>;
  /**
   * setState in componentDidMount
   * @see https://react.doctor/docs/rules/react-doctor/no-did-mount-set-state
   */
  'react-doctor/no-did-mount-set-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * setState in componentDidUpdate
   * @see https://react.doctor/docs/rules/react-doctor/no-did-update-set-state
   */
  'react-doctor/no-did-update-set-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Direct mutation of this.state
   * @see https://react.doctor/docs/rules/react-doctor/no-direct-mutation-state
   */
  'react-doctor/no-direct-mutation-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * State mutated in place
   * @see https://react.doctor/docs/rules/react-doctor/no-direct-state-mutation
   */
  'react-doctor/no-direct-state-mutation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Zoom disabled on viewport
   * @see https://react.doctor/docs/rules/react-doctor/no-disabled-zoom
   */
  'react-doctor/no-disabled-zoom'?: OxlintTypedRuleEntry<[]>;
  /**
   * Distracting marquee or blink element
   * @see https://react.doctor/docs/rules/react-doctor/no-distracting-elements
   */
  'react-doctor/no-distracting-elements'?: OxlintTypedRuleEntry<[]>;
  /**
   * Direct document.startViewTransition call
   * @see https://react.doctor/docs/rules/react-doctor/no-document-start-view-transition
   */
  'react-doctor/no-document-start-view-transition'?: OxlintTypedRuleEntry<[]>;
  /**
   * document.write/writeln
   * @see https://react.doctor/docs/rules/react-doctor/no-document-write
   */
  'react-doctor/no-document-write'?: OxlintTypedRuleEntry<[]>;
  /**
   * Referenced ID is duplicated
   * @see https://react.doctor/docs/rules/react-doctor/no-duplicate-static-id-reference
   */
  'react-doctor/no-duplicate-static-id-reference'?: OxlintTypedRuleEntry<[]>;
  /**
   * Non-static dynamic import path
   * @see https://react.doctor/docs/rules/react-doctor/no-dynamic-import-path
   */
  'react-doctor/no-dynamic-import-path'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tailwind utility is assembled dynamically
   * @see https://react.doctor/docs/rules/react-doctor/no-dynamic-tailwind-class-fragment
   */
  'react-doctor/no-dynamic-tailwind-class-fragment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Eager constructor in useState initializer
   * @see https://react.doctor/docs/rules/react-doctor/no-eager-new-in-use-state-initializer
   */
  'react-doctor/no-eager-new-in-use-state-initializer'?: OxlintTypedRuleEntry<[]>;
  /**
   * UI motion starts with ease-in
   * @see https://react.doctor/docs/rules/react-doctor/no-ease-in-motion
   */
  'react-doctor/no-ease-in-motion'?: OxlintTypedRuleEntry<[]>;
  /**
   * Effects chained together
   * @see https://react.doctor/docs/rules/react-doctor/no-effect-chain
   */
  'react-doctor/no-effect-chain'?: OxlintTypedRuleEntry<[]>;
  /**
   * Effect used as an event handler
   * @see https://react.doctor/docs/rules/react-doctor/no-effect-event-handler
   */
  'react-doctor/no-effect-event-handler'?: OxlintTypedRuleEntry<[]>;
  /**
   * Effect Event listed in effect deps
   * @see https://react.doctor/docs/rules/react-doctor/no-effect-event-in-deps
   */
  'react-doctor/no-effect-event-in-deps'?: OxlintTypedRuleEntry<[]>;
  /**
   * Effect dependency recreated every render
   * @see https://react.doctor/docs/rules/react-doctor/no-effect-with-fresh-deps
   */
  'react-doctor/no-effect-with-fresh-deps'?: OxlintTypedRuleEntry<[]>;
  /**
   * Effect wrapper discards forwarded cleanup return
   * @see https://react.doctor/docs/rules/react-doctor/no-effect-wrapper-discards-callback-cleanup-return
   */
  'react-doctor/no-effect-wrapper-discards-callback-cleanup-return'?: OxlintTypedRuleEntry<[]>;
  /**
   * Heading uses emoji as decoration
   * @see https://react.doctor/docs/rules/react-doctor/no-emoji-heading-decoration
   */
  'react-doctor/no-emoji-heading-decoration'?: OxlintTypedRuleEntry<[]>;
  /**
   * Empty semantic element renders as a card
   * @see https://react.doctor/docs/rules/react-doctor/no-empty-card-shell
   */
  'react-doctor/no-empty-card-shell'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enter submit without IME composition guard
   * @see https://react.doctor/docs/rules/react-doctor/no-enter-submit-without-ime-composition-guard
   */
  'react-doctor/no-enter-submit-without-ime-composition-guard'?: OxlintTypedRuleEntry<[]>;
  /**
   * eval() runs untrusted code strings
   * @see https://react.doctor/docs/rules/react-doctor/no-eval
   */
  'react-doctor/no-eval'?: OxlintTypedRuleEntry<[]>;
  /**
   * Event logic handled in an effect
   * @see https://react.doctor/docs/rules/react-doctor/no-event-handler
   */
  'react-doctor/no-event-handler'?: OxlintTypedRuleEntry<[]>;
  /**
   * State exists only to trigger an effect
   * @see https://react.doctor/docs/rules/react-doctor/no-event-trigger-state
   */
  'react-doctor/no-event-trigger-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page boxes too many groups into cards
   * @see https://react.doctor/docs/rules/react-doctor/no-excessive-card-surfaces
   */
  'react-doctor/no-excessive-card-surfaces'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page centers multiple body-copy blocks
   * @see https://react.doctor/docs/rules/react-doctor/no-excessive-centered-copy
   */
  'react-doctor/no-excessive-centered-copy'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page mixes too many font families
   * @see https://react.doctor/docs/rules/react-doctor/no-excessive-font-families
   */
  'react-doctor/no-excessive-font-families'?: OxlintTypedRuleEntry<[]>;
  /**
   * Motion child stagger is too long
   * @see https://react.doctor/docs/rules/react-doctor/no-excessive-motion-stagger
   */
  'react-doctor/no-excessive-motion-stagger'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page overuses pill-shaped treatments
   * @see https://react.doctor/docs/rules/react-doctor/no-excessive-pill-treatment
   */
  'react-doctor/no-excessive-pill-treatment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Preview redraws decorative browser chrome
   * @see https://react.doctor/docs/rules/react-doctor/no-fake-browser-chrome
   */
  'react-doctor/no-fake-browser-chrome'?: OxlintTypedRuleEntry<[]>;
  /**
   * Data fetching inside an effect
   * @see https://react.doctor/docs/rules/react-doctor/no-fetch-in-effect
   */
  'react-doctor/no-fetch-in-effect'?: OxlintTypedRuleEntry<[]>;
  /**
   * fetch Response consumed without status check
   * @see https://react.doctor/docs/rules/react-doctor/no-fetch-response-used-without-status-check
   */
  'react-doctor/no-fetch-response-used-without-status-check'?: OxlintTypedRuleEntry<[]>;
  /**
   * fill().map() first param is the element, not the index
   * @see https://react.doctor/docs/rules/react-doctor/no-fill-map-element-as-key
   */
  'react-doctor/no-fill-map-element-as-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * findDOMNode breaks component encapsulation
   * @see https://react.doctor/docs/rules/react-doctor/no-find-dom-node
   */
  'react-doctor/no-find-dom-node'?: OxlintTypedRuleEntry<[]>;
  /**
   * Fixed element is scoped by a transformed ancestor
   * @see https://react.doctor/docs/rules/react-doctor/no-fixed-inside-transformed-ancestor
   */
  'react-doctor/no-fixed-inside-transformed-ancestor'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page typography uses a compressed size range
   * @see https://react.doctor/docs/rules/react-doctor/no-flat-page-type-scale
   */
  'react-doctor/no-flat-page-type-scale'?: OxlintTypedRuleEntry<[]>;
  /**
   * Floating .then in a JSX event handler
   * @see https://react.doctor/docs/rules/react-doctor/no-floating-then-in-jsx-handler
   */
  'react-doctor/no-floating-then-in-jsx-handler'?: OxlintTypedRuleEntry<[]>;
  /**
   * flushSync skips View Transitions
   * @see https://react.doctor/docs/rules/react-doctor/no-flush-sync
   */
  'react-doctor/no-flush-sync'?: OxlintTypedRuleEntry<[]>;
  /**
   * Focus waits for animation completion
   * @see https://react.doctor/docs/rules/react-doctor/no-focus-in-animation-completion-handler
   */
  'react-doctor/no-focus-in-animation-completion-handler'?: OxlintTypedRuleEntry<[]>;
  /**
   * aria-hidden subtree contains focusable content
   * @see https://react.doctor/docs/rules/react-doctor/no-focusable-content-in-aria-hidden
   */
  'react-doctor/no-focusable-content-in-aria-hidden'?: OxlintTypedRuleEntry<[]>;
  /**
   * Focusable control inside role=text
   * @see https://react.doctor/docs/rules/react-doctor/no-focusable-content-in-role-text
   */
  'react-doctor/no-focusable-content-in-role-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Full lodash import
   * @see https://react.doctor/docs/rules/react-doctor/no-full-lodash-import
   */
  'react-doctor/no-full-lodash-import'?: OxlintTypedRuleEntry<[]>;
  /**
   * Hero uses a full-viewport centered template
   * @see https://react.doctor/docs/rules/react-doctor/no-full-viewport-centered-hero
   */
  'react-doctor/no-full-viewport-centered-hero'?: OxlintTypedRuleEntry<[]>;
  /**
   * Full viewport width causes overflow
   * @see https://react.doctor/docs/rules/react-doctor/no-full-viewport-width
   */
  'react-doctor/no-full-viewport-width'?: OxlintTypedRuleEntry<[]>;
  /**
   * Vague event handler name
   * @see https://react.doctor/docs/rules/react-doctor/no-generic-handler-names
   */
  'react-doctor/no-generic-handler-names'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page uses generic marketing language
   * @see https://react.doctor/docs/rules/react-doctor/no-generic-marketing-copy
   */
  'react-doctor/no-generic-marketing-copy'?: OxlintTypedRuleEntry<[]>;
  /**
   * Compact icon tile uses a generic purple-to-blue gradient
   * @see https://react.doctor/docs/rules/react-doctor/no-generic-purple-blue-icon-gradient
   */
  'react-doctor/no-generic-purple-blue-icon-gradient'?: OxlintTypedRuleEntry<[]>;
  /**
   * Large component is hard to read and change
   * @see https://react.doctor/docs/rules/react-doctor/no-giant-component
   */
  'react-doctor/no-giant-component'?: OxlintTypedRuleEntry<[]>;
  /**
   * Animating a global CSS variable
   * @see https://react.doctor/docs/rules/react-doctor/no-global-css-variable-animation
   */
  'react-doctor/no-global-css-variable-animation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Gradient text is hard to read
   * @see https://react.doctor/docs/rules/react-doctor/no-gradient-text
   */
  'react-doctor/no-gradient-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Gray text on colored background
   * @see https://react.doctor/docs/rules/react-doctor/no-gray-on-colored-background
   */
  'react-doctor/no-gray-on-colored-background'?: OxlintTypedRuleEntry<[]>;
  /**
   * Hairline border is paired with a diffuse shadow
   * @see https://react.doctor/docs/rules/react-doctor/no-hairline-border-wide-shadow
   */
  'react-doctor/no-hairline-border-wide-shadow'?: OxlintTypedRuleEntry<[]>;
  /**
   * Hero uses a decorative eyebrow label
   * @see https://react.doctor/docs/rules/react-doctor/no-hero-eyebrow-chip
   */
  'react-doctor/no-hero-eyebrow-chip'?: OxlintTypedRuleEntry<[]>;
  /**
   * React function has high control-flow complexity
   * @see https://react.doctor/docs/rules/react-doctor/no-high-complexity-react-function
   */
  'react-doctor/no-high-complexity-react-function'?: OxlintTypedRuleEntry<[]>;
  /**
   * Content is revealed only on hover
   * @see https://react.doctor/docs/rules/react-doctor/no-hover-only-reveal
   */
  'react-doctor/no-hover-only-reveal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Server and client render different branches
   * @see https://react.doctor/docs/rules/react-doctor/no-hydration-branch-on-browser-global
   */
  'react-doctor/no-hydration-branch-on-browser-global'?: OxlintTypedRuleEntry<[]>;
  /**
   * Card stacks an icon tile above its heading
   * @see https://react.doctor/docs/rules/react-doctor/no-icon-tile-heading-stack
   */
  'react-doctor/no-icon-tile-heading-stack'?: OxlintTypedRuleEntry<[]>;
  /**
   * Image scales or rotates on hover
   * @see https://react.doctor/docs/rules/react-doctor/no-image-hover-transform
   */
  'react-doctor/no-image-hover-transform'?: OxlintTypedRuleEntry<[]>;
  /**
   * Lazy image with high fetchPriority
   * @see https://react.doctor/docs/rules/react-doctor/no-img-lazy-with-high-fetchpriority
   */
  'react-doctor/no-img-lazy-with-high-fetchpriority'?: OxlintTypedRuleEntry<[]>;
  /**
   * Image has no reserved layout space
   * @see https://react.doctor/docs/rules/react-doctor/no-img-without-dimensions
   */
  'react-doctor/no-img-without-dimensions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Nondeterministic built-in at module scope
   * @see https://react.doctor/docs/rules/react-doctor/no-impure-call-at-module-scope
   */
  'react-doctor/no-impure-call-at-module-scope'?: OxlintTypedRuleEntry<[]>;
  /**
   * State updater has side effects
   * @see https://react.doctor/docs/rules/react-doctor/no-impure-state-updater
   */
  'react-doctor/no-impure-state-updater'?: OxlintTypedRuleEntry<[]>;
  /**
   * Indeterminate checkbox state set as an attribute
   * @see https://react.doctor/docs/rules/react-doctor/no-indeterminate-attribute
   */
  'react-doctor/no-indeterminate-attribute'?: OxlintTypedRuleEntry<[]>;
  /**
   * Pointer cursor has no interaction
   * @see https://react.doctor/docs/rules/react-doctor/no-inert-pointer-affordance
   */
  'react-doctor/no-inert-pointer-affordance'?: OxlintTypedRuleEntry<[]>;
  /**
   * Sticky positioning has no inset
   * @see https://react.doctor/docs/rules/react-doctor/no-inert-sticky-position
   */
  'react-doctor/no-inert-sticky-position'?: OxlintTypedRuleEntry<[]>;
  /**
   * State initialized from a mount effect
   * @see https://react.doctor/docs/rules/react-doctor/no-initialize-state
   */
  'react-doctor/no-initialize-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Bouncy easing animation
   * @see https://react.doctor/docs/rules/react-doctor/no-inline-bounce-easing
   */
  'react-doctor/no-inline-bounce-easing'?: OxlintTypedRuleEntry<[]>;
  /**
   * Large inline style object rebuilds every render
   * @see https://react.doctor/docs/rules/react-doctor/no-inline-exhaustive-style
   */
  'react-doctor/no-inline-exhaustive-style'?: OxlintTypedRuleEntry<[]>;
  /**
   * Function component defined inline inside an HOC call
   * @see https://react.doctor/docs/rules/react-doctor/no-inline-hoc-on-component
   */
  'react-doctor/no-inline-hoc-on-component'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inline prop defeats memo()
   * @see https://react.doctor/docs/rules/react-doctor/no-inline-prop-on-memo-component
   */
  'react-doctor/no-inline-prop-on-memo-component'?: OxlintTypedRuleEntry<[]>;
  /**
   * Interactive element given noninteractive role
   * @see https://react.doctor/docs/rules/react-doctor/no-interactive-element-to-noninteractive-role
   */
  'react-doctor/no-interactive-element-to-noninteractive-role'?: OxlintTypedRuleEntry<[]>;
  /**
   * Progress value falls outside its range
   * @see https://react.doctor/docs/rules/react-doctor/no-invalid-progress-range
   */
  'react-doctor/no-invalid-progress-range'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invisible native control lacks keyboard focus treatment
   * @see https://react.doctor/docs/rules/react-doctor/no-invisible-focus-control
   */
  'react-doctor/no-invisible-focus-control'?: OxlintTypedRuleEntry<[]>;
  /**
   * isMounted lets async callbacks update after unmount
   * @see https://react.doctor/docs/rules/react-doctor/no-is-mounted
   */
  'react-doctor/no-is-mounted'?: OxlintTypedRuleEntry<[]>;
  /**
   * Display heading combines italic serif styling
   * @see https://react.doctor/docs/rules/react-doctor/no-italic-serif-display-heading
   */
  'react-doctor/no-italic-serif-display-heading'?: OxlintTypedRuleEntry<[]>;
  /**
   * JSON parse/stringify deep clone
   * @see https://react.doctor/docs/rules/react-doctor/no-json-parse-stringify-clone
   */
  'react-doctor/no-json-parse-stringify-clone'?: OxlintTypedRuleEntry<[]>;
  /**
   * No JSX.Element
   * @see https://react.doctor/docs/rules/react-doctor/no-jsx-element-type
   */
  'react-doctor/no-jsx-element-type'?: OxlintTypedRuleEntry<[]>;
  /**
   * Justified text without hyphens
   * @see https://react.doctor/docs/rules/react-doctor/no-justified-text
   */
  'react-doctor/no-justified-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Large animated blur
   * @see https://react.doctor/docs/rules/react-doctor/no-large-animated-blur
   */
  'react-doctor/no-large-animated-blur'?: OxlintTypedRuleEntry<[]>;
  /**
   * Animating a layout property
   * @see https://react.doctor/docs/rules/react-doctor/no-layout-property-animation
   */
  'react-doctor/no-layout-property-animation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Interaction state changes layout geometry
   * @see https://react.doctor/docs/rules/react-doctor/no-layout-shifting-interaction-state
   */
  'react-doctor/no-layout-shifting-interaction-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Animating layout properties
   * @see https://react.doctor/docs/rules/react-doctor/no-layout-transition-inline
   */
  'react-doctor/no-layout-transition-inline'?: OxlintTypedRuleEntry<[]>;
  /**
   * Legacy class lifecycle methods
   * @see https://react.doctor/docs/rules/react-doctor/no-legacy-class-lifecycles
   */
  'react-doctor/no-legacy-class-lifecycles'?: OxlintTypedRuleEntry<[]>;
  /**
   * Legacy context API
   * @see https://react.doctor/docs/rules/react-doctor/no-legacy-context-api
   */
  'react-doctor/no-legacy-context-api'?: OxlintTypedRuleEntry<[]>;
  /**
   * Loading flag reset outside finally
   * @see https://react.doctor/docs/rules/react-doctor/no-loading-flag-reset-outside-finally
   */
  'react-doctor/no-loading-flag-reset-outside-finally'?: OxlintTypedRuleEntry<[]>;
  /**
   * Locale/timezone formatting during render
   * @see https://react.doctor/docs/rules/react-doctor/no-locale-format-in-render
   */
  'react-doctor/no-locale-format-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Transition duration too long
   * @see https://react.doctor/docs/rules/react-doctor/no-long-transition-duration
   */
  'react-doctor/no-long-transition-duration'?: OxlintTypedRuleEntry<[]>;
  /**
   * Low-contrast text in inline style
   * @see https://react.doctor/docs/rules/react-doctor/no-low-contrast-inline-style
   */
  'react-doctor/no-low-contrast-inline-style'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page repeatedly uses manufactured contrast copy
   * @see https://react.doctor/docs/rules/react-doctor/no-manufactured-contrast-copy
   */
  'react-doctor/no-manufactured-contrast-copy'?: OxlintTypedRuleEntry<[]>;
  /**
   * Boolean prop combinations are hard to test
   * @see https://react.doctor/docs/rules/react-doctor/no-many-boolean-props
   */
  'react-doctor/no-many-boolean-props'?: OxlintTypedRuleEntry<[]>;
  /**
   * matchMedia in state initializer
   * @see https://react.doctor/docs/rules/react-doctor/no-match-media-in-state-initializer
   */
  'react-doctor/no-match-media-in-state-initializer'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prop mirrored into state via effect
   * @see https://react.doctor/docs/rules/react-doctor/no-mirror-prop-effect
   */
  'react-doctor/no-mirror-prop-effect'?: OxlintTypedRuleEntry<[]>;
  /**
   * CSS and Motion animate the same property
   * @see https://react.doctor/docs/rules/react-doctor/no-mixed-animation-owners
   */
  'react-doctor/no-mixed-animation-owners'?: OxlintTypedRuleEntry<[]>;
  /**
   * File mixes visual icon families
   * @see https://react.doctor/docs/rules/react-doctor/no-mixed-icon-libraries
   */
  'react-doctor/no-mixed-icon-libraries'?: OxlintTypedRuleEntry<[]>;
  /**
   * srcSet mixes width and density descriptors
   * @see https://react.doctor/docs/rules/react-doctor/no-mixed-srcset-descriptors
   */
  'react-doctor/no-mixed-srcset-descriptors'?: OxlintTypedRuleEntry<[]>;
  /**
   * Using moment.js
   * @see https://react.doctor/docs/rules/react-doctor/no-moment
   */
  'react-doctor/no-moment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page repeats one spacing value throughout
   * @see https://react.doctor/docs/rules/react-doctor/no-monotonous-page-spacing
   */
  'react-doctor/no-monotonous-page-spacing'?: OxlintTypedRuleEntry<[]>;
  /**
   * Multiple components in one file
   * @see https://react.doctor/docs/rules/react-doctor/no-multi-comp
   */
  'react-doctor/no-multi-comp'?: OxlintTypedRuleEntry<[]>;
  /**
   * Crowded component file
   * @see https://react.doctor/docs/rules/react-doctor/no-multi-component-file
   */
  'react-doctor/no-multi-component-file'?: OxlintTypedRuleEntry<[]>;
  /**
   * View contains multiple main landmarks
   * @see https://react.doctor/docs/rules/react-doctor/no-multiple-main-landmarks
   */
  'react-doctor/no-multiple-main-landmarks'?: OxlintTypedRuleEntry<[]>;
  /**
   * Repeated navigation landmarks need unique names
   * @see https://react.doctor/docs/rules/react-doctor/no-multiple-unlabeled-navigation-landmarks
   */
  'react-doctor/no-multiple-unlabeled-navigation-landmarks'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mutable value in effect dependencies
   * @see https://react.doctor/docs/rules/react-doctor/no-mutable-in-deps
   */
  'react-doctor/no-mutable-in-deps'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mutating a queried DOM node this component renders
   * @see https://react.doctor/docs/rules/react-doctor/no-mutate-queried-dom-node-in-component
   */
  'react-doctor/no-mutate-queried-dom-node-in-component'?: OxlintTypedRuleEntry<[]>;
  /**
   * State mutated in place then set by same reference
   * @see https://react.doctor/docs/rules/react-doctor/no-mutate-then-set-or-return-same-reference
   */
  'react-doctor/no-mutate-then-set-or-return-same-reference'?: OxlintTypedRuleEntry<[]>;
  /**
   * In-place array mutation on a prop or hook result
   * @see https://react.doctor/docs/rules/react-doctor/no-mutating-array-method-on-prop-or-hook-result
   */
  'react-doctor/no-mutating-array-method-on-prop-or-hook-result'?: OxlintTypedRuleEntry<[]>;
  /**
   * Reducer mutates its state
   * @see https://react.doctor/docs/rules/react-doctor/no-mutating-reducer-state
   */
  'react-doctor/no-mutating-reducer-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Namespaced JSX element
   * @see https://react.doctor/docs/rules/react-doctor/no-namespace
   */
  'react-doctor/no-namespace'?: OxlintTypedRuleEntry<[]>;
  /**
   * Card surface is nested inside another card
   * @see https://react.doctor/docs/rules/react-doctor/no-nested-card-surface
   */
  'react-doctor/no-nested-card-surface'?: OxlintTypedRuleEntry<[]>;
  /**
   * Component defined inside another component
   * @see https://react.doctor/docs/rules/react-doctor/no-nested-component-definition
   */
  'react-doctor/no-nested-component-definition'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unguarded querySelector with href-derived selector
   * @see https://react.doctor/docs/rules/react-doctor/no-non-literal-selector-query-without-try-catch
   */
  'react-doctor/no-non-literal-selector-query-without-try-catch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Non-null assertion on a maybe-undefined result
   * @see https://react.doctor/docs/rules/react-doctor/no-non-null-assertion-on-maybe-undefined-result
   */
  'react-doctor/no-non-null-assertion-on-maybe-undefined-result'?: OxlintTypedRuleEntry<[]>;
  /**
   * Nondeterministic id generated in render body
   * @see https://react.doctor/docs/rules/react-doctor/no-nondeterministic-id-value-in-render-body
   */
  'react-doctor/no-nondeterministic-id-value-in-render-body'?: OxlintTypedRuleEntry<[]>;
  /**
   * Handler on non-interactive element
   * @see https://react.doctor/docs/rules/react-doctor/no-noninteractive-element-interactions
   */
  'react-doctor/no-noninteractive-element-interactions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Noninteractive element given interactive role
   * @see https://react.doctor/docs/rules/react-doctor/no-noninteractive-element-to-interactive-role
   */
  'react-doctor/no-noninteractive-element-to-interactive-role'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tabindex on non-interactive element
   * @see https://react.doctor/docs/rules/react-doctor/no-noninteractive-tabindex
   */
  'react-doctor/no-noninteractive-tabindex'?: OxlintTypedRuleEntry<[]>;
  /**
   * Textarea resizing is disabled
   * @see https://react.doctor/docs/rules/react-doctor/no-nonresizable-textarea
   */
  'react-doctor/no-nonresizable-textarea'?: OxlintTypedRuleEntry<[]>;
  /**
   * Nullish coalescing swallowed by adjacent arithmetic
   * @see https://react.doctor/docs/rules/react-doctor/no-nullish-coalescing-arithmetic-precedence
   */
  'react-doctor/no-nullish-coalescing-arithmetic-precedence'?: OxlintTypedRuleEntry<[]>;
  /**
   * Styled numbers are used as section decoration
   * @see https://react.doctor/docs/rules/react-doctor/no-numbered-section-markers
   */
  'react-doctor/no-numbered-section-markers'?: OxlintTypedRuleEntry<[]>;
  /**
   * Object.keys/values/entries on maybe-undefined value
   * @see https://react.doctor/docs/rules/react-doctor/no-object-keys-values-entries-on-maybe-undefined
   */
  'react-doctor/no-object-keys-values-entries-on-maybe-undefined'?: OxlintTypedRuleEntry<[]>;
  /**
   * Object or lossy array coerced in a template literal
   * @see https://react.doctor/docs/rules/react-doctor/no-object-or-array-coerced-to-string-in-template-literal
   */
  'react-doctor/no-object-or-array-coerced-to-string-in-template-literal'?: OxlintTypedRuleEntry<[]>;
  /**
   * outline:none removes focus ring
   * @see https://react.doctor/docs/rules/react-doctor/no-outline-none
   */
  'react-doctor/no-outline-none'?: OxlintTypedRuleEntry<[]>;
  /**
   * Hover state stacks too many effects
   * @see https://react.doctor/docs/rules/react-doctor/no-overloaded-hover-state
   */
  'react-doctor/no-overloaded-hover-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Long headline uses an oversized display scale
   * @see https://react.doctor/docs/rules/react-doctor/no-oversized-long-heading
   */
  'react-doctor/no-oversized-long-heading'?: OxlintTypedRuleEntry<[]>;
  /**
   * Text measure is too wide
   * @see https://react.doctor/docs/rules/react-doctor/no-overwide-text-measure
   */
  'react-doctor/no-overwide-text-measure'?: OxlintTypedRuleEntry<[]>;
  /**
   * Data passed to parent via effect
   * @see https://react.doctor/docs/rules/react-doctor/no-pass-data-to-parent
   */
  'react-doctor/no-pass-data-to-parent'?: OxlintTypedRuleEntry<[]>;
  /**
   * Live state pushed to parent via effect
   * @see https://react.doctor/docs/rules/react-doctor/no-pass-live-state-to-parent
   */
  'react-doctor/no-pass-live-state-to-parent'?: OxlintTypedRuleEntry<[]>;
  /**
   * Passive owner ref leaves a stale-request window
   * @see https://react.doctor/docs/rules/react-doctor/no-passive-request-owner-ref
   */
  'react-doctor/no-passive-request-owner-ref'?: OxlintTypedRuleEntry<[]>;
  /**
   * Path containment check uses a string prefix
   * @see https://react.doctor/docs/rules/react-doctor/no-path-prefix-containment
   */
  'react-doctor/no-path-prefix-containment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Permanent will-change wastes GPU
   * @see https://react.doctor/docs/rules/react-doctor/no-permanent-will-change
   */
  'react-doctor/no-permanent-will-change'?: OxlintTypedRuleEntry<[]>;
  /**
   * Navigation count uses a pill badge
   * @see https://react.doctor/docs/rules/react-doctor/no-pill-navigation-count
   */
  'react-doctor/no-pill-navigation-count'?: OxlintTypedRuleEntry<[]>;
  /**
   * Field relies on placeholder text for its label
   * @see https://react.doctor/docs/rules/react-doctor/no-placeholder-only-field
   */
  'react-doctor/no-placeholder-only-field'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page renders a placeholder persona
   * @see https://react.doctor/docs/rules/react-doctor/no-placeholder-persona-copy
   */
  'react-doctor/no-placeholder-persona-copy'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enabled control ignores pointer input
   * @see https://react.doctor/docs/rules/react-doctor/no-pointer-disabled-enabled-control
   */
  'react-doctor/no-pointer-disabled-enabled-control'?: OxlintTypedRuleEntry<[]>;
  /**
   * Children type checked at runtime
   * @see https://react.doctor/docs/rules/react-doctor/no-polymorphic-children
   */
  'react-doctor/no-polymorphic-children'?: OxlintTypedRuleEntry<[]>;
  /**
   * Predicate function used without calling it
   * @see https://react.doctor/docs/rules/react-doctor/no-predicate-function-reference-in-boolean-position
   */
  'react-doctor/no-predicate-function-reference-in-boolean-position'?: OxlintTypedRuleEntry<[]>;
  /**
   * Presentational element exposes conflicting semantics
   * @see https://react.doctor/docs/rules/react-doctor/no-presentation-role-conflict
   */
  'react-doctor/no-presentation-role-conflict'?: OxlintTypedRuleEntry<[]>;
  /**
   * preventDefault on a form or link
   * @see https://react.doctor/docs/rules/react-doctor/no-prevent-default
   */
  'react-doctor/no-prevent-default'?: OxlintTypedRuleEntry<[]>;
  /**
   * Effect promise .then sets state with no catch
   * @see https://react.doctor/docs/rules/react-doctor/no-promise-then-side-effect-in-effect-without-catch
   */
  'react-doctor/no-promise-then-side-effect-in-effect-without-catch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Parent kept in sync with a callback effect
   * @see https://react.doctor/docs/rules/react-doctor/no-prop-callback-in-effect
   */
  'react-doctor/no-prop-callback-in-effect'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prop callback invoked during render
   * @see https://react.doctor/docs/rules/react-doctor/no-prop-callback-in-render
   */
  'react-doctor/no-prop-callback-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * propTypes ignored in React 19
   * @see https://react.doctor/docs/rules/react-doctor/no-prop-types
   */
  'react-doctor/no-prop-types'?: OxlintTypedRuleEntry<[]>;
  /**
   * Decorative status dot pulses continuously
   * @see https://react.doctor/docs/rules/react-doctor/no-pulsing-status-dot
   */
  'react-doctor/no-pulsing-status-dot'?: OxlintTypedRuleEntry<[]>;
  /**
   * Pure black background
   * @see https://react.doctor/docs/rules/react-doctor/no-pure-black-background
   */
  'react-doctor/no-pure-black-background'?: OxlintTypedRuleEntry<[]>;
  /**
   * Surface uses a pure-black shadow
   * @see https://react.doctor/docs/rules/react-doctor/no-pure-black-shadow
   */
  'react-doctor/no-pure-black-shadow'?: OxlintTypedRuleEntry<[]>;
  /**
   * Saturated radial halo on a dark surface
   * @see https://react.doctor/docs/rules/react-doctor/no-radial-halo
   */
  'react-doctor/no-radial-halo'?: OxlintTypedRuleEntry<[]>;
  /**
   * Random value used as a key
   * @see https://react.doctor/docs/rules/react-doctor/no-random-key
   */
  'react-doctor/no-random-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * React.Children is fragile when child shape changes
   * @see https://react.doctor/docs/rules/react-doctor/no-react-children
   */
  'react-doctor/no-react-children'?: OxlintTypedRuleEntry<[]>;
  /**
   * Deprecated react-dom APIs break in React 19
   * @see https://react.doctor/docs/rules/react-doctor/no-react-dom-deprecated-apis
   */
  'react-doctor/no-react-dom-deprecated-apis'?: OxlintTypedRuleEntry<[]>;
  /**
   * React 19 API migration can break callers
   * @see https://react.doctor/docs/rules/react-doctor/no-react19-deprecated-apis
   */
  'react-doctor/no-react19-deprecated-apis'?: OxlintTypedRuleEntry<[]>;
  /**
   * Reduced motion removes meaningful content
   * @see https://react.doctor/docs/rules/react-doctor/no-reduced-motion-content-removal
   */
  'react-doctor/no-reduced-motion-content-removal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redundant display utility
   * @see https://react.doctor/docs/rules/react-doctor/no-redundant-display-class
   */
  'react-doctor/no-redundant-display-class'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redundant ARIA role
   * @see https://react.doctor/docs/rules/react-doctor/no-redundant-roles
   */
  'react-doctor/no-redundant-roles'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redundant shouldComponentUpdate
   * @see https://react.doctor/docs/rules/react-doctor/no-redundant-should-component-update
   */
  'react-doctor/no-redundant-should-component-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * Title tooltip repeats visible control text
   * @see https://react.doctor/docs/rules/react-doctor/no-redundant-title-tooltip
   */
  'react-doctor/no-redundant-title-tooltip'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ref cleanup requires React 19
   * @see https://react.doctor/docs/rules/react-doctor/no-ref-callback-cleanup-before-react-19
   */
  'react-doctor/no-ref-callback-cleanup-before-react-19'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ref mutated during render
   * @see https://react.doctor/docs/rules/react-doctor/no-ref-current-in-render
   */
  'react-doctor/no-ref-current-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Component rendered by inline function call
   * @see https://react.doctor/docs/rules/react-doctor/no-render-in-render
   */
  'react-doctor/no-render-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Render-prop slots make this component hard to extend
   * @see https://react.doctor/docs/rules/react-doctor/no-render-prop-children
   */
  'react-doctor/no-render-prop-children'?: OxlintTypedRuleEntry<[]>;
  /**
   * Using ReactDOM.render return value
   * @see https://react.doctor/docs/rules/react-doctor/no-render-return-value
   */
  'react-doctor/no-render-return-value'?: OxlintTypedRuleEntry<[]>;
  /**
   * A card repeats the same text in distinct slots
   * @see https://react.doctor/docs/rules/react-doctor/no-repeated-container-text
   */
  'react-doctor/no-repeated-container-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page repeats boxed emoji as feature icons
   * @see https://react.doctor/docs/rules/react-doctor/no-repeated-emoji-tiles
   */
  'react-doctor/no-repeated-emoji-tiles'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page repeats glass panels
   * @see https://react.doctor/docs/rules/react-doctor/no-repeated-glass-surfaces
   */
  'react-doctor/no-repeated-glass-surfaces'?: OxlintTypedRuleEntry<[]>;
  /**
   * Hover scaling repeats across the page
   * @see https://react.doctor/docs/rules/react-doctor/no-repeated-hover-scale
   */
  'react-doctor/no-repeated-hover-scale'?: OxlintTypedRuleEntry<[]>;
  /**
   * Repeated tracked labels scaffold multiple sections
   * @see https://react.doctor/docs/rules/react-doctor/no-repeated-kicker-labels
   */
  'react-doctor/no-repeated-kicker-labels'?: OxlintTypedRuleEntry<[]>;
  /**
   * Navigation repeats placeholder destinations
   * @see https://react.doctor/docs/rules/react-doctor/no-repeated-placeholder-navigation
   */
  'react-doctor/no-repeated-placeholder-navigation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Page repeats the same padded section shell
   * @see https://react.doctor/docs/rules/react-doctor/no-repeated-section-shells
   */
  'react-doctor/no-repeated-section-shells'?: OxlintTypedRuleEntry<[]>;
  /**
   * Surface uses a repeating gradient texture
   * @see https://react.doctor/docs/rules/react-doctor/no-repeating-gradient-decoration
   */
  'react-doctor/no-repeating-gradient-decoration'?: OxlintTypedRuleEntry<[]>;
  /**
   * All state reset on prop change
   * @see https://react.doctor/docs/rules/react-doctor/no-reset-all-state-on-prop-change
   */
  'react-doctor/no-reset-all-state-on-prop-change'?: OxlintTypedRuleEntry<[]>;
  /**
   * Responsive styles hide a control's accessible name
   * @see https://react.doctor/docs/rules/react-doctor/no-responsive-hidden-accessible-name
   */
  'react-doctor/no-responsive-hidden-accessible-name'?: OxlintTypedRuleEntry<[]>;
  /**
   * Animating scale from zero
   * @see https://react.doctor/docs/rules/react-doctor/no-scale-from-zero
   */
  'react-doctor/no-scale-from-zero'?: OxlintTypedRuleEntry<[]>;
  /**
   * Secret in client code
   * @see https://react.doctor/docs/rules/react-doctor/no-secrets-in-client-code
   */
  'react-doctor/no-secrets-in-client-code'?: OxlintTypedRuleEntry<[]>;
  /**
   * Effect updates its own dependency
   * @see https://react.doctor/docs/rules/react-doctor/no-self-updating-effect
   */
  'react-doctor/no-self-updating-effect'?: OxlintTypedRuleEntry<[]>;
  /**
   * Server-side image map
   * @see https://react.doctor/docs/rules/react-doctor/no-server-side-image-map
   */
  'react-doctor/no-server-side-image-map'?: OxlintTypedRuleEntry<[]>;
  /**
   * Local class state forbidden
   * @see https://react.doctor/docs/rules/react-doctor/no-set-state
   */
  'react-doctor/no-set-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unguarded asynchronous state update in an effect
   * @see https://react.doctor/docs/rules/react-doctor/no-set-state-after-await-in-effect
   */
  'react-doctor/no-set-state-after-await-in-effect'?: OxlintTypedRuleEntry<[]>;
  /**
   * setState called during render
   * @see https://react.doctor/docs/rules/react-doctor/no-set-state-in-render
   */
  'react-doctor/no-set-state-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Large illustration is assembled from primitive shapes
   * @see https://react.doctor/docs/rules/react-doctor/no-shape-assembled-illustration
   */
  'react-doctor/no-shape-assembled-illustration'?: OxlintTypedRuleEntry<[]>;
  /**
   * Side effect inside a state updater function
   * @see https://react.doctor/docs/rules/react-doctor/no-side-effect-in-state-updater-function
   */
  'react-doctor/no-side-effect-in-state-updater-function'?: OxlintTypedRuleEntry<[]>;
  /**
   * Thick one-sided stripe
   * @see https://react.doctor/docs/rules/react-doctor/no-side-tab-border
   */
  'react-doctor/no-side-tab-border'?: OxlintTypedRuleEntry<[]>;
  /**
   * Heading hierarchy skips a level
   * @see https://react.doctor/docs/rules/react-doctor/no-skipped-heading-level
   */
  'react-doctor/no-skipped-heading-level'?: OxlintTypedRuleEntry<[]>;
  /**
   * Form control text is smaller than 16px
   * @see https://react.doctor/docs/rules/react-doctor/no-small-form-control-text
   */
  'react-doctor/no-small-form-control-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Smooth scrolling ignores reduced motion
   * @see https://react.doctor/docs/rules/react-doctor/no-smooth-scroll-without-reduced-motion
   */
  'react-doctor/no-smooth-scroll-without-reduced-motion'?: OxlintTypedRuleEntry<[]>;
  /**
   * Accumulator spread in reduce is quadratic
   * @see https://react.doctor/docs/rules/react-doctor/no-spread-accumulator-in-reduce
   */
  'react-doctor/no-spread-accumulator-in-reduce'?: OxlintTypedRuleEntry<[]>;
  /**
   * Spread props over defaults can clobber with undefined
   * @see https://react.doctor/docs/rules/react-doctor/no-spread-props-over-defaults-clobbers-with-undefined
   */
  'react-doctor/no-spread-props-over-defaults-clobbers-with-undefined'?: OxlintTypedRuleEntry<[]>;
  /**
   * Responsive image omits sizes
   * @see https://react.doctor/docs/rules/react-doctor/no-srcset-without-sizes
   */
  'react-doctor/no-srcset-without-sizes'?: OxlintTypedRuleEntry<[]>;
  /**
   * Cleared timer ref keeps the stale id
   * @see https://react.doctor/docs/rules/react-doctor/no-stale-timer-ref
   */
  'react-doctor/no-stale-timer-ref'?: OxlintTypedRuleEntry<[]>;
  /**
   * Interaction on static element
   * @see https://react.doctor/docs/rules/react-doctor/no-static-element-interactions
   */
  'react-doctor/no-static-element-interactions'?: OxlintTypedRuleEntry<[]>;
  /**
   * MotionConfig always ignores reduced motion
   * @see https://react.doctor/docs/rules/react-doctor/no-static-motion-config-never
   */
  'react-doctor/no-static-motion-config-never'?: OxlintTypedRuleEntry<[]>;
  /**
   * String true/false on a boolean attribute
   * @see https://react.doctor/docs/rules/react-doctor/no-string-false-on-boolean-attribute
   */
  'react-doctor/no-string-false-on-boolean-attribute'?: OxlintTypedRuleEntry<[]>;
  /**
   * String refs are legacy and fragile
   * @see https://react.doctor/docs/rules/react-doctor/no-string-refs
   */
  'react-doctor/no-string-refs'?: OxlintTypedRuleEntry<[]>;
  /**
   * currentColor fights a fill/stroke class
   * @see https://react.doctor/docs/rules/react-doctor/no-svg-currentcolor-with-fill-class
   */
  'react-doctor/no-svg-currentcolor-with-fill-class'?: OxlintTypedRuleEntry<[]>;
  /**
   * Text button uses symmetric padding
   * @see https://react.doctor/docs/rules/react-doctor/no-symmetric-text-button-padding
   */
  'react-doctor/no-symmetric-text-button-padding'?: OxlintTypedRuleEntry<[]>;
  /**
   * Synchronous XMLHttpRequest
   * @see https://react.doctor/docs/rules/react-doctor/no-sync-xhr
   */
  'react-doctor/no-sync-xhr'?: OxlintTypedRuleEntry<[]>;
  /**
   * Animating a layout property
   * @see https://react.doctor/docs/rules/react-doctor/no-tailwind-layout-transition
   */
  'react-doctor/no-tailwind-layout-transition'?: OxlintTypedRuleEntry<[]>;
  /**
   * this used in function component
   * @see https://react.doctor/docs/rules/react-doctor/no-this-in-sfc
   */
  'react-doctor/no-this-in-sfc'?: OxlintTypedRuleEntry<[]>;
  /**
   * Long all-caps heading has collision-prone leading
   * @see https://react.doctor/docs/rules/react-doctor/no-tight-all-caps-heading
   */
  'react-doctor/no-tight-all-caps-heading'?: OxlintTypedRuleEntry<[]>;
  /**
   * Body copy has cramped line spacing
   * @see https://react.doctor/docs/rules/react-doctor/no-tight-body-leading
   */
  'react-doctor/no-tight-body-leading'?: OxlintTypedRuleEntry<[]>;
  /**
   * Display heading uses the tightest tracking preset
   * @see https://react.doctor/docs/rules/react-doctor/no-tight-display-tracking
   */
  'react-doctor/no-tight-display-tracking'?: OxlintTypedRuleEntry<[]>;
  /**
   * Text is too small
   * @see https://react.doctor/docs/rules/react-doctor/no-tiny-text
   */
  'react-doctor/no-tiny-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tiny label combines uppercase text and decorative tracking
   * @see https://react.doctor/docs/rules/react-doctor/no-tiny-uppercase-tracked-label
   */
  'react-doctor/no-tiny-uppercase-tracked-label'?: OxlintTypedRuleEntry<[]>;
  /**
   * transition: all animates everything
   * @see https://react.doctor/docs/rules/react-doctor/no-transition-all
   */
  'react-doctor/no-transition-all'?: OxlintTypedRuleEntry<[]>;
  /**
   * Composite widget state feedback is delayed
   * @see https://react.doctor/docs/rules/react-doctor/no-transitioned-composite-widget-state
   */
  'react-doctor/no-transitioned-composite-widget-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Focus indicator animates into view
   * @see https://react.doctor/docs/rules/react-doctor/no-transitioned-focus-ring
   */
  'react-doctor/no-transitioned-focus-ring'?: OxlintTypedRuleEntry<[]>;
  /**
   * Animation frame loop has no stop path
   * @see https://react.doctor/docs/rules/react-doctor/no-unbounded-animation-frame-loop
   */
  'react-doctor/no-unbounded-animation-frame-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Uncontrolled input value
   * @see https://react.doctor/docs/rules/react-doctor/no-uncontrolled-input
   */
  'react-doctor/no-uncontrolled-input'?: OxlintTypedRuleEntry<[]>;
  /**
   * Render-blocking third-party script
   * @see https://react.doctor/docs/rules/react-doctor/no-undeferred-third-party
   */
  'react-doctor/no-undeferred-third-party'?: OxlintTypedRuleEntry<[]>;
  /**
   * Icon button target is smaller than 24px
   * @see https://react.doctor/docs/rules/react-doctor/no-undersized-icon-button
   */
  'react-doctor/no-undersized-icon-button'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unescaped dynamic string in RegExp constructor
   * @see https://react.doctor/docs/rules/react-doctor/no-unescaped-dynamic-string-in-regexp
   */
  'react-doctor/no-unescaped-dynamic-string-in-regexp'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unescaped entities in JSX
   * @see https://react.doctor/docs/rules/react-doctor/no-unescaped-entities
   */
  'react-doctor/no-unescaped-entities'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tailwind animation ignores reduced motion
   * @see https://react.doctor/docs/rules/react-doctor/no-ungated-tailwind-animation
   */
  'react-doctor/no-ungated-tailwind-animation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Browser global read at module scope
   * @see https://react.doctor/docs/rules/react-doctor/no-unguarded-browser-global-at-module-scope
   */
  'react-doctor/no-unguarded-browser-global-at-module-scope'?: OxlintTypedRuleEntry<[]>;
  /**
   * Browser global read during server render
   * @see https://react.doctor/docs/rules/react-doctor/no-unguarded-browser-global-in-render-or-hook-init
   */
  'react-doctor/no-unguarded-browser-global-in-render-or-hook-init'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unguarded numeric parse of an input value
   * @see https://react.doctor/docs/rules/react-doctor/no-unguarded-numeric-input-parse
   */
  'react-doctor/no-unguarded-numeric-input-parse'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unguarded call to a throwing parse API
   * @see https://react.doctor/docs/rules/react-doctor/no-unguarded-throwing-parse-call
   */
  'react-doctor/no-unguarded-throwing-parse-call'?: OxlintTypedRuleEntry<[]>;
  /**
   * Feature grid repeats one card recipe
   * @see https://react.doctor/docs/rules/react-doctor/no-uniform-feature-card-grid
   */
  'react-doctor/no-uniform-feature-card-grid'?: OxlintTypedRuleEntry<[]>;
  /**
   * Uninformative aria-label
   * @see https://react.doctor/docs/rules/react-doctor/no-uninformative-aria-label
   */
  'react-doctor/no-uninformative-aria-label'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unknown DOM property
   * @see https://react.doctor/docs/rules/react-doctor/no-unknown-property
   */
  'react-doctor/no-unknown-property'?: OxlintTypedRuleEntry<[]>;
  /**
   * Stale async response clears newer request state
   * @see https://react.doctor/docs/rules/react-doctor/no-unowned-async-error-clear
   */
  'react-doctor/no-unowned-async-error-clear'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unsafe legacy lifecycle method
   * @see https://react.doctor/docs/rules/react-doctor/no-unsafe
   */
  'react-doctor/no-unsafe'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unsafe JSON.parse dereference
   * @see https://react.doctor/docs/rules/react-doctor/no-unsafe-json-parse
   */
  'react-doctor/no-unsafe-json-parse'?: OxlintTypedRuleEntry<[]>;
  /**
   * Component defined inside a component
   * @see https://react.doctor/docs/rules/react-doctor/no-unstable-nested-components
   */
  'react-doctor/no-unstable-nested-components'?: OxlintTypedRuleEntry<[]>;
  /**
   * Scroll handler drives animation every event
   * @see https://react.doctor/docs/rules/react-doctor/no-unthrottled-scroll-mutation
   */
  'react-doctor/no-unthrottled-scroll-mutation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Short label uses uppercase monospace styling
   * @see https://react.doctor/docs/rules/react-doctor/no-uppercase-mono-label
   */
  'react-doctor/no-uppercase-mono-label'?: OxlintTypedRuleEntry<[]>;
  /**
   * Navigation label uses uppercase tracking
   * @see https://react.doctor/docs/rules/react-doctor/no-uppercase-tracked-navigation-label
   */
  'react-doctor/no-uppercase-tracked-navigation-label'?: OxlintTypedRuleEntry<[]>;
  /**
   * useMemo on a cheap value
   * @see https://react.doctor/docs/rules/react-doctor/no-usememo-simple-expression
   */
  'react-doctor/no-usememo-simple-expression'?: OxlintTypedRuleEntry<[]>;
  /**
   * Whole-object param default loses per-key defaults
   * @see https://react.doctor/docs/rules/react-doctor/no-whole-object-default-losing-per-key-defaults
   */
  'react-doctor/no-whole-object-default-losing-per-key-defaults'?: OxlintTypedRuleEntry<[]>;
  /**
   * Whole props object in deps while only members are read
   * @see https://react.doctor/docs/rules/react-doctor/no-whole-object-dep-with-member-reads
   */
  'react-doctor/no-whole-object-dep-with-member-reads'?: OxlintTypedRuleEntry<[]>;
  /**
   * Wide letter spacing on body text
   * @see https://react.doctor/docs/rules/react-doctor/no-wide-letter-spacing
   */
  'react-doctor/no-wide-letter-spacing'?: OxlintTypedRuleEntry<[]>;
  /**
   * setState in componentWillUpdate
   * @see https://react.doctor/docs/rules/react-doctor/no-will-update-set-state
   */
  'react-doctor/no-will-update-set-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Excessively high z-index
   * @see https://react.doctor/docs/rules/react-doctor/no-z-index-9999
   */
  'react-doctor/no-z-index-9999'?: OxlintTypedRuleEntry<[]>;
  /**
   * NoSQL query accepts operator-shaped input
   * @see https://react.doctor/docs/rules/react-doctor/nosql-injection-risk
   */
  'react-doctor/nosql-injection-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Non-component export in component file
   * @see https://react.doctor/docs/rules/react-doctor/only-export-components
   */
  'react-doctor/only-export-components'?: OxlintTypedRuleEntry<[]>;
  /**
   * Secret-like package metadata
   * @see https://react.doctor/docs/rules/react-doctor/package-metadata-secret
   */
  'react-doctor/package-metadata-secret'?: OxlintTypedRuleEntry<[]>;
  /**
   * Filesystem path uses caller input
   * @see https://react.doctor/docs/rules/react-doctor/path-traversal-risk
   */
  'react-doctor/path-traversal-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Plugin or updater trust boundary risk
   * @see https://react.doctor/docs/rules/react-doctor/plugin-update-trust-risk
   */
  'react-doctor/plugin-update-trust-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Captured pointer interaction has no cancellation path
   * @see https://react.doctor/docs/rules/react-doctor/pointer-capture-needs-cancel-handler
   */
  'react-doctor/pointer-capture-needs-cancel-handler'?: OxlintTypedRuleEntry<[]>;
  /**
   * postMessage handler without origin check
   * @see https://react.doctor/docs/rules/react-doctor/postmessage-origin-risk
   */
  'react-doctor/postmessage-origin-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Array methods on Preact children can crash
   * @see https://react.doctor/docs/rules/react-doctor/preact-no-children-length
   */
  'react-doctor/preact-no-children-length'?: OxlintTypedRuleEntry<[]>;
  /**
   * React hook imports break pure Preact hook state
   * @see https://react.doctor/docs/rules/react-doctor/preact-no-react-hooks-import
   */
  'react-doctor/preact-no-react-hooks-import'?: OxlintTypedRuleEntry<[]>;
  /**
   * render() reads props from arguments
   * @see https://react.doctor/docs/rules/react-doctor/preact-no-render-arguments
   */
  'react-doctor/preact-no-render-arguments'?: OxlintTypedRuleEntry<[]>;
  /**
   * onDoubleClick instead of onDblClick
   * @see https://react.doctor/docs/rules/react-doctor/preact-prefer-ondblclick
   */
  'react-doctor/preact-prefer-ondblclick'?: OxlintTypedRuleEntry<[]>;
  /**
   * onChange instead of onInput
   * @see https://react.doctor/docs/rules/react-doctor/preact-prefer-oninput
   */
  'react-doctor/preact-prefer-oninput'?: OxlintTypedRuleEntry<[]>;
  /**
   * Use dvh instead of vh for full height
   * @see https://react.doctor/docs/rules/react-doctor/prefer-dvh-over-vh
   */
  'react-doctor/prefer-dvh-over-vh'?: OxlintTypedRuleEntry<[]>;
  /**
   * Heavy library loaded eagerly
   * @see https://react.doctor/docs/rules/react-doctor/prefer-dynamic-import
   */
  'react-doctor/prefer-dynamic-import'?: OxlintTypedRuleEntry<[]>;
  /**
   * createClass instead of ES6 class
   * @see https://react.doctor/docs/rules/react-doctor/prefer-es6-class
   */
  'react-doctor/prefer-es6-class'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prefer explicit variant components
   * @see https://react.doctor/docs/rules/react-doctor/prefer-explicit-variants
   */
  'react-doctor/prefer-explicit-variants'?: OxlintTypedRuleEntry<[]>;
  /**
   * Class component instead of function
   * @see https://react.doctor/docs/rules/react-doctor/prefer-function-component
   */
  'react-doctor/prefer-function-component'?: OxlintTypedRuleEntry<[]>;
  /**
   * Custom modal instead of dialog
   * @see https://react.doctor/docs/rules/react-doctor/prefer-html-dialog
   */
  'react-doctor/prefer-html-dialog'?: OxlintTypedRuleEntry<[]>;
  /**
   * Pure function rebuilt every render
   * @see https://react.doctor/docs/rules/react-doctor/prefer-module-scope-pure-function
   */
  'react-doctor/prefer-module-scope-pure-function'?: OxlintTypedRuleEntry<[]>;
  /**
   * Static value rebuilt every render
   * @see https://react.doctor/docs/rules/react-doctor/prefer-module-scope-static-value
   */
  'react-doctor/prefer-module-scope-static-value'?: OxlintTypedRuleEntry<[]>;
  /**
   * Motion individual transforms miss compositor acceleration
   * @see https://react.doctor/docs/rules/react-doctor/prefer-motion-transform-property
   */
  'react-doctor/prefer-motion-transform-property'?: OxlintTypedRuleEntry<[]>;
  /**
   * Empty fallback rebuilt each render
   * @see https://react.doctor/docs/rules/react-doctor/prefer-stable-empty-fallback
   */
  'react-doctor/prefer-stable-empty-fallback'?: OxlintTypedRuleEntry<[]>;
  /**
   * Changing table numbers use proportional figures
   * @see https://react.doctor/docs/rules/react-doctor/prefer-tabular-numeric-data
   */
  'react-doctor/prefer-tabular-numeric-data'?: OxlintTypedRuleEntry<[]>;
  /**
   * Role used instead of HTML tag
   * @see https://react.doctor/docs/rules/react-doctor/prefer-tag-over-role
   */
  'react-doctor/prefer-tag-over-role'?: OxlintTypedRuleEntry<[]>;
  /**
   * Use truncate shorthand
   * @see https://react.doctor/docs/rules/react-doctor/prefer-truncate-shorthand
   */
  'react-doctor/prefer-truncate-shorthand'?: OxlintTypedRuleEntry<[]>;
  /**
   * Effect re-subscribes on a changing callback
   * @see https://react.doctor/docs/rules/react-doctor/prefer-use-effect-event
   */
  'react-doctor/prefer-use-effect-event'?: OxlintTypedRuleEntry<[]>;
  /**
   * Hand-rolled external store subscription
   * @see https://react.doctor/docs/rules/react-doctor/prefer-use-sync-external-store
   */
  'react-doctor/prefer-use-sync-external-store'?: OxlintTypedRuleEntry<[]>;
  /**
   * Many related useState calls
   * @see https://react.doctor/docs/rules/react-doctor/prefer-useReducer
   */
  'react-doctor/prefer-useReducer'?: OxlintTypedRuleEntry<[]>;
  /**
   * Public debug artifact
   * @see https://react.doctor/docs/rules/react-doctor/public-debug-artifact
   */
  'react-doctor/public-debug-artifact'?: OxlintTypedRuleEntry<[]>;
  /**
   * Secret-like public env variable
   * @see https://react.doctor/docs/rules/react-doctor/public-env-secret-name
   */
  'react-doctor/public-env-secret-name'?: OxlintTypedRuleEntry<[]>;
  /**
   * Spreading a whole query result subscribes to every field
   * @see https://react.doctor/docs/rules/react-doctor/query-destructure-result
   */
  'react-doctor/query-destructure-result'?: OxlintTypedRuleEntry<[]>;
  /**
   * Floating mutateAsync rejection
   * @see https://react.doctor/docs/rules/react-doctor/query-floating-mutate-async
   */
  'react-doctor/query-floating-mutate-async'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mutation without cache invalidation
   * @see https://react.doctor/docs/rules/react-doctor/query-mutation-missing-invalidation
   */
  'react-doctor/query-mutation-missing-invalidation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mutation driven from an effect as a read
   * @see https://react.doctor/docs/rules/react-doctor/query-no-mutation-in-effect-as-read
   */
  'react-doctor/query-no-mutation-in-effect-as-read'?: OxlintTypedRuleEntry<[]>;
  /**
   * Query refetch inside useEffect
   * @see https://react.doctor/docs/rules/react-doctor/query-no-query-in-effect
   */
  'react-doctor/query-no-query-in-effect'?: OxlintTypedRuleEntry<[]>;
  /**
   * Rest destructuring on query result
   * @see https://react.doctor/docs/rules/react-doctor/query-no-rest-destructuring
   */
  'react-doctor/query-no-rest-destructuring'?: OxlintTypedRuleEntry<[]>;
  /**
   * useQuery used for mutation
   * @see https://react.doctor/docs/rules/react-doctor/query-no-usequery-for-mutation
   */
  'react-doctor/query-no-usequery-for-mutation'?: OxlintTypedRuleEntry<[]>;
  /**
   * queryFn returns no value
   * @see https://react.doctor/docs/rules/react-doctor/query-no-void-query-fn
   */
  'react-doctor/query-no-void-query-fn'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unstable QueryClient in component
   * @see https://react.doctor/docs/rules/react-doctor/query-stable-query-client
   */
  'react-doctor/query-stable-query-client'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unbounded device pixel ratio
   * @see https://react.doctor/docs/rules/react-doctor/r3f-cap-device-pixel-ratio
   */
  'react-doctor/r3f-cap-device-pixel-ratio'?: OxlintTypedRuleEntry<[]>;
  /**
   * Too many shadow-casting point lights
   * @see https://react.doctor/docs/rules/react-doctor/r3f-limit-shadowed-point-lights
   */
  'react-doctor/r3f-limit-shadowed-point-lights'?: OxlintTypedRuleEntry<[]>;
  /**
   * Clock advanced inside useFrame
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-advancing-clock-in-use-frame
   */
  'react-doctor/r3f-no-advancing-clock-in-use-frame'?: OxlintTypedRuleEntry<[]>;
  /**
   * Allocation inside an R3F pointer-move handler
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-allocation-in-pointer-move
   */
  'react-doctor/r3f-no-allocation-in-pointer-move'?: OxlintTypedRuleEntry<[]>;
  /**
   * Async useFrame callback
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-async-use-frame
   */
  'react-doctor/r3f-no-async-use-frame'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js clone inside useFrame
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-clone-in-use-frame
   */
  'react-doctor/r3f-no-clone-in-use-frame'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F shader precompilation inside useFrame
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-compile-in-use-frame
   */
  'react-doctor/r3f-no-compile-in-use-frame'?: OxlintTypedRuleEntry<[]>;
  /**
   * useThree selector reads a mutable Three.js field
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-deep-use-three-selector
   */
  'react-doctor/r3f-no-deep-use-three-selector'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disposal of a cached R3F loader asset
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-dispose-loader-cache
   */
  'react-doctor/r3f-no-dispose-loader-cache'?: OxlintTypedRuleEntry<[]>;
  /**
   * Primitive object mounted twice
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-duplicate-primitive-object
   */
  'react-doctor/r3f-no-duplicate-primitive-object'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F catalogue extension during render
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-extend-in-render
   */
  'react-doctor/r3f-no-extend-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Whole Three.js namespace registered with R3F
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-extend-three-namespace
   */
  'react-doctor/r3f-no-extend-three-namespace'?: OxlintTypedRuleEntry<[]>;
  /**
   * Fresh R3F portal container
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-fresh-portal-container
   */
  'react-doctor/r3f-no-fresh-portal-container'?: OxlintTypedRuleEntry<[]>;
  /**
   * Fresh useThree selector result
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-fresh-use-three-selector
   */
  'react-doctor/r3f-no-fresh-use-three-selector'?: OxlintTypedRuleEntry<[]>;
  /**
   * PBR prop ignored by R3F meshBasicMaterial
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-ignored-basic-material-properties
   */
  'react-doctor/r3f-no-ignored-basic-material-properties'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F GPU renderer ignores line width
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-ignored-linewidth
   */
  'react-doctor/r3f-no-ignored-linewidth'?: OxlintTypedRuleEntry<[]>;
  /**
   * Imperative attachment of an R3F-managed ref
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-imperative-attach-of-managed-ref
   */
  'react-doctor/r3f-no-imperative-attach-of-managed-ref'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inline primitive object
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-inline-primitive-object
   */
  'react-doctor/r3f-no-inline-primitive-object'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inline R3F resource prop
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-inline-resource-prop
   */
  'react-doctor/r3f-no-inline-resource-prop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Private R3F import
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-internal-imports
   */
  'react-doctor/r3f-no-internal-imports'?: OxlintTypedRuleEntry<[]>;
  /**
   * Manual resize loop for an R3F-owned renderer
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-manual-canvas-resize
   */
  'react-doctor/r3f-no-manual-canvas-resize'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mutation of a cached R3F loader asset
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-mutate-loader-cache
   */
  'react-doctor/r3f-no-mutate-loader-cache'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F uniform prop source mutated after being copied
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-mutate-uniform-prop-source-in-use-frame
   */
  'react-doctor/r3f-no-mutate-uniform-prop-source-in-use-frame'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mutation of shared R3F pointer-event data
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-mutating-pointer-event-data
   */
  'react-doctor/r3f-no-mutating-pointer-event-data'?: OxlintTypedRuleEntry<[]>;
  /**
   * Allocation inside useFrame
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-new-in-use-frame
   */
  'react-doctor/r3f-no-new-in-use-frame'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ignored normalization on R3F float attribute
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-normalized-float-buffer-attribute
   */
  'react-doctor/r3f-no-normalized-float-buffer-attribute'?: OxlintTypedRuleEntry<[]>;
  /**
   * Nullish R3F loader input
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-null-loader-input
   */
  'react-doctor/r3f-no-null-loader-input'?: OxlintTypedRuleEntry<[]>;
  /**
   * Pointer capture called on an R3F scene object
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-object-pointer-capture
   */
  'react-doctor/r3f-no-object-pointer-capture'?: OxlintTypedRuleEntry<[]>;
  /**
   * Competing animation loop alongside useFrame
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-recursive-raf-with-use-frame
   */
  'react-doctor/r3f-no-recursive-raf-with-use-frame'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F shader configuration mutates every frame
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-shader-configuration-mutation-in-use-frame
   */
  'react-doctor/r3f-no-shader-configuration-mutation-in-use-frame'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F light cannot cast shadows
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-shadows-on-unsupported-light
   */
  'react-doctor/r3f-no-shadows-on-unsupported-light'?: OxlintTypedRuleEntry<[]>;
  /**
   * React state update inside an R3F pointer-move handler
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-state-in-pointer-move
   */
  'react-doctor/r3f-no-state-in-pointer-move'?: OxlintTypedRuleEntry<[]>;
  /**
   * React state update inside useFrame
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-state-in-use-frame
   */
  'react-doctor/r3f-no-state-in-use-frame'?: OxlintTypedRuleEntry<[]>;
  /**
   * Synchronous readback inside useFrame
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-sync-readback-in-use-frame
   */
  'react-doctor/r3f-no-sync-readback-in-use-frame'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unstable R3F constructor args
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-unstable-args
   */
  'react-doctor/r3f-no-unstable-args'?: OxlintTypedRuleEntry<[]>;
  /**
   * Dependency array passed to useFrame
   * @see https://react.doctor/docs/rules/react-doctor/r3f-no-use-frame-dependency-array
   */
  'react-doctor/r3f-no-use-frame-dependency-array'?: OxlintTypedRuleEntry<[]>;
  /**
   * Per-instance CPU transform animation in R3F useFrame
   * @see https://react.doctor/docs/rules/react-doctor/r3f-prefer-gpu-instanced-animation
   */
  'react-doctor/r3f-prefer-gpu-instanced-animation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Per-vertex CPU animation in R3F useFrame
   * @see https://react.doctor/docs/rules/react-doctor/r3f-prefer-gpu-position-animation
   */
  'react-doctor/r3f-prefer-gpu-position-animation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Repeated R3F meshes use separate draw calls
   * @see https://react.doctor/docs/rules/react-doctor/r3f-prefer-instanced-mesh
   */
  'react-doctor/r3f-prefer-instanced-mesh'?: OxlintTypedRuleEntry<[]>;
  /**
   * Imperative Three.js loader in a React effect
   * @see https://react.doctor/docs/rules/react-doctor/r3f-prefer-use-loader
   */
  'react-doctor/r3f-prefer-use-loader'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F animation mixer is never advanced
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-animation-mixer-update
   */
  'react-doctor/r3f-require-animation-mixer-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F changed data texture is not marked for upload
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-data-texture-update
   */
  'react-doctor/r3f-require-data-texture-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F per-frame buffer upload keeps static usage
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-dynamic-buffer-usage
   */
  'react-doctor/r3f-require-dynamic-buffer-usage'?: OxlintTypedRuleEntry<[]>;
  /**
   * Metal R3F material has no environment
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-environment-for-metal
   */
  'react-doctor/r3f-require-environment-for-metal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Frame-rate-dependent animation
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-frame-delta
   */
  'react-doctor/r3f-require-frame-delta'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unreleased global R3F render-loop effect
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-global-effect-cleanup
   */
  'react-doctor/r3f-require-global-effect-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Instanced mesh buffer is not marked for upload
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-instanced-buffer-update
   */
  'react-doctor/r3f-require-instanced-buffer-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F PBR material has no lighting source
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-lighting-for-pbr
   */
  'react-doctor/r3f-require-lighting-for-pbr'?: OxlintTypedRuleEntry<[]>;
  /**
   * Normal-mapped R3F geometry has no normals
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-lit-material-normals
   */
  'react-doctor/r3f-require-lit-material-normals'?: OxlintTypedRuleEntry<[]>;
  /**
   * Locally owned Three.js texture is not disposed
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-owned-texture-cleanup
   */
  'react-doctor/r3f-require-owned-texture-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F position buffer is not marked for upload
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-position-buffer-update
   */
  'react-doctor/r3f-require-position-buffer-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * Missing camera projection-matrix update
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-projection-matrix-update
   */
  'react-doctor/r3f-require-projection-matrix-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F renderer leaves an offscreen target bound
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-render-target-reset
   */
  'react-doctor/r3f-require-render-target-reset'?: OxlintTypedRuleEntry<[]>;
  /**
   * Positive useFrame priority without a render
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-render-with-positive-priority
   */
  'react-doctor/r3f-require-render-with-positive-priority'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F root without unmount cleanup
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-root-unmount
   */
  'react-doctor/r3f-require-root-unmount'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F shadow caster without Canvas shadow maps
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-shadows-enabled
   */
  'react-doctor/r3f-require-shadows-enabled'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F material opacity is ignored
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-transparent-for-opacity
   */
  'react-doctor/r3f-require-transparent-for-opacity'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mapped R3F mesh geometry has no UVs
   * @see https://react.doctor/docs/rules/react-doctor/r3f-require-uv-for-texture-map
   */
  'react-doctor/r3f-require-uv-for-texture-map'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F texture repeat without repeat wrapping
   * @see https://react.doctor/docs/rules/react-doctor/r3f-texture-repeat-requires-wrapping
   */
  'react-doctor/r3f-texture-repeat-requires-wrapping'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F buffer attribute has a partial final item
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-buffer-attribute-array-length
   */
  'react-doctor/r3f-valid-buffer-attribute-array-length'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid R3F buffer attribute item size
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-buffer-attribute-item-size
   */
  'react-doctor/r3f-valid-buffer-attribute-item-size'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F fog has invalid range parameters
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-fog-parameters
   */
  'react-doctor/r3f-valid-fog-parameters'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F material opacity outside its normalized range
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-material-opacity
   */
  'react-doctor/r3f-valid-material-opacity'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid R3F orthographic camera
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-orthographic-camera
   */
  'react-doctor/r3f-valid-orthographic-camera'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F PBR material factor outside its normalized range
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-pbr-material-properties
   */
  'react-doctor/r3f-valid-pbr-material-properties'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid R3F perspective camera
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-perspective-camera
   */
  'react-doctor/r3f-valid-perspective-camera'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid R3F physical material property
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-physical-material-properties
   */
  'react-doctor/r3f-valid-physical-material-properties'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid R3F raycaster distance range
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-raycaster-range
   */
  'react-doctor/r3f-valid-raycaster-range'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid R3F shadow map size
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-shadow-map-size
   */
  'react-doctor/r3f-valid-shadow-map-size'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid R3F spotlight cone
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-spot-light-properties
   */
  'react-doctor/r3f-valid-spot-light-properties'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F texture has an incompatible color space
   * @see https://react.doctor/docs/rules/react-doctor/r3f-valid-texture-color-space
   */
  'react-doctor/r3f-valid-texture-color-space'?: OxlintTypedRuleEntry<[]>;
  /**
   * Incompatible R3F Canvas renderer prop
   * @see https://react.doctor/docs/rules/react-doctor/r3f-webgpu-canvas-prop-compatibility
   */
  'react-doctor/r3f-webgpu-canvas-prop-compatibility'?: OxlintTypedRuleEntry<[]>;
  /**
   * WebGPU root reads deprecated gl state
   * @see https://react.doctor/docs/rules/react-doctor/r3f-webgpu-no-gl-state
   */
  'react-doctor/r3f-webgpu-no-gl-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F WebGPU high precision conflicts with instanced meshes
   * @see https://react.doctor/docs/rules/react-doctor/r3f-webgpu-no-high-precision-instancing
   */
  'react-doctor/r3f-webgpu-no-high-precision-instancing'?: OxlintTypedRuleEntry<[]>;
  /**
   * JavaScript branch reads a TSL uniform value
   * @see https://react.doctor/docs/rules/react-doctor/r3f-webgpu-no-js-uniform-branch
   */
  'react-doctor/r3f-webgpu-no-js-uniform-branch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Legacy EffectComposer inside an R3F WebGPU Canvas
   * @see https://react.doctor/docs/rules/react-doctor/r3f-webgpu-no-legacy-effect-composer
   */
  'react-doctor/r3f-webgpu-no-legacy-effect-composer'?: OxlintTypedRuleEntry<[]>;
  /**
   * Legacy shader material API inside an R3F WebGPU Canvas
   * @see https://react.doctor/docs/rules/react-doctor/r3f-webgpu-no-legacy-material-api
   */
  'react-doctor/r3f-webgpu-no-legacy-material-api'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unregistered WebGPU pipeline pass
   * @see https://react.doctor/docs/rules/react-doctor/r3f-webgpu-no-unregistered-pipeline-pass
   */
  'react-doctor/r3f-webgpu-no-unregistered-pipeline-pass'?: OxlintTypedRuleEntry<[]>;
  /**
   * R3F WebGPU factory skips asynchronous initialization
   * @see https://react.doctor/docs/rules/react-doctor/r3f-webgpu-require-async-init
   */
  'react-doctor/r3f-webgpu-require-async-init'?: OxlintTypedRuleEntry<[]>;
  /**
   * Radio input missing name
   * @see https://react.doctor/docs/rules/react-doctor/radio-input-missing-name
   */
  'react-doctor/radio-input-missing-name'?: OxlintTypedRuleEntry<[]>;
  /**
   * Radix dialog content without a title
   * @see https://react.doctor/docs/rules/react-doctor/radix-dialog-content-requires-title
   */
  'react-doctor/radix-dialog-content-requires-title'?: OxlintTypedRuleEntry<[]>;
  /**
   * Radix tabs trigger is outside Tabs.List
   * @see https://react.doctor/docs/rules/react-doctor/radix-tabs-trigger-requires-list
   */
  'react-doctor/radix-tabs-trigger-requires-list'?: OxlintTypedRuleEntry<[]>;
  /**
   * Raw SQL built outside parameter binding
   * @see https://react.doctor/docs/rules/react-doctor/raw-sql-injection-risk
   */
  'react-doctor/raw-sql-injection-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * React Aria dialog without a heading
   * @see https://react.doctor/docs/rules/react-doctor/react-aria-dialog-requires-heading
   */
  'react-doctor/react-aria-dialog-requires-heading'?: OxlintTypedRuleEntry<[]>;
  /**
   * Manual memoization in compiler-managed code
   * @see https://react.doctor/docs/rules/react-doctor/react-compiler-no-manual-memoization
   */
  'react-doctor/react-compiler-no-manual-memoization'?: OxlintTypedRuleEntry<[]>;
  /**
   * React not in scope for JSX
   * @see https://react.doctor/docs/rules/react-doctor/react-in-jsx-scope
   */
  'react-doctor/react-in-jsx-scope'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unsanitized raw HTML in React Markdown
   * @see https://react.doctor/docs/rules/react-doctor/react-markdown-unsanitized-raw-html
   */
  'react-doctor/react-markdown-unsanitized-raw-html'?: OxlintTypedRuleEntry<[]>;
  /**
   * CSP nonce is not shared across server rendering
   * @see https://react.doctor/docs/rules/react-doctor/react-router-csp-nonce-consistency
   */
  'react-doctor/react-router-csp-nonce-consistency'?: OxlintTypedRuleEntry<[]>;
  /**
   * Parent path cannot match descendant routes
   * @see https://react.doctor/docs/rules/react-doctor/react-router-descendant-routes-require-splat
   */
  'react-doctor/react-router-descendant-routes-require-splat'?: OxlintTypedRuleEntry<[]>;
  /**
   * Aborted requests are reported as errors
   * @see https://react.doctor/docs/rules/react-doctor/react-router-guard-aborted-handle-error
   */
  'react-doctor/react-router-guard-aborted-handle-error'?: OxlintTypedRuleEntry<[]>;
  /**
   * Internal route uses a document navigation
   * @see https://react.doctor/docs/rules/react-doctor/react-router-internal-route-anchor
   */
  'react-doctor/react-router-internal-route-anchor'?: OxlintTypedRuleEntry<[]>;
  /**
   * Loader fetch ignores cancellation
   * @see https://react.doctor/docs/rules/react-doctor/react-router-loader-fetch-forwards-signal
   */
  'react-doctor/react-router-loader-fetch-forwards-signal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Independent loader work runs sequentially
   * @see https://react.doctor/docs/rules/react-doctor/react-router-loader-parallel-fetch
   */
  'react-doctor/react-router-loader-parallel-fetch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Nested routes have no Outlet
   * @see https://react.doctor/docs/rules/react-doctor/react-router-nested-route-requires-outlet
   */
  'react-doctor/react-router-nested-route-requires-outlet'?: OxlintTypedRuleEntry<[]>;
  /**
   * Middleware catch cannot observe downstream errors
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-catch-middleware-next
   */
  'react-doctor/react-router-no-catch-middleware-next'?: OxlintTypedRuleEntry<[]>;
  /**
   * Client-only module rendered on the server
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-client-module-in-server-render
   */
  'react-doctor/react-router-no-client-module-in-server-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Duplicate route ID
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-duplicate-route-id
   */
  'react-doctor/react-router-no-duplicate-route-id'?: OxlintTypedRuleEntry<[]>;
  /**
   * Leaf route renders nothing
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-empty-leaf-route
   */
  'react-doctor/react-router-no-empty-leaf-route'?: OxlintTypedRuleEntry<[]>;
  /**
   * Absolute child path escapes its parent
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-invalid-absolute-child-path
   */
  'react-doctor/react-router-no-invalid-absolute-child-path'?: OxlintTypedRuleEntry<[]>;
  /**
   * Immutable route property returned from lazy
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-invalid-lazy-route-properties
   */
  'react-doctor/react-router-no-invalid-lazy-route-properties'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid splat route path
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-invalid-splat-path
   */
  'react-doctor/react-router-no-invalid-splat-path'?: OxlintTypedRuleEntry<[]>;
  /**
   * Loader reads a request body
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-loader-request-body
   */
  'react-doctor/react-router-no-loader-request-body'?: OxlintTypedRuleEntry<[]>;
  /**
   * Middleware consumes the outgoing response body
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-middleware-response-body-consumption
   */
  'react-doctor/react-router-no-middleware-response-body-consumption'?: OxlintTypedRuleEntry<[]>;
  /**
   * Multiple blockers in one component
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-multiple-blockers
   */
  'react-doctor/react-router-no-multiple-blockers'?: OxlintTypedRuleEntry<[]>;
  /**
   * Middleware continuation called twice
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-multiple-middleware-next
   */
  'react-doctor/react-router-no-multiple-middleware-next'?: OxlintTypedRuleEntry<[]>;
  /**
   * Search params updated multiple times
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-multiple-set-search-params-in-tick
   */
  'react-doctor/react-router-no-multiple-set-search-params-in-tick'?: OxlintTypedRuleEntry<[]>;
  /**
   * navigate() called during render
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-navigate-in-render
   */
  'react-doctor/react-router-no-navigate-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Router nested inside another router
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-nested-router
   */
  'react-doctor/react-router-no-nested-router'?: OxlintTypedRuleEntry<[]>;
  /**
   * redirect() inside try-catch
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-redirect-in-try-catch
   */
  'react-doctor/react-router-no-redirect-in-try-catch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Route module has an environment suffix
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-route-module-environment-suffix
   */
  'react-doctor/react-router-no-route-module-environment-suffix'?: OxlintTypedRuleEntry<[]>;
  /**
   * Router created during render
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-router-in-render
   */
  'react-doctor/react-router-no-router-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Loader mutates session state
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-session-mutation-in-loader
   */
  'react-doctor/react-router-no-session-mutation-in-loader'?: OxlintTypedRuleEntry<[]>;
  /**
   * Cookie expiry is fixed at module load
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-static-cookie-expires
   */
  'react-doctor/react-router-no-static-cookie-expires'?: OxlintTypedRuleEntry<[]>;
  /**
   * Search params mutated without navigation
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-unsynchronized-search-params-mutation
   */
  'react-doctor/react-router-no-unsynchronized-search-params-mutation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Error UI assumes loader data exists
   * @see https://react.doctor/docs/rules/react-doctor/react-router-no-use-loader-data-in-error-ui
   */
  'react-doctor/react-router-no-use-loader-data-in-error-ui'?: OxlintTypedRuleEntry<[]>;
  /**
   * React.lazy creates a route-module waterfall
   * @see https://react.doctor/docs/rules/react-doctor/react-router-prefer-route-lazy
   */
  'react-doctor/react-router-prefer-route-lazy'?: OxlintTypedRuleEntry<[]>;
  /**
   * Root route lacks an error boundary
   * @see https://react.doctor/docs/rules/react-doctor/react-router-require-root-error-boundary
   */
  'react-doctor/react-router-require-root-error-boundary'?: OxlintTypedRuleEntry<[]>;
  /**
   * Resource link intercepted as navigation
   * @see https://react.doctor/docs/rules/react-doctor/react-router-resource-link-requires-reload
   */
  'react-doctor/react-router-resource-link-requires-reload'?: OxlintTypedRuleEntry<[]>;
  /**
   * Transition drops a navigation promise
   * @see https://react.doctor/docs/rules/react-doctor/react-router-return-navigation-promise-in-transition
   */
  'react-doctor/react-router-return-navigation-promise-in-transition'?: OxlintTypedRuleEntry<[]>;
  /**
   * Server middleware drops the Response
   * @see https://react.doctor/docs/rules/react-doctor/react-router-server-middleware-return-response
   */
  'react-doctor/react-router-server-middleware-return-response'?: OxlintTypedRuleEntry<[]>;
  /**
   * Session mutation is not committed
   * @see https://react.doctor/docs/rules/react-doctor/react-router-session-mutation-requires-commit
   */
  'react-doctor/react-router-session-mutation-requires-commit'?: OxlintTypedRuleEntry<[]>;
  /**
   * Removed meta data field
   * @see https://react.doctor/docs/rules/react-doctor/react-router-v8-no-meta-data-field
   */
  'react-doctor/react-router-v8-no-meta-data-field'?: OxlintTypedRuleEntry<[]>;
  /**
   * Removed react-router-dom import
   * @see https://react.doctor/docs/rules/react-doctor/react-router-v8-no-react-router-dom-import
   */
  'react-doctor/react-router-v8-no-react-router-dom-import'?: OxlintTypedRuleEntry<[]>;
  /**
   * Removed React Router future flag
   * @see https://react.doctor/docs/rules/react-doctor/react-router-v8-no-removed-future-flags
   */
  'react-doctor/react-router-v8-no-removed-future-flags'?: OxlintTypedRuleEntry<[]>;
  /**
   * Contradictory route object
   * @see https://react.doctor/docs/rules/react-doctor/react-router-valid-route-object
   */
  'react-doctor/react-router-valid-route-object'?: OxlintTypedRuleEntry<[]>;
  /**
   * useSelector derives data inline
   * @see https://react.doctor/docs/rules/react-doctor/redux-useselector-inline-derivation
   */
  'react-doctor/redux-useselector-inline-derivation'?: OxlintTypedRuleEntry<[]>;
  /**
   * useSelector returns a new collection
   * @see https://react.doctor/docs/rules/react-doctor/redux-useselector-returns-new-collection
   */
  'react-doctor/redux-useselector-returns-new-collection'?: OxlintTypedRuleEntry<[]>;
  /**
   * calculateMetadata fetch ignores abortSignal
   * @see https://react.doctor/docs/rules/react-doctor/remotion-calculate-metadata-fetch-signal
   */
  'react-doctor/remotion-calculate-metadata-fetch-signal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Randomness changes between rendered frames
   * @see https://react.doctor/docs/rules/react-doctor/remotion-deterministic-randomness
   */
  'react-doctor/remotion-deterministic-randomness'?: OxlintTypedRuleEntry<[]>;
  /**
   * CSS animation is not frame-driven
   * @see https://react.doctor/docs/rules/react-doctor/remotion-no-css-animation
   */
  'react-doctor/remotion-no-css-animation'?: OxlintTypedRuleEntry<[]>;
  /**
   * CSS transition is not frame-driven
   * @see https://react.doctor/docs/rules/react-doctor/remotion-no-css-transition
   */
  'react-doctor/remotion-no-css-transition'?: OxlintTypedRuleEntry<[]>;
  /**
   * CSS URL asset can flicker in Remotion
   * @see https://react.doctor/docs/rules/react-doctor/remotion-no-css-url-assets
   */
  'react-doctor/remotion-no-css-url-assets'?: OxlintTypedRuleEntry<[]>;
  /**
   * Module-scoped delayRender blocks every composition
   * @see https://react.doctor/docs/rules/react-doctor/remotion-no-module-scope-delay-render
   */
  'react-doctor/remotion-no-module-scope-delay-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Native media element bypasses Remotion loading
   * @see https://react.doctor/docs/rules/react-doctor/remotion-no-native-media-elements
   */
  'react-doctor/remotion-no-native-media-elements'?: OxlintTypedRuleEntry<[]>;
  /**
   * Next.js Image can flicker in Remotion
   * @see https://react.doctor/docs/rules/react-doctor/remotion-no-next-image
   */
  'react-doctor/remotion-no-next-image'?: OxlintTypedRuleEntry<[]>;
  /**
   * delayRender handle is recreated during render
   * @see https://react.doctor/docs/rules/react-doctor/remotion-stable-delay-render-handle
   */
  'react-doctor/remotion-stable-delay-render-handle'?: OxlintTypedRuleEntry<[]>;
  /**
   * Animating an SVG directly
   * @see https://react.doctor/docs/rules/react-doctor/rendering-animate-svg-wrapper
   */
  'react-doctor/rendering-animate-svg-wrapper'?: OxlintTypedRuleEntry<[]>;
  /**
   * Number before && renders stray 0
   * @see https://react.doctor/docs/rules/react-doctor/rendering-conditional-render
   */
  'react-doctor/rendering-conditional-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Constant JSX rebuilt each render
   * @see https://react.doctor/docs/rules/react-doctor/rendering-hoist-jsx
   */
  'react-doctor/rendering-hoist-jsx'?: OxlintTypedRuleEntry<[]>;
  /**
   * Time or random value in JSX
   * @see https://react.doctor/docs/rules/react-doctor/rendering-hydration-mismatch-time
   */
  'react-doctor/rendering-hydration-mismatch-time'?: OxlintTypedRuleEntry<[]>;
  /**
   * useEffect state synchronization flashes after paint
   * @see https://react.doctor/docs/rules/react-doctor/rendering-hydration-no-flicker
   */
  'react-doctor/rendering-hydration-no-flicker'?: OxlintTypedRuleEntry<[]>;
  /**
   * Script without defer or async
   * @see https://react.doctor/docs/rules/react-doctor/rendering-script-defer-async
   */
  'react-doctor/rendering-script-defer-async'?: OxlintTypedRuleEntry<[]>;
  /**
   * Overly precise SVG path values
   * @see https://react.doctor/docs/rules/react-doctor/rendering-svg-precision
   */
  'react-doctor/rendering-svg-precision'?: OxlintTypedRuleEntry<[]>;
  /**
   * Loading useState forces extra render
   * @see https://react.doctor/docs/rules/react-doctor/rendering-usetransition-loading
   */
  'react-doctor/rendering-usetransition-loading'?: OxlintTypedRuleEntry<[]>;
  /**
   * Secret file checked into repository
   * @see https://react.doctor/docs/rules/react-doctor/repository-secret-file
   */
  'react-doctor/repository-secret-file'?: OxlintTypedRuleEntry<[]>;
  /**
   * Request input spread without field allowlist
   * @see https://react.doctor/docs/rules/react-doctor/request-body-mass-assignment
   */
  'react-doctor/request-body-mass-assignment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Autoplay video has no poster frame
   * @see https://react.doctor/docs/rules/react-doctor/require-autoplay-video-poster
   */
  'react-doctor/require-autoplay-video-poster'?: OxlintTypedRuleEntry<[]>;
  /**
   * Render method does not return
   * @see https://react.doctor/docs/rules/react-doctor/require-render-return
   */
  'react-doctor/require-render-return'?: OxlintTypedRuleEntry<[]>;
  /**
   * Scaled menu omits its transform origin
   * @see https://react.doctor/docs/rules/react-doctor/require-scale-reveal-transform-origin
   */
  'react-doctor/require-scale-reveal-transform-origin'?: OxlintTypedRuleEntry<[]>;
  /**
   * URL hook value only read in handlers
   * @see https://react.doctor/docs/rules/react-doctor/rerender-defer-reads-hook
   */
  'react-doctor/rerender-defer-reads-hook'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unstable value recreated every render
   * @see https://react.doctor/docs/rules/react-doctor/rerender-dependencies
   */
  'react-doctor/rerender-dependencies'?: OxlintTypedRuleEntry<[]>;
  /**
   * Continuous hook value over-renders
   * @see https://react.doctor/docs/rules/react-doctor/rerender-derived-state-from-hook
   */
  'react-doctor/rerender-derived-state-from-hook'?: OxlintTypedRuleEntry<[]>;
  /**
   * setState reads a stale value
   * @see https://react.doctor/docs/rules/react-doctor/rerender-functional-setstate
   */
  'react-doctor/rerender-functional-setstate'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ref initializer runs on every render
   * @see https://react.doctor/docs/rules/react-doctor/rerender-lazy-ref-init
   */
  'react-doctor/rerender-lazy-ref-init'?: OxlintTypedRuleEntry<[]>;
  /**
   * State initializer runs on every render
   * @see https://react.doctor/docs/rules/react-doctor/rerender-lazy-state-init
   */
  'react-doctor/rerender-lazy-state-init'?: OxlintTypedRuleEntry<[]>;
  /**
   * useMemo before an early return
   * @see https://react.doctor/docs/rules/react-doctor/rerender-memo-before-early-return
   */
  'react-doctor/rerender-memo-before-early-return'?: OxlintTypedRuleEntry<[]>;
  /**
   * Empty default prop breaks memo
   * @see https://react.doctor/docs/rules/react-doctor/rerender-memo-with-default-value
   */
  'react-doctor/rerender-memo-with-default-value'?: OxlintTypedRuleEntry<[]>;
  /**
   * State only used in handlers
   * @see https://react.doctor/docs/rules/react-doctor/rerender-state-only-in-handlers
   */
  'react-doctor/rerender-state-only-in-handlers'?: OxlintTypedRuleEntry<[]>;
  /**
   * setState in a scroll handler
   * @see https://react.doctor/docs/rules/react-doctor/rerender-transitions-scroll
   */
  'react-doctor/rerender-transitions-scroll'?: OxlintTypedRuleEntry<[]>;
  /**
   * Animating a layout property
   * @see https://react.doctor/docs/rules/react-doctor/rn-animate-layout-property
   */
  'react-doctor/rn-animate-layout-property'?: OxlintTypedRuleEntry<[]>;
  /**
   * useAnimatedReaction just copies a value
   * @see https://react.doctor/docs/rules/react-doctor/rn-animation-reaction-as-derived
   */
  'react-doctor/rn-animation-reaction-as-derived'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ignored BottomSheetScrollView prop
   * @see https://react.doctor/docs/rules/react-doctor/rn-bottom-sheet-no-ignored-scroll-prop
   */
  'react-doctor/rn-bottom-sheet-no-ignored-scroll-prop'?: OxlintTypedRuleEntry<[]>;
  /**
   * React state update in Bottom Sheet onAnimate
   * @see https://react.doctor/docs/rules/react-doctor/rn-bottom-sheet-no-state-in-on-animate
   */
  'react-doctor/rn-bottom-sheet-no-state-in-on-animate'?: OxlintTypedRuleEntry<[]>;
  /**
   * JS bottom sheet misses native sheet behavior
   * @see https://react.doctor/docs/rules/react-doctor/rn-bottom-sheet-prefer-native
   */
  'react-doctor/rn-bottom-sheet-prefer-native'?: OxlintTypedRuleEntry<[]>;
  /**
   * React Native scrollable inside a Bottom Sheet
   * @see https://react.doctor/docs/rules/react-doctor/rn-bottom-sheet-use-integrated-scrollable
   */
  'react-doctor/rn-bottom-sheet-use-integrated-scrollable'?: OxlintTypedRuleEntry<[]>;
  /**
   * Un-awaited Detox action
   * @see https://react.doctor/docs/rules/react-doctor/rn-detox-missing-await
   */
  'react-doctor/rn-detox-missing-await'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inline handler in list renderItem
   * @see https://react.doctor/docs/rules/react-doctor/rn-list-callback-per-row
   */
  'react-doctor/rn-list-callback-per-row'?: OxlintTypedRuleEntry<[]>;
  /**
   * List data rebuilt every render
   * @see https://react.doctor/docs/rules/react-doctor/rn-list-data-mapped
   */
  'react-doctor/rn-list-data-mapped'?: OxlintTypedRuleEntry<[]>;
  /**
   * List missing estimatedItemSize
   * @see https://react.doctor/docs/rules/react-doctor/rn-list-missing-estimated-item-size
   */
  'react-doctor/rn-list-missing-estimated-item-size'?: OxlintTypedRuleEntry<[]>;
  /**
   * Recyclable list missing getItemType
   * @see https://react.doctor/docs/rules/react-doctor/rn-list-recyclable-without-types
   */
  'react-doctor/rn-list-recyclable-without-types'?: OxlintTypedRuleEntry<[]>;
  /**
   * Deep import into react-native internals
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-deep-imports
   */
  'react-doctor/rn-no-deep-imports'?: OxlintTypedRuleEntry<[]>;
  /**
   * Module removed from react-native core
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-deprecated-modules
   */
  'react-doctor/rn-no-deprecated-modules'?: OxlintTypedRuleEntry<[]>;
  /**
   * Dimensions.get over useWindowDimensions
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-dimensions-get
   */
  'react-doctor/rn-no-dimensions-get'?: OxlintTypedRuleEntry<[]>;
  /**
   * Numeric && renders bare zero
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-falsy-and-render
   */
  'react-doctor/rn-no-falsy-and-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Children inside react-native <Image>
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-image-children
   */
  'react-doctor/rn-no-image-children'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inline renderItem on list
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-inline-flatlist-renderitem
   */
  'react-doctor/rn-no-inline-flatlist-renderitem'?: OxlintTypedRuleEntry<[]>;
  /**
   * Inline object in list renderItem
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-inline-object-in-list-item
   */
  'react-doctor/rn-no-inline-object-in-list-item'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unmaintained legacy Expo package
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-legacy-expo-packages
   */
  'react-doctor/rn-no-legacy-expo-packages'?: OxlintTypedRuleEntry<[]>;
  /**
   * Legacy platform-specific shadow styles
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-legacy-shadow-styles
   */
  'react-doctor/rn-no-legacy-shadow-styles'?: OxlintTypedRuleEntry<[]>;
  /**
   * Non-native JS navigator
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-non-native-navigator
   */
  'react-doctor/rn-no-non-native-navigator'?: OxlintTypedRuleEntry<[]>;
  /**
   * PanResponder over react-native-gesture-handler
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-panresponder
   */
  'react-doctor/rn-no-panresponder'?: OxlintTypedRuleEntry<[]>;
  /**
   * Raw text outside a Text component
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-raw-text
   */
  'react-doctor/rn-no-raw-text'?: OxlintTypedRuleEntry<[]>;
  /**
   * renderItem key is ignored by React Native lists
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-renderitem-key
   */
  'react-doctor/rn-no-renderitem-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * setState in onScroll handler
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-scroll-state
   */
  'react-doctor/rn-no-scroll-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Non-virtualized mapped list in ScrollView
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-scrollview-mapped-list
   */
  'react-doctor/rn-no-scrollview-mapped-list'?: OxlintTypedRuleEntry<[]>;
  /**
   * Imperative setNativeProps
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-set-native-props
   */
  'react-doctor/rn-no-set-native-props'?: OxlintTypedRuleEntry<[]>;
  /**
   * Single-element style array adds wasted allocation
   * @see https://react.doctor/docs/rules/react-doctor/rn-no-single-element-style-array
   */
  'react-doctor/rn-no-single-element-style-array'?: OxlintTypedRuleEntry<[]>;
  /**
   * Platform reached through React Native namespace
   * @see https://react.doctor/docs/rules/react-doctor/rn-platform-shaking-use-direct-import
   */
  'react-doctor/rn-platform-shaking-use-direct-import'?: OxlintTypedRuleEntry<[]>;
  /**
   * Manual safe-area insets can duplicate offsets
   * @see https://react.doctor/docs/rules/react-doctor/rn-prefer-content-inset-adjustment
   */
  'react-doctor/rn-prefer-content-inset-adjustment'?: OxlintTypedRuleEntry<[]>;
  /**
   * react-native Image instead of expo-image
   * @see https://react.doctor/docs/rules/react-doctor/rn-prefer-expo-image
   */
  'react-doctor/rn-prefer-expo-image'?: OxlintTypedRuleEntry<[]>;
  /**
   * Touchable components instead of Pressable
   * @see https://react.doctor/docs/rules/react-doctor/rn-prefer-pressable
   */
  'react-doctor/rn-prefer-pressable'?: OxlintTypedRuleEntry<[]>;
  /**
   * GestureDetector for a plain tap
   * @see https://react.doctor/docs/rules/react-doctor/rn-prefer-pressable-over-gesture-detector
   */
  'react-doctor/rn-prefer-pressable-over-gesture-detector'?: OxlintTypedRuleEntry<[]>;
  /**
   * JS-thread animation instead of Reanimated
   * @see https://react.doctor/docs/rules/react-doctor/rn-prefer-reanimated
   */
  'react-doctor/rn-prefer-reanimated'?: OxlintTypedRuleEntry<[]>;
  /**
   * Pressable animates on the JS thread
   * @see https://react.doctor/docs/rules/react-doctor/rn-pressable-shared-value-mutation
   */
  'react-doctor/rn-pressable-shared-value-mutation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Legacy Reanimated spring threshold
   * @see https://react.doctor/docs/rules/react-doctor/rn-reanimated-4-no-legacy-spring-thresholds
   */
  'react-doctor/rn-reanimated-4-no-legacy-spring-thresholds'?: OxlintTypedRuleEntry<[]>;
  /**
   * API removed in Reanimated 4
   * @see https://react.doctor/docs/rules/react-doctor/rn-reanimated-4-no-removed-api
   */
  'react-doctor/rn-reanimated-4-no-removed-api'?: OxlintTypedRuleEntry<[]>;
  /**
   * Scheduler moved to Worklets
   * @see https://react.doctor/docs/rules/react-doctor/rn-reanimated-4-use-worklets-scheduler
   */
  'react-doctor/rn-reanimated-4-use-worklets-scheduler'?: OxlintTypedRuleEntry<[]>;
  /**
   * Dynamic padding on contentContainerStyle
   * @see https://react.doctor/docs/rules/react-doctor/rn-scrollview-dynamic-padding
   */
  'react-doctor/rn-scrollview-dynamic-padding'?: OxlintTypedRuleEntry<[]>;
  /**
   * flex on contentContainerStyle collapses container
   * @see https://react.doctor/docs/rules/react-doctor/rn-scrollview-flex-in-content-container
   */
  'react-doctor/rn-scrollview-flex-in-content-container'?: OxlintTypedRuleEntry<[]>;
  /**
   * Platform-specific shadow keys over boxShadow
   * @see https://react.doctor/docs/rules/react-doctor/rn-style-prefer-boxshadow
   */
  'react-doctor/rn-style-prefer-boxshadow'?: OxlintTypedRuleEntry<[]>;
  /**
   * ARIA button handles only one activation key
   * @see https://react.doctor/docs/rules/react-doctor/role-button-requires-complete-keyboard-activation
   */
  'react-doctor/role-button-requires-complete-keyboard-activation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Role missing required ARIA props
   * @see https://react.doctor/docs/rules/react-doctor/role-has-required-aria-props
   */
  'react-doctor/role-has-required-aria-props'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unsupported ARIA prop for role
   * @see https://react.doctor/docs/rules/react-doctor/role-supports-aria-props
   */
  'react-doctor/role-supports-aria-props'?: OxlintTypedRuleEntry<[]>;
  /**
   * Hook called conditionally
   * @see https://react.doctor/docs/rules/react-doctor/rules-of-hooks
   */
  'react-doctor/rules-of-hooks'?: OxlintTypedRuleEntry<[]>;
  /**
   * scope attribute on non-th element
   * @see https://react.doctor/docs/rules/react-doctor/scope
   */
  'react-doctor/scope'?: OxlintTypedRuleEntry<[]>;
  /**
   * Hardcoded secret fallback for env var
   * @see https://react.doctor/docs/rules/react-doctor/secret-in-fallback
   */
  'react-doctor/secret-in-fallback'?: OxlintTypedRuleEntry<[]>;
  /**
   * Element not self-closing
   * @see https://react.doctor/docs/rules/react-doctor/self-closing-comp
   */
  'react-doctor/self-closing-comp'?: OxlintTypedRuleEntry<[]>;
  /**
   * Blocking side effect before response
   * @see https://react.doctor/docs/rules/react-doctor/server-after-nonblocking
   */
  'react-doctor/server-after-nonblocking'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unauthenticated server action can be called directly
   * @see https://react.doctor/docs/rules/react-doctor/server-auth-actions
   */
  'react-doctor/server-auth-actions'?: OxlintTypedRuleEntry<[]>;
  /**
   * React.cache with object literal
   * @see https://react.doctor/docs/rules/react-doctor/server-cache-with-object-literal
   */
  'react-doctor/server-cache-with-object-literal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Duplicate data in server props
   * @see https://react.doctor/docs/rules/react-doctor/server-dedup-props
   */
  'react-doctor/server-dedup-props'?: OxlintTypedRuleEntry<[]>;
  /**
   * Fetch without revalidate
   * @see https://react.doctor/docs/rules/react-doctor/server-fetch-without-revalidate
   */
  'react-doctor/server-fetch-without-revalidate'?: OxlintTypedRuleEntry<[]>;
  /**
   * Static file read on every request
   * @see https://react.doctor/docs/rules/react-doctor/server-hoist-static-io
   */
  'react-doctor/server-hoist-static-io'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mutable module state on the server
   * @see https://react.doctor/docs/rules/react-doctor/server-no-mutable-module-state
   */
  'react-doctor/server-no-mutable-module-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Sequential independent awaits
   * @see https://react.doctor/docs/rules/react-doctor/server-sequential-independent-await
   */
  'react-doctor/server-sequential-independent-await'?: OxlintTypedRuleEntry<[]>;
  /**
   * Command item styled by presence-only state variant
   * @see https://react.doctor/docs/rules/react-doctor/shadcn-command-item-state-variant-requires-value
   */
  'react-doctor/shadcn-command-item-state-variant-requires-value'?: OxlintTypedRuleEntry<[]>;
  /**
   * Dialog content without a title
   * @see https://react.doctor/docs/rules/react-doctor/shadcn-dialog-content-requires-title
   */
  'react-doctor/shadcn-dialog-content-requires-title'?: OxlintTypedRuleEntry<[]>;
  /**
   * FormItem control without a label
   * @see https://react.doctor/docs/rules/react-doctor/shadcn-form-item-requires-label
   */
  'react-doctor/shadcn-form-item-requires-label'?: OxlintTypedRuleEntry<[]>;
  /**
   * Icon-only Button without accessible name
   * @see https://react.doctor/docs/rules/react-doctor/shadcn-icon-button-requires-label
   */
  'react-doctor/shadcn-icon-button-requires-label'?: OxlintTypedRuleEntry<[]>;
  /**
   * Raw control directly inside InputGroup
   * @see https://react.doctor/docs/rules/react-doctor/shadcn-input-group-no-raw-controls
   */
  'react-doctor/shadcn-input-group-no-raw-controls'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tabs trigger is outside TabsList
   * @see https://react.doctor/docs/rules/react-doctor/shadcn-tabs-trigger-requires-list
   */
  'react-doctor/shadcn-tabs-trigger-requires-list'?: OxlintTypedRuleEntry<[]>;
  /**
   * State initialized in constructor
   * @see https://react.doctor/docs/rules/react-doctor/state-in-constructor
   */
  'react-doctor/state-in-constructor'?: OxlintTypedRuleEntry<[]>;
  /**
   * Style prop is not an object
   * @see https://react.doctor/docs/rules/react-doctor/style-prop-object
   */
  'react-doctor/style-prop-object'?: OxlintTypedRuleEntry<[]>;
  /**
   * Duplicate CSS property in styled block
   * @see https://react.doctor/docs/rules/react-doctor/styled-components-duplicate-css-property-in-block
   */
  'react-doctor/styled-components-duplicate-css-property-in-block'?: OxlintTypedRuleEntry<[]>;
  /**
   * Non-transient custom prop on styled intrinsic element
   * @see https://react.doctor/docs/rules/react-doctor/styled-components-non-transient-custom-prop-on-intrinsic-element
   */
  'react-doctor/styled-components-non-transient-custom-prop-on-intrinsic-element'?: OxlintTypedRuleEntry<[]>;
  /**
   * Client writes Supabase authorization field
   * @see https://react.doctor/docs/rules/react-doctor/supabase-client-owned-authz-field
   */
  'react-doctor/supabase-client-owned-authz-field'?: OxlintTypedRuleEntry<[]>;
  /**
   * Permissive Supabase RLS policy
   * @see https://react.doctor/docs/rules/react-doctor/supabase-rls-policy-risk
   */
  'react-doctor/supabase-rls-policy-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Supabase table created without Row Level Security
   * @see https://react.doctor/docs/rules/react-doctor/supabase-table-missing-rls
   */
  'react-doctor/supabase-table-missing-rls'?: OxlintTypedRuleEntry<[]>;
  /**
   * SVG-filtered iframe clickjacking primitive
   * @see https://react.doctor/docs/rules/react-doctor/svg-filter-clickjacking-risk
   */
  'react-doctor/svg-filter-clickjacking-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Positive tabindex value
   * @see https://react.doctor/docs/rules/react-doctor/tabindex-no-positive
   */
  'react-doctor/tabindex-no-positive'?: OxlintTypedRuleEntry<[]>;
  /**
   * Form submit reloads the page around handleSubmit
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-form-on-submit-requires-prevent-default
   */
  'react-doctor/tanstack-form-on-submit-requires-prevent-default'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mutation in GET server function
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-get-mutation
   */
  'react-doctor/tanstack-start-get-mutation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Sequential awaits in loader
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-loader-parallel-fetch
   */
  'react-doctor/tanstack-start-loader-parallel-fetch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Root route missing HeadContent
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-missing-head-content
   */
  'react-doctor/tanstack-start-missing-head-content'?: OxlintTypedRuleEntry<[]>;
  /**
   * Root route missing Scripts
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-missing-scripts
   */
  'react-doctor/tanstack-start-missing-scripts'?: OxlintTypedRuleEntry<[]>;
  /**
   * Plain anchor reloads TanStack Router navigation
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-no-anchor-element
   */
  'react-doctor/tanstack-start-no-anchor-element'?: OxlintTypedRuleEntry<[]>;
  /**
   * Direct fetch in route loader
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-no-direct-fetch-in-loader
   */
  'react-doctor/tanstack-start-no-direct-fetch-in-loader'?: OxlintTypedRuleEntry<[]>;
  /**
   * Dynamic server function import
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-no-dynamic-server-fn-import
   */
  'react-doctor/tanstack-start-no-dynamic-server-fn-import'?: OxlintTypedRuleEntry<[]>;
  /**
   * navigate() called during render
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-no-navigate-in-render
   */
  'react-doctor/tanstack-start-no-navigate-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Secret exposed in a loader
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-no-secrets-in-loader
   */
  'react-doctor/tanstack-start-no-secrets-in-loader'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redundant use server in handler
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-no-use-server-in-handler
   */
  'react-doctor/tanstack-start-no-use-server-in-handler'?: OxlintTypedRuleEntry<[]>;
  /**
   * fetch inside useEffect in route
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-no-useeffect-fetch
   */
  'react-doctor/tanstack-start-no-useeffect-fetch'?: OxlintTypedRuleEntry<[]>;
  /**
   * redirect() inside try-catch
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-redirect-in-try-catch
   */
  'react-doctor/tanstack-start-redirect-in-try-catch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Route property order breaks type inference
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-route-property-order
   */
  'react-doctor/tanstack-start-route-property-order'?: OxlintTypedRuleEntry<[]>;
  /**
   * Server function method order breaks type inference
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-server-fn-method-order
   */
  'react-doctor/tanstack-start-server-fn-method-order'?: OxlintTypedRuleEntry<[]>;
  /**
   * Server function without input validation
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-start-server-fn-validate-input
   */
  'react-doctor/tanstack-start-server-fn-validate-input'?: OxlintTypedRuleEntry<[]>;
  /**
   * Table data or columns recreated every render
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-table-no-unstable-data-or-columns
   */
  'react-doctor/tanstack-table-no-unstable-data-or-columns'?: OxlintTypedRuleEntry<[]>;
  /**
   * Measured virtual item without data-index
   * @see https://react.doctor/docs/rules/react-doctor/tanstack-virtual-measure-element-requires-data-index
   */
  'react-doctor/tanstack-virtual-measure-element-requires-data-index'?: OxlintTypedRuleEntry<[]>;
  /**
   * Tenant-controlled static asset proxy
   * @see https://react.doctor/docs/rules/react-doctor/tenant-static-proxy-risk
   */
  'react-doctor/tenant-static-proxy-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unbounded Three.js device pixel ratio
   * @see https://react.doctor/docs/rules/react-doctor/three-cap-device-pixel-ratio
   */
  'react-doctor/three-cap-device-pixel-ratio'?: OxlintTypedRuleEntry<[]>;
  /**
   * Postprocessing pass follows OutputPass
   * @see https://react.doctor/docs/rules/react-doctor/three-effect-composer-output-pass-last
   */
  'react-doctor/three-effect-composer-output-pass-last'?: OxlintTypedRuleEntry<[]>;
  /**
   * EffectComposer size is stale after renderer resize
   * @see https://react.doctor/docs/rules/react-doctor/three-effect-composer-require-size-on-resize
   */
  'react-doctor/three-effect-composer-require-size-on-resize'?: OxlintTypedRuleEntry<[]>;
  /**
   * GPU computation initialization error is ignored
   * @see https://react.doctor/docs/rules/react-doctor/three-gpu-computation-handle-init-error
   */
  'react-doctor/three-gpu-computation-handle-init-error'?: OxlintTypedRuleEntry<[]>;
  /**
   * GPU computation runs before initialization
   * @see https://react.doctor/docs/rules/react-doctor/three-gpu-computation-require-init-before-compute
   */
  'react-doctor/three-gpu-computation-require-init-before-compute'?: OxlintTypedRuleEntry<[]>;
  /**
   * GPU computation variable has an invalid shader name
   * @see https://react.doctor/docs/rules/react-doctor/three-gpu-computation-valid-variable-name
   */
  'react-doctor/three-gpu-computation-valid-variable-name'?: OxlintTypedRuleEntry<[]>;
  /**
   * Too many shadow-casting Three.js point lights
   * @see https://react.doctor/docs/rules/react-doctor/three-limit-shadowed-point-lights
   */
  'react-doctor/three-limit-shadowed-point-lights'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js allocation inside pointer-move handler
   * @see https://react.doctor/docs/rules/react-doctor/three-no-allocation-in-pointer-move
   */
  'react-doctor/three-no-allocation-in-pointer-move'?: OxlintTypedRuleEntry<[]>;
  /**
   * Async Three.js animation callback
   * @see https://react.doctor/docs/rules/react-doctor/three-no-async-animation-loop
   */
  'react-doctor/three-no-async-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js clone inside animation loop
   * @see https://react.doctor/docs/rules/react-doctor/three-no-clone-in-animation-loop
   */
  'react-doctor/three-no-clone-in-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js shader precompilation inside animation loop
   * @see https://react.doctor/docs/rules/react-doctor/three-no-compile-in-animation-loop
   */
  'react-doctor/three-no-compile-in-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * PBR property ignored by Three.js MeshBasicMaterial
   * @see https://react.doctor/docs/rules/react-doctor/three-no-ignored-basic-material-properties
   */
  'react-doctor/three-no-ignored-basic-material-properties'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js GPU renderer ignores line width
   * @see https://react.doctor/docs/rules/react-doctor/three-no-ignored-linewidth
   */
  'react-doctor/three-no-ignored-linewidth'?: OxlintTypedRuleEntry<[]>;
  /**
   * Material recompiled inside animation loop
   * @see https://react.doctor/docs/rules/react-doctor/three-no-material-recompile-in-animation-loop
   */
  'react-doctor/three-no-material-recompile-in-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Allocation inside Three.js animation loop
   * @see https://react.doctor/docs/rules/react-doctor/three-no-new-in-animation-loop
   */
  'react-doctor/three-no-new-in-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ignored normalization on Three.js float attribute
   * @see https://react.doctor/docs/rules/react-doctor/three-no-normalized-float-buffer-attribute
   */
  'react-doctor/three-no-normalized-float-buffer-attribute'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js object constructed during React render
   * @see https://react.doctor/docs/rules/react-doctor/three-no-object-construction-in-render
   */
  'react-doctor/three-no-object-construction-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Redundant uniformsNeedUpdate inside animation loop
   * @see https://react.doctor/docs/rules/react-doctor/three-no-redundant-uniforms-need-update
   */
  'react-doctor/three-no-redundant-uniforms-need-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader configuration mutates every animation frame
   * @see https://react.doctor/docs/rules/react-doctor/three-no-shader-configuration-mutation-in-animation-loop
   */
  'react-doctor/three-no-shader-configuration-mutation-in-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js light cannot cast shadows
   * @see https://react.doctor/docs/rules/react-doctor/three-no-shadows-on-unsupported-light
   */
  'react-doctor/three-no-shadows-on-unsupported-light'?: OxlintTypedRuleEntry<[]>;
  /**
   * React state update inside Three.js animation loop
   * @see https://react.doctor/docs/rules/react-doctor/three-no-state-in-animation-loop
   */
  'react-doctor/three-no-state-in-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * React state update inside Three.js pointer-move handler
   * @see https://react.doctor/docs/rules/react-doctor/three-no-state-in-pointer-move
   */
  'react-doctor/three-no-state-in-pointer-move'?: OxlintTypedRuleEntry<[]>;
  /**
   * Synchronous GPU readback in Three.js loop
   * @see https://react.doctor/docs/rules/react-doctor/three-no-sync-readback-in-animation-loop
   */
  'react-doctor/three-no-sync-readback-in-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Renderer resized unconditionally every frame
   * @see https://react.doctor/docs/rules/react-doctor/three-no-unconditional-renderer-resize-in-animation-loop
   */
  'react-doctor/three-no-unconditional-renderer-resize-in-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * onBeforeCompile variant lacks a program cache key
   * @see https://react.doctor/docs/rules/react-doctor/three-on-before-compile-require-program-cache-key
   */
  'react-doctor/three-on-before-compile-require-program-cache-key'?: OxlintTypedRuleEntry<[]>;
  /**
   * Per-instance CPU transform animation in a Three.js loop
   * @see https://react.doctor/docs/rules/react-doctor/three-prefer-gpu-instanced-animation
   */
  'react-doctor/three-prefer-gpu-instanced-animation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Per-vertex CPU animation in a Three.js frame loop
   * @see https://react.doctor/docs/rules/react-doctor/three-prefer-gpu-position-animation
   */
  'react-doctor/three-prefer-gpu-position-animation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Repeated Three.js meshes use separate draw calls
   * @see https://react.doctor/docs/rules/react-doctor/three-prefer-instanced-mesh
   */
  'react-doctor/three-prefer-instanced-mesh'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js renderer uses manual animation frames
   * @see https://react.doctor/docs/rules/react-doctor/three-prefer-set-animation-loop
   */
  'react-doctor/three-prefer-set-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Raw fragment shader lacks float precision
   * @see https://react.doctor/docs/rules/react-doctor/three-raw-shader-require-fragment-float-precision
   */
  'react-doctor/three-raw-shader-require-fragment-float-precision'?: OxlintTypedRuleEntry<[]>;
  /**
   * Raw shader uses GLSL 3 syntax without GLSL3
   * @see https://react.doctor/docs/rules/react-doctor/three-raw-shader-require-glsl3-version
   */
  'react-doctor/three-raw-shader-require-glsl3-version'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unreleased Three.js animation mixer actions
   * @see https://react.doctor/docs/rules/react-doctor/three-require-animation-mixer-cleanup
   */
  'react-doctor/three-require-animation-mixer-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js animation mixer is never advanced
   * @see https://react.doctor/docs/rules/react-doctor/three-require-animation-mixer-update
   */
  'react-doctor/three-require-animation-mixer-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js resize leaves camera aspect stale
   * @see https://react.doctor/docs/rules/react-doctor/three-require-camera-aspect-on-resize
   */
  'react-doctor/three-require-camera-aspect-on-resize'?: OxlintTypedRuleEntry<[]>;
  /**
   * Undisposed imperative Three.js controls
   * @see https://react.doctor/docs/rules/react-doctor/three-require-controls-cleanup
   */
  'react-doctor/three-require-controls-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js controls require per-frame updates
   * @see https://react.doctor/docs/rules/react-doctor/three-require-controls-update
   */
  'react-doctor/three-require-controls-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * Changed data texture is not marked for upload
   * @see https://react.doctor/docs/rules/react-doctor/three-require-data-texture-update
   */
  'react-doctor/three-require-data-texture-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * Per-frame buffer upload keeps static usage
   * @see https://react.doctor/docs/rules/react-doctor/three-require-dynamic-buffer-usage
   */
  'react-doctor/three-require-dynamic-buffer-usage'?: OxlintTypedRuleEntry<[]>;
  /**
   * Metal Three.js material has no environment
   * @see https://react.doctor/docs/rules/react-doctor/three-require-environment-for-metal
   */
  'react-doctor/three-require-environment-for-metal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Frame-rate-dependent Three.js animation
   * @see https://react.doctor/docs/rules/react-doctor/three-require-frame-delta
   */
  'react-doctor/three-require-frame-delta'?: OxlintTypedRuleEntry<[]>;
  /**
   * Undisposed Three.js GPU computation renderer
   * @see https://react.doctor/docs/rules/react-doctor/three-require-gpu-computation-cleanup
   */
  'react-doctor/three-require-gpu-computation-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js instanced mesh buffer is not marked for upload
   * @see https://react.doctor/docs/rules/react-doctor/three-require-instanced-buffer-update
   */
  'react-doctor/three-require-instanced-buffer-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * KTX2Loader used before renderer support detection
   * @see https://react.doctor/docs/rules/react-doctor/three-require-ktx2-detect-support
   */
  'react-doctor/three-require-ktx2-detect-support'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js PBR material has no lighting source
   * @see https://react.doctor/docs/rules/react-doctor/three-require-lighting-for-pbr
   */
  'react-doctor/three-require-lighting-for-pbr'?: OxlintTypedRuleEntry<[]>;
  /**
   * Normal-mapped Three.js geometry has no normals
   * @see https://react.doctor/docs/rules/react-doctor/three-require-lit-material-normals
   */
  'react-doctor/three-require-lit-material-normals'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js asset load has no local error path
   * @see https://react.doctor/docs/rules/react-doctor/three-require-loader-error-handling
   */
  'react-doctor/three-require-loader-error-handling'?: OxlintTypedRuleEntry<[]>;
  /**
   * Locally owned Three.js geometry is not disposed
   * @see https://react.doctor/docs/rules/react-doctor/three-require-owned-geometry-cleanup
   */
  'react-doctor/three-require-owned-geometry-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Locally owned Three.js material is not disposed
   * @see https://react.doctor/docs/rules/react-doctor/three-require-owned-material-cleanup
   */
  'react-doctor/three-require-owned-material-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Locally owned Three.js texture is not disposed
   * @see https://react.doctor/docs/rules/react-doctor/three-require-owned-texture-cleanup
   */
  'react-doctor/three-require-owned-texture-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js position buffer is not marked for upload
   * @see https://react.doctor/docs/rules/react-doctor/three-require-position-buffer-update
   */
  'react-doctor/three-require-position-buffer-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * Undisposed Three.js postprocessing resource
   * @see https://react.doctor/docs/rules/react-doctor/three-require-postprocessing-cleanup
   */
  'react-doctor/three-require-postprocessing-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Missing Three.js camera projection-matrix update
   * @see https://react.doctor/docs/rules/react-doctor/three-require-projection-matrix-update
   */
  'react-doctor/three-require-projection-matrix-update'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js animation loop never renders
   * @see https://react.doctor/docs/rules/react-doctor/three-require-render-in-animation-loop
   */
  'react-doctor/three-require-render-in-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Undisposed Three.js render target
   * @see https://react.doctor/docs/rules/react-doctor/three-require-render-target-cleanup
   */
  'react-doctor/three-require-render-target-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js renderer leaves an offscreen target bound
   * @see https://react.doctor/docs/rules/react-doctor/three-require-render-target-reset
   */
  'react-doctor/three-require-render-target-reset'?: OxlintTypedRuleEntry<[]>;
  /**
   * Undisposed Three.js renderer
   * @see https://react.doctor/docs/rules/react-doctor/three-require-renderer-cleanup
   */
  'react-doctor/three-require-renderer-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js renderer canvas is never attached to the DOM
   * @see https://react.doctor/docs/rules/react-doctor/three-require-renderer-dom-attachment
   */
  'react-doctor/three-require-renderer-dom-attachment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js renderer drawing buffer is never sized
   * @see https://react.doctor/docs/rules/react-doctor/three-require-renderer-size
   */
  'react-doctor/three-require-renderer-size'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js shadow caster without renderer shadow maps
   * @see https://react.doctor/docs/rules/react-doctor/three-require-shadows-enabled
   */
  'react-doctor/three-require-shadows-enabled'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js texture wrapping changes without re-upload
   * @see https://react.doctor/docs/rules/react-doctor/three-require-texture-update-after-wrapping-change
   */
  'react-doctor/three-require-texture-update-after-wrapping-change'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js material opacity is ignored
   * @see https://react.doctor/docs/rules/react-doctor/three-require-transparent-for-opacity
   */
  'react-doctor/three-require-transparent-for-opacity'?: OxlintTypedRuleEntry<[]>;
  /**
   * Mapped Three.js mesh geometry has no UVs
   * @see https://react.doctor/docs/rules/react-doctor/three-require-uv-for-texture-map
   */
  'react-doctor/three-require-uv-for-texture-map'?: OxlintTypedRuleEntry<[]>;
  /**
   * Undisposed Three.js worker-backed loader
   * @see https://react.doctor/docs/rules/react-doctor/three-require-worker-loader-cleanup
   */
  'react-doctor/three-require-worker-loader-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader uses a constant out-of-bounds index
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-constant-out-of-bounds-index
   */
  'react-doctor/three-shader-no-constant-out-of-bounds-index'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader derivative runs in non-uniform control flow
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-derivatives-in-nonuniform-flow
   */
  'react-doctor/three-shader-no-derivatives-in-nonuniform-flow'?: OxlintTypedRuleEntry<[]>;
  /**
   * GLSL 3 shader uses an unavailable GLSL 1 symbol
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-glsl1-syntax-with-glsl3
   */
  'react-doctor/three-shader-no-glsl1-syntax-with-glsl3'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader uses invalid clamp bounds
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-invalid-clamp-bounds
   */
  'react-doctor/three-shader-no-invalid-clamp-bounds'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader uses invalid constant bit operations
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-invalid-constant-bit-operations
   */
  'react-doctor/three-shader-no-invalid-constant-bit-operations'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader uses invalid constant math
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-invalid-constant-math
   */
  'react-doctor/three-shader-no-invalid-constant-math'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader uses invalid smoothstep edges
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-invalid-smoothstep-edges
   */
  'react-doctor/three-shader-no-invalid-smoothstep-edges'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader inverts a uniform matrix per invocation
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-inverse-of-uniform
   */
  'react-doctor/three-shader-no-inverse-of-uniform'?: OxlintTypedRuleEntry<[]>;
  /**
   * ShaderMaterial redeclares a Three.js builtin
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-redeclared-builtins
   */
  'react-doctor/three-shader-no-redeclared-builtins'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader redundantly writes fragment depth
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-redundant-frag-depth
   */
  'react-doctor/three-shader-no-redundant-frag-depth'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader declares a reserved GLSL identifier
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-reserved-identifiers
   */
  'react-doctor/three-shader-no-reserved-identifiers'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three shader source contains a version directive
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-no-version-directive
   */
  'react-doctor/three-shader-no-version-directive'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader uses pow for a small integer exponent
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-prefer-small-integer-pow
   */
  'react-doctor/three-shader-prefer-small-integer-pow'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader compares a computed distance
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-prefer-squared-distance-comparison
   */
  'react-doctor/three-shader-prefer-squared-distance-comparison'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader uniform value has an incompatible JavaScript shape
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-require-compatible-uniform-values
   */
  'react-doctor/three-shader-require-compatible-uniform-values'?: OxlintTypedRuleEntry<[]>;
  /**
   * Fragment shader leaves a color output undefined
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-require-fragment-output-on-all-paths
   */
  'react-doctor/three-shader-require-fragment-output-on-all-paths'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader stages declare incompatible uniforms
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-require-matching-uniforms
   */
  'react-doctor/three-shader-require-matching-uniforms'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader stage interface does not match
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-require-matching-varyings
   */
  'react-doctor/three-shader-require-matching-varyings'?: OxlintTypedRuleEntry<[]>;
  /**
   * Vertex shader leaves gl_Position undefined
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-require-position-on-all-paths
   */
  'react-doctor/three-shader-require-position-on-all-paths'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader uniform has no material binding
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-require-uniform-bindings
   */
  'react-doctor/three-shader-require-uniform-bindings'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader global has an invalid initializer
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-valid-global-initializers
   */
  'react-doctor/three-shader-valid-global-initializers'?: OxlintTypedRuleEntry<[]>;
  /**
   * Shader uniform has an invalid JavaScript definition
   * @see https://react.doctor/docs/rules/react-doctor/three-shader-valid-uniform-definitions
   */
  'react-doctor/three-shader-valid-uniform-definitions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js texture repeat without repeat wrapping
   * @see https://react.doctor/docs/rules/react-doctor/three-texture-repeat-requires-wrapping
   */
  'react-doctor/three-texture-repeat-requires-wrapping'?: OxlintTypedRuleEntry<[]>;
  /**
   * JavaScript branch reads a TSL uniform value
   * @see https://react.doctor/docs/rules/react-doctor/three-tsl-no-js-uniform-branch
   */
  'react-doctor/three-tsl-no-js-uniform-branch'?: OxlintTypedRuleEntry<[]>;
  /**
   * Buffer attribute has a partial final item
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-buffer-attribute-array-length
   */
  'react-doctor/three-valid-buffer-attribute-array-length'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid Three.js buffer attribute item size
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-buffer-attribute-item-size
   */
  'react-doctor/three-valid-buffer-attribute-item-size'?: OxlintTypedRuleEntry<[]>;
  /**
   * Data texture storage is too short
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-data-texture-data-length
   */
  'react-doctor/three-valid-data-texture-data-length'?: OxlintTypedRuleEntry<[]>;
  /**
   * Data texture has an invalid dimension
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-data-texture-dimensions
   */
  'react-doctor/three-valid-data-texture-dimensions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js fog has invalid range parameters
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-fog-parameters
   */
  'react-doctor/three-valid-fog-parameters'?: OxlintTypedRuleEntry<[]>;
  /**
   * GPU computation has an invalid texture dimension
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-gpu-computation-dimensions
   */
  'react-doctor/three-valid-gpu-computation-dimensions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js material opacity outside its normalized range
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-material-opacity
   */
  'react-doctor/three-valid-material-opacity'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid Three.js orthographic camera
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-orthographic-camera
   */
  'react-doctor/three-valid-orthographic-camera'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js PBR material factor outside its normalized range
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-pbr-material-properties
   */
  'react-doctor/three-valid-pbr-material-properties'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid Three.js perspective camera
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-perspective-camera
   */
  'react-doctor/three-valid-perspective-camera'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid Three.js physical material property
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-physical-material-properties
   */
  'react-doctor/three-valid-physical-material-properties'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid Three.js raycaster distance range
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-raycaster-range
   */
  'react-doctor/three-valid-raycaster-range'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid Three.js shadow map size
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-shadow-map-size
   */
  'react-doctor/three-valid-shadow-map-size'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid Three.js spotlight cone
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-spot-light-properties
   */
  'react-doctor/three-valid-spot-light-properties'?: OxlintTypedRuleEntry<[]>;
  /**
   * Three.js texture has an incompatible color space
   * @see https://react.doctor/docs/rules/react-doctor/three-valid-texture-color-space
   */
  'react-doctor/three-valid-texture-color-space'?: OxlintTypedRuleEntry<[]>;
  /**
   * WebGPU high precision conflicts with instanced meshes
   * @see https://react.doctor/docs/rules/react-doctor/three-webgpu-no-high-precision-instancing
   */
  'react-doctor/three-webgpu-no-high-precision-instancing'?: OxlintTypedRuleEntry<[]>;
  /**
   * Legacy EffectComposer used with WebGPURenderer
   * @see https://react.doctor/docs/rules/react-doctor/three-webgpu-no-legacy-effect-composer
   */
  'react-doctor/three-webgpu-no-legacy-effect-composer'?: OxlintTypedRuleEntry<[]>;
  /**
   * Legacy material API used with WebGPURenderer
   * @see https://react.doctor/docs/rules/react-doctor/three-webgpu-no-legacy-material-api
   */
  'react-doctor/three-webgpu-no-legacy-material-api'?: OxlintTypedRuleEntry<[]>;
  /**
   * WebGPU renderer used before asynchronous initialization
   * @see https://react.doctor/docs/rules/react-doctor/three-webgpu-require-init-before-sync-operation
   */
  'react-doctor/three-webgpu-require-init-before-sync-operation'?: OxlintTypedRuleEntry<[]>;
  /**
   * Unescaped JSON in HTML or script sink
   * @see https://react.doctor/docs/rules/react-doctor/unsafe-json-in-html
   */
  'react-doctor/unsafe-json-in-html'?: OxlintTypedRuleEntry<[]>;
  /**
   * Server fetch follows redirects for caller-shaped URL
   * @see https://react.doctor/docs/rules/react-doctor/untrusted-redirect-following
   */
  'react-doctor/untrusted-redirect-following'?: OxlintTypedRuleEntry<[]>;
  /**
   * Dependency has no discovered use
   * @see https://react.doctor/docs/rules/react-doctor/unused-dependency
   */
  'react-doctor/unused-dependency'?: OxlintTypedRuleEntry<[]>;
  /**
   * Development dependency has no discovered use
   * @see https://react.doctor/docs/rules/react-doctor/unused-dev-dependency
   */
  'react-doctor/unused-dev-dependency'?: OxlintTypedRuleEntry<[]>;
  /**
   * Value export has no importer
   * @see https://react.doctor/docs/rules/react-doctor/unused-export
   */
  'react-doctor/unused-export'?: OxlintTypedRuleEntry<[]>;
  /**
   * Source file is unreachable
   * @see https://react.doctor/docs/rules/react-doctor/unused-file
   */
  'react-doctor/unused-file'?: OxlintTypedRuleEntry<[]>;
  /**
   * Type export has no importer
   * @see https://react.doctor/docs/rules/react-doctor/unused-type
   */
  'react-doctor/unused-type'?: OxlintTypedRuleEntry<[]>;
  /**
   * URL pre-fills a privileged action
   * @see https://react.doctor/docs/rules/react-doctor/url-prefilled-privileged-action
   */
  'react-doctor/url-prefilled-privileged-action'?: OxlintTypedRuleEntry<[]>;
  /**
   * Full Framer Motion import
   * @see https://react.doctor/docs/rules/react-doctor/use-lazy-motion
   */
  'react-doctor/use-lazy-motion'?: OxlintTypedRuleEntry<[]>;
  /**
   * Valtio proxy read during render
   * @see https://react.doctor/docs/rules/react-doctor/valtio-no-proxy-read-in-render
   */
  'react-doctor/valtio-no-proxy-read-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Valtio snapshot read in a callback
   * @see https://react.doctor/docs/rules/react-doctor/valtio-no-snapshot-in-callback
   */
  'react-doctor/valtio-no-snapshot-in-callback'?: OxlintTypedRuleEntry<[]>;
  /**
   * Children on a void element
   * @see https://react.doctor/docs/rules/react-doctor/void-dom-elements-no-children
   */
  'react-doctor/void-dom-elements-no-children'?: OxlintTypedRuleEntry<[]>;
  /**
   * Web Animation starts during render
   * @see https://react.doctor/docs/rules/react-doctor/waapi-animation-in-render
   */
  'react-doctor/waapi-animation-in-render'?: OxlintTypedRuleEntry<[]>;
  /**
   * Invalid Web Animation keyframe offsets
   * @see https://react.doctor/docs/rules/react-doctor/web-animation-offsets-valid
   */
  'react-doctor/web-animation-offsets-valid'?: OxlintTypedRuleEntry<[]>;
  /**
   * Synchronous GPU readback inside animation loop
   * @see https://react.doctor/docs/rules/react-doctor/webgl-no-sync-readback-in-animation-loop
   */
  'react-doctor/webgl-no-sync-readback-in-animation-loop'?: OxlintTypedRuleEntry<[]>;
  /**
   * Webhook handler lacks signature verification
   * @see https://react.doctor/docs/rules/react-doctor/webhook-signature-risk
   */
  'react-doctor/webhook-signature-risk'?: OxlintTypedRuleEntry<[]>;
  /**
   * window.open without noopener
   * @see https://react.doctor/docs/rules/react-doctor/window-open-without-noopener
   */
  'react-doctor/window-open-without-noopener'?: OxlintTypedRuleEntry<[]>;
  /**
   * Zod 3 error API breaks in Zod 4
   * @see https://react.doctor/docs/rules/react-doctor/zod-v4-no-deprecated-error-apis
   */
  'react-doctor/zod-v4-no-deprecated-error-apis'?: OxlintTypedRuleEntry<[]>;
  /**
   * Zod 3 error customization breaks in Zod 4
   * @see https://react.doctor/docs/rules/react-doctor/zod-v4-no-deprecated-error-customization
   */
  'react-doctor/zod-v4-no-deprecated-error-customization'?: OxlintTypedRuleEntry<[]>;
  /**
   * Zod 3 schema API breaks in Zod 4
   * @see https://react.doctor/docs/rules/react-doctor/zod-v4-no-deprecated-schema-apis
   */
  'react-doctor/zod-v4-no-deprecated-schema-apis'?: OxlintTypedRuleEntry<[]>;
  /**
   * Format method on z.string()
   * @see https://react.doctor/docs/rules/react-doctor/zod-v4-prefer-top-level-string-formats
   */
  'react-doctor/zod-v4-prefer-top-level-string-formats'?: OxlintTypedRuleEntry<[]>;
  /**
   * Zustand selector returns a fresh value
   * @see https://react.doctor/docs/rules/react-doctor/zustand-no-fresh-selector-result
   */
  'react-doctor/zustand-no-fresh-selector-result'?: OxlintTypedRuleEntry<[]>;
  /**
   * Zustand get() called during store initialization
   * @see https://react.doctor/docs/rules/react-doctor/zustand-no-get-during-initialization
   */
  'react-doctor/zustand-no-get-during-initialization'?: OxlintTypedRuleEntry<[]>;
  /**
   * Zustand state mutated in place
   * @see https://react.doctor/docs/rules/react-doctor/zustand-no-mutating-state
   */
  'react-doctor/zustand-no-mutating-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Whole Zustand store subscribed during render
   * @see https://react.doctor/docs/rules/react-doctor/zustand-no-whole-store-destructure
   */
  'react-doctor/zustand-no-whole-store-destructure'?: OxlintTypedRuleEntry<[]>;
  /**
   */
  'react-refresh/only-export-components'?: OxlintTypedRuleEntry<ReactRefreshOnlyExportComponents>;
  /**
   * Disallow storing derived state in an effect.
   * @see https://react.dev/learn/you-might-not-need-an-effect#updating-state-based-on-props-or-state
   */
  'react-you-might-not-need-an-effect/no-derived-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow chaining state changes in an effect.
   * @see https://react.dev/learn/you-might-not-need-an-effect#chains-of-computations
   */
  'react-you-might-not-need-an-effect/no-chain-state-updates'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow using state and an effect as an event handler.
   * @see https://react.dev/learn/you-might-not-need-an-effect#sharing-logic-between-event-handlers
   */
  'react-you-might-not-need-an-effect/no-event-handler'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow adjusting state in an effect when an external value changes.
   * @see https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
   */
  'react-you-might-not-need-an-effect/no-adjust-state-on-prop-change'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow resetting all state in an effect when a prop changes.
   * @see https://react.dev/learn/you-might-not-need-an-effect#resetting-all-state-when-a-prop-changes
   */
  'react-you-might-not-need-an-effect/no-reset-all-state-on-prop-change'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow passing live state to parents in an effect.
   * @see https://react.dev/learn/you-might-not-need-an-effect#notifying-parent-components-about-state-changes
   */
  'react-you-might-not-need-an-effect/no-pass-live-state-to-parent'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow passing data to parents in an effect.
   * @see https://react.dev/learn/you-might-not-need-an-effect#passing-data-to-the-parent
   */
  'react-you-might-not-need-an-effect/no-pass-data-to-parent'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow subscribing to an external store in an effect.
   * @see https://react.dev/learn/you-might-not-need-an-effect#subscribing-to-an-external-store
   */
  'react-you-might-not-need-an-effect/no-external-store-subscription'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow initializing state in an effect.
   * @see https://tkdodo.eu/blog/avoiding-hydration-mismatches-with-use-sync-external-store
   */
  'react-you-might-not-need-an-effect/no-initialize-state'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce linebreaks after opening and before closing array brackets
   * @deprecated
   * @see https://eslint.style/rules/array-bracket-newline
   */
  'style/array-bracket-newline'?: OxlintTypedRuleEntry<StyleArrayBracketNewline>;
  /**
   * Enforce consistent spacing inside array brackets
   * @deprecated
   * @see https://eslint.style/rules/array-bracket-spacing
   */
  'style/array-bracket-spacing'?: OxlintTypedRuleEntry<StyleArrayBracketSpacing>;
  /**
   * Enforce line breaks after each array element
   * @deprecated
   * @see https://eslint.style/rules/array-element-newline
   */
  'style/array-element-newline'?: OxlintTypedRuleEntry<StyleArrayElementNewline>;
  /**
   * Require parentheses around arrow function arguments
   * @see https://eslint.style/rules/arrow-parens
   */
  'style/arrow-parens'?: OxlintTypedRuleEntry<StyleArrowParens>;
  /**
   * Enforce consistent spacing before and after the arrow in arrow functions
   * @see https://eslint.style/rules/arrow-spacing
   */
  'style/arrow-spacing'?: OxlintTypedRuleEntry<StyleArrowSpacing>;
  /**
   * Disallow or enforce spaces inside of blocks after opening block and before closing block
   * @see https://eslint.style/rules/block-spacing
   */
  'style/block-spacing'?: OxlintTypedRuleEntry<StyleBlockSpacing>;
  /**
   * Enforce consistent brace style for blocks
   * @see https://eslint.style/rules/brace-style
   */
  'style/brace-style'?: OxlintTypedRuleEntry<StyleBraceStyle>;
  /**
   * Require or disallow trailing commas
   * @see https://eslint.style/rules/comma-dangle
   */
  'style/comma-dangle'?: OxlintTypedRuleEntry<StyleCommaDangle>;
  /**
   * Enforce consistent spacing before and after commas
   * @see https://eslint.style/rules/comma-spacing
   */
  'style/comma-spacing'?: OxlintTypedRuleEntry<StyleCommaSpacing>;
  /**
   * Enforce consistent comma style
   * @see https://eslint.style/rules/comma-style
   */
  'style/comma-style'?: OxlintTypedRuleEntry<StyleCommaStyle>;
  /**
   * Enforce consistent spacing inside computed property brackets
   * @see https://eslint.style/rules/computed-property-spacing
   */
  'style/computed-property-spacing'?: OxlintTypedRuleEntry<StyleComputedPropertySpacing>;
  /**
   * Enforce consistent line breaks after opening and before closing braces
   * @see https://eslint.style/rules/curly-newline
   */
  'style/curly-newline'?: OxlintTypedRuleEntry<StyleCurlyNewline>;
  /**
   * Enforce consistent newlines before and after dots
   * @see https://eslint.style/rules/dot-location
   */
  'style/dot-location'?: OxlintTypedRuleEntry<StyleDotLocation>;
  /**
   * Require or disallow newline at the end of files
   * @see https://eslint.style/rules/eol-last
   */
  'style/eol-last'?: OxlintTypedRuleEntry<StyleEolLast>;
  /**
   * Enforce line breaks between arguments of a function call
   * @deprecated
   * @see https://eslint.style/rules/function-call-argument-newline
   */
  'style/function-call-argument-newline'?: OxlintTypedRuleEntry<StyleFunctionCallArgumentNewline>;
  /**
   * Require or disallow spacing between function identifiers and their invocations
   * @see https://eslint.style/rules/function-call-spacing
   */
  'style/function-call-spacing'?: OxlintTypedRuleEntry<StyleFunctionCallSpacing>;
  /**
   * Enforce consistent line breaks inside function parentheses
   * @deprecated
   * @see https://eslint.style/rules/function-paren-newline
   */
  'style/function-paren-newline'?: OxlintTypedRuleEntry<StyleFunctionParenNewline>;
  /**
   * Enforce consistent spacing around `*` operators in generator functions
   * @see https://eslint.style/rules/generator-star-spacing
   */
  'style/generator-star-spacing'?: OxlintTypedRuleEntry<StyleGeneratorStarSpacing>;
  /**
   * Enforce the location of arrow function bodies
   * @see https://eslint.style/rules/implicit-arrow-linebreak
   */
  'style/implicit-arrow-linebreak'?: OxlintTypedRuleEntry<StyleImplicitArrowLinebreak>;
  /**
   * Enforce consistent indentation
   * @see https://eslint.style/rules/indent
   */
  'style/indent'?: OxlintTypedRuleEntry<StyleIndent>;
  /**
   * Indentation for binary operators
   * @see https://eslint.style/rules/indent-binary-ops
   */
  'style/indent-binary-ops'?: OxlintTypedRuleEntry<StyleIndentBinaryOps>;
  /**
   * Enforce or disallow spaces inside of curly braces in JSX attributes and expressions
   * @see https://eslint.style/rules/jsx-child-element-spacing
   */
  'style/jsx-child-element-spacing'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce closing bracket location in JSX
   * @see https://eslint.style/rules/jsx-closing-bracket-location
   */
  'style/jsx-closing-bracket-location'?: OxlintTypedRuleEntry<StyleJsxClosingBracketLocation>;
  /**
   * Enforce closing tag location for multiline JSX
   * @see https://eslint.style/rules/jsx-closing-tag-location
   */
  'style/jsx-closing-tag-location'?: OxlintTypedRuleEntry<StyleJsxClosingTagLocation>;
  /**
   * Disallow unnecessary JSX expressions when literals alone are sufficient or enforce JSX expressions on literals in JSX children or attributes
   * @see https://eslint.style/rules/jsx-curly-brace-presence
   */
  'style/jsx-curly-brace-presence'?: OxlintTypedRuleEntry<StyleJsxCurlyBracePresence>;
  /**
   * Enforce consistent linebreaks in curly braces in JSX attributes and expressions
   * @see https://eslint.style/rules/jsx-curly-newline
   */
  'style/jsx-curly-newline'?: OxlintTypedRuleEntry<StyleJsxCurlyNewline>;
  /**
   * Enforce or disallow spaces inside of curly braces in JSX attributes and expressions
   * @see https://eslint.style/rules/jsx-curly-spacing
   */
  'style/jsx-curly-spacing'?: OxlintTypedRuleEntry<StyleJsxCurlySpacing>;
  /**
   * Enforce or disallow spaces around equal signs in JSX attributes
   * @see https://eslint.style/rules/jsx-equals-spacing
   */
  'style/jsx-equals-spacing'?: OxlintTypedRuleEntry<StyleJsxEqualsSpacing>;
  /**
   * Enforce proper position of the first property in JSX
   * @see https://eslint.style/rules/jsx-first-prop-new-line
   */
  'style/jsx-first-prop-new-line'?: OxlintTypedRuleEntry<StyleJsxFirstPropNewLine>;
  /**
   * Enforce line breaks before and after JSX elements when they are used as arguments to a function.
   * @see https://eslint.style/rules/jsx-function-call-newline
   */
  'style/jsx-function-call-newline'?: OxlintTypedRuleEntry<StyleJsxFunctionCallNewline>;
  /**
   * Enforce props indentation in JSX
   * @see https://eslint.style/rules/jsx-indent-props
   */
  'style/jsx-indent-props'?: OxlintTypedRuleEntry<StyleJsxIndentProps>;
  /**
   * Enforce maximum of props on a single line in JSX
   * @see https://eslint.style/rules/jsx-max-props-per-line
   */
  'style/jsx-max-props-per-line'?: OxlintTypedRuleEntry<StyleJsxMaxPropsPerLine>;
  /**
   * Require or prevent a new line after jsx elements and expressions.
   * @see https://eslint.style/rules/jsx-newline
   */
  'style/jsx-newline'?: OxlintTypedRuleEntry<StyleJsxNewline>;
  /**
   * Require one JSX element per line
   * @see https://eslint.style/rules/jsx-one-expression-per-line
   */
  'style/jsx-one-expression-per-line'?: OxlintTypedRuleEntry<StyleJsxOneExpressionPerLine>;
  /**
   * Enforce PascalCase for user-defined JSX components
   * @see https://eslint.style/rules/jsx-pascal-case
   */
  'style/jsx-pascal-case'?: OxlintTypedRuleEntry<StyleJsxPascalCase>;
  /**
   * Enforce consistent line break styles for JSX props
   * @see https://eslint.style/rules/jsx-props-style
   */
  'style/exp-jsx-props-style'?: OxlintTypedRuleEntry<StyleExpJsxPropsStyle>;
  /**
   * Enforce the consistent use of either double or single quotes in JSX attributes
   * @see https://eslint.style/rules/jsx-quotes
   */
  'style/jsx-quotes'?: OxlintTypedRuleEntry<StyleJsxQuotes>;
  /**
   * Disallow extra closing tags for components without children
   * @see https://eslint.style/rules/jsx-self-closing-comp
   */
  'style/jsx-self-closing-comp'?: OxlintTypedRuleEntry<StyleJsxSelfClosingComp>;
  /**
   * Enforce shorthand for boolean JSX attributes.
   * @see https://eslint.style/rules/jsx-shorthand-boolean
   */
  'style/jsx-shorthand-boolean'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce shorthand fragment syntax.
   * @see https://eslint.style/rules/jsx-shorthand-fragment
   */
  'style/jsx-shorthand-fragment'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce whitespace in and around the JSX opening and closing brackets
   * @see https://eslint.style/rules/jsx-tag-spacing
   */
  'style/jsx-tag-spacing'?: OxlintTypedRuleEntry<StyleJsxTagSpacing>;
  /**
   * Disallow missing parentheses around multiline JSX
   * @see https://eslint.style/rules/jsx-wrap-multilines
   */
  'style/jsx-wrap-multilines'?: OxlintTypedRuleEntry<StyleJsxWrapMultilines>;
  /**
   * Enforce consistent spacing between property names and type annotations in types and interfaces
   * @see https://eslint.style/rules/key-spacing
   */
  'style/key-spacing'?: OxlintTypedRuleEntry<StyleKeySpacing>;
  /**
   * Enforce consistent spacing before and after keywords
   * @see https://eslint.style/rules/keyword-spacing
   */
  'style/keyword-spacing'?: OxlintTypedRuleEntry<StyleKeywordSpacing>;
  /**
   * Enforce position of line comments
   * @see https://eslint.style/rules/line-comment-position
   */
  'style/line-comment-position'?: OxlintTypedRuleEntry<StyleLineCommentPosition>;
  /**
   * Enforce consistent linebreak style
   * @see https://eslint.style/rules/linebreak-style
   */
  'style/linebreak-style'?: OxlintTypedRuleEntry<StyleLinebreakStyle>;
  /**
   * Require empty lines around comments
   * @see https://eslint.style/rules/lines-around-comment
   */
  'style/lines-around-comment'?: OxlintTypedRuleEntry<StyleLinesAroundComment>;
  /**
   * Require or disallow an empty line between class members
   * @see https://eslint.style/rules/lines-between-class-members
   */
  'style/lines-between-class-members'?: OxlintTypedRuleEntry<StyleLinesBetweenClassMembers>;
  /**
   * Enforce consistent spacing and line break styles inside brackets.
   * @see https://eslint.style/rules/list-style
   */
  'style/list-style'?: OxlintTypedRuleEntry<StyleListStyle>;
  /**
   * Enforce a maximum line length
   * @see https://eslint.style/rules/max-len
   */
  'style/max-len'?: OxlintTypedRuleEntry<StyleMaxLen>;
  /**
   * Enforce a maximum number of statements allowed per line
   * @see https://eslint.style/rules/max-statements-per-line
   */
  'style/max-statements-per-line'?: OxlintTypedRuleEntry<StyleMaxStatementsPerLine>;
  /**
   * Require a specific member delimiter style for interfaces and type literals
   * @see https://eslint.style/rules/member-delimiter-style
   */
  'style/member-delimiter-style'?: OxlintTypedRuleEntry<StyleMemberDelimiterStyle>;
  /**
   * Enforce a particular style for multiline comments
   * @see https://eslint.style/rules/multiline-comment-style
   */
  'style/multiline-comment-style'?: OxlintTypedRuleEntry<StyleMultilineCommentStyle>;
  /**
   * Enforce newlines between operands of ternary expressions
   * @see https://eslint.style/rules/multiline-ternary
   */
  'style/multiline-ternary'?: OxlintTypedRuleEntry<StyleMultilineTernary>;
  /**
   * Enforce or disallow parentheses when invoking a constructor with no arguments
   * @see https://eslint.style/rules/new-parens
   */
  'style/new-parens'?: OxlintTypedRuleEntry<StyleNewParens>;
  /**
   * Require a newline after each call in a method chain
   * @see https://eslint.style/rules/newline-per-chained-call
   */
  'style/newline-per-chained-call'?: OxlintTypedRuleEntry<StyleNewlinePerChainedCall>;
  /**
   * Disallow arrow functions where they could be confused with comparisons
   * @see https://eslint.style/rules/no-confusing-arrow
   */
  'style/no-confusing-arrow'?: OxlintTypedRuleEntry<StyleNoConfusingArrow>;
  /**
   * Disallow unnecessary parentheses
   * @see https://eslint.style/rules/no-extra-parens
   */
  'style/no-extra-parens'?: OxlintTypedRuleEntry<StyleNoExtraParens>;
  /**
   * Disallow unnecessary semicolons
   * @see https://eslint.style/rules/no-extra-semi
   */
  'style/no-extra-semi'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow leading or trailing decimal points in numeric literals
   * @see https://eslint.style/rules/no-floating-decimal
   */
  'style/no-floating-decimal'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow mixed binary operators
   * @see https://eslint.style/rules/no-mixed-operators
   */
  'style/no-mixed-operators'?: OxlintTypedRuleEntry<StyleNoMixedOperators>;
  /**
   * Disallow mixed spaces and tabs for indentation
   * @see https://eslint.style/rules/no-mixed-spaces-and-tabs
   */
  'style/no-mixed-spaces-and-tabs'?: OxlintTypedRuleEntry<StyleNoMixedSpacesAndTabs>;
  /**
   * Disallow multiple spaces
   * @see https://eslint.style/rules/no-multi-spaces
   */
  'style/no-multi-spaces'?: OxlintTypedRuleEntry<StyleNoMultiSpaces>;
  /**
   * Disallow multiple empty lines
   * @see https://eslint.style/rules/no-multiple-empty-lines
   */
  'style/no-multiple-empty-lines'?: OxlintTypedRuleEntry<StyleNoMultipleEmptyLines>;
  /**
   * Disallow all tabs
   * @see https://eslint.style/rules/no-tabs
   */
  'style/no-tabs'?: OxlintTypedRuleEntry<StyleNoTabs>;
  /**
   * Disallow trailing whitespace at the end of lines
   * @see https://eslint.style/rules/no-trailing-spaces
   */
  'style/no-trailing-spaces'?: OxlintTypedRuleEntry<StyleNoTrailingSpaces>;
  /**
   * Disallow whitespace before properties
   * @see https://eslint.style/rules/no-whitespace-before-property
   */
  'style/no-whitespace-before-property'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce the location of single-line statements
   * @see https://eslint.style/rules/nonblock-statement-body-position
   */
  'style/nonblock-statement-body-position'?: OxlintTypedRuleEntry<StyleNonblockStatementBodyPosition>;
  /**
   * Enforce consistent line breaks after opening and before closing braces
   * @deprecated
   * @see https://eslint.style/rules/object-curly-newline
   */
  'style/object-curly-newline'?: OxlintTypedRuleEntry<StyleObjectCurlyNewline>;
  /**
   * Enforce consistent spacing inside braces
   * @deprecated
   * @see https://eslint.style/rules/object-curly-spacing
   */
  'style/object-curly-spacing'?: OxlintTypedRuleEntry<StyleObjectCurlySpacing>;
  /**
   * Enforce placing object properties on separate lines
   * @deprecated
   * @see https://eslint.style/rules/object-property-newline
   */
  'style/object-property-newline'?: OxlintTypedRuleEntry<StyleObjectPropertyNewline>;
  /**
   * Require or disallow newlines around variable declarations
   * @see https://eslint.style/rules/one-var-declaration-per-line
   */
  'style/one-var-declaration-per-line'?: OxlintTypedRuleEntry<StyleOneVarDeclarationPerLine>;
  /**
   * Enforce consistent linebreak style for operators
   * @see https://eslint.style/rules/operator-linebreak
   */
  'style/operator-linebreak'?: OxlintTypedRuleEntry<StyleOperatorLinebreak>;
  /**
   * Require or disallow padding within blocks
   * @see https://eslint.style/rules/padded-blocks
   */
  'style/padded-blocks'?: OxlintTypedRuleEntry<StylePaddedBlocks>;
  /**
   * Require or disallow padding lines between statements
   * @see https://eslint.style/rules/padding-line-between-statements
   */
  'style/padding-line-between-statements'?: OxlintTypedRuleEntry<StylePaddingLineBetweenStatements>;
  /**
   * Require quotes around object literal, type literal, interfaces and enums property names
   * @see https://eslint.style/rules/quote-props
   */
  'style/quote-props'?: OxlintTypedRuleEntry<StyleQuoteProps>;
  /**
   * Enforce the consistent use of either backticks, double, or single quotes
   * @see https://eslint.style/rules/quotes
   */
  'style/quotes'?: OxlintTypedRuleEntry<StyleQuotes>;
  /**
   * Enforce spacing between rest and spread operators and their expressions
   * @see https://eslint.style/rules/rest-spread-spacing
   */
  'style/rest-spread-spacing'?: OxlintTypedRuleEntry<StyleRestSpreadSpacing>;
  /**
   * Require or disallow semicolons instead of ASI
   * @see https://eslint.style/rules/semi
   */
  'style/semi'?: OxlintTypedRuleEntry<StyleSemi>;
  /**
   * Enforce consistent spacing before and after semicolons
   * @see https://eslint.style/rules/semi-spacing
   */
  'style/semi-spacing'?: OxlintTypedRuleEntry<StyleSemiSpacing>;
  /**
   * Enforce location of semicolons
   * @see https://eslint.style/rules/semi-style
   */
  'style/semi-style'?: OxlintTypedRuleEntry<StyleSemiStyle>;
  /**
   * Enforce consistent spacing before blocks
   * @see https://eslint.style/rules/space-before-blocks
   */
  'style/space-before-blocks'?: OxlintTypedRuleEntry<StyleSpaceBeforeBlocks>;
  /**
   * Enforce consistent spacing before function parenthesis
   * @see https://eslint.style/rules/space-before-function-paren
   */
  'style/space-before-function-paren'?: OxlintTypedRuleEntry<StyleSpaceBeforeFunctionParen>;
  /**
   * Enforce consistent spacing inside parentheses
   * @see https://eslint.style/rules/space-in-parens
   */
  'style/space-in-parens'?: OxlintTypedRuleEntry<StyleSpaceInParens>;
  /**
   * Require spacing around infix operators
   * @see https://eslint.style/rules/space-infix-ops
   */
  'style/space-infix-ops'?: OxlintTypedRuleEntry<StyleSpaceInfixOps>;
  /**
   * Enforce consistent spacing before or after unary operators
   * @see https://eslint.style/rules/space-unary-ops
   */
  'style/space-unary-ops'?: OxlintTypedRuleEntry<StyleSpaceUnaryOps>;
  /**
   * Enforce consistent spacing after the `//` or `/*` in a comment
   * @see https://eslint.style/rules/spaced-comment
   */
  'style/spaced-comment'?: OxlintTypedRuleEntry<StyleSpacedComment>;
  /**
   * Enforce spacing around colons of switch statements
   * @see https://eslint.style/rules/switch-colon-spacing
   */
  'style/switch-colon-spacing'?: OxlintTypedRuleEntry<StyleSwitchColonSpacing>;
  /**
   * Require or disallow spacing around embedded expressions of template strings
   * @see https://eslint.style/rules/template-curly-spacing
   */
  'style/template-curly-spacing'?: OxlintTypedRuleEntry<StyleTemplateCurlySpacing>;
  /**
   * Require or disallow spacing between template tags and their literals
   * @see https://eslint.style/rules/template-tag-spacing
   */
  'style/template-tag-spacing'?: OxlintTypedRuleEntry<StyleTemplateTagSpacing>;
  /**
   * Require consistent spacing around type annotations
   * @see https://eslint.style/rules/type-annotation-spacing
   */
  'style/type-annotation-spacing'?: OxlintTypedRuleEntry<StyleTypeAnnotationSpacing>;
  /**
   * Enforces consistent spacing inside TypeScript type generics
   * @see https://eslint.style/rules/type-generic-spacing
   */
  'style/type-generic-spacing'?: OxlintTypedRuleEntry<StyleTypeGenericSpacing>;
  /**
   * Expect space before the type declaration in the named tuple
   * @see https://eslint.style/rules/type-named-tuple-spacing
   */
  'style/type-named-tuple-spacing'?: OxlintTypedRuleEntry<[]>;
  /**
   * Require parentheses around immediate `function` invocations
   * @see https://eslint.style/rules/wrap-iife
   */
  'style/wrap-iife'?: OxlintTypedRuleEntry<StyleWrapIife>;
  /**
   * Require parenthesis around regex literals
   * @see https://eslint.style/rules/wrap-regex
   */
  'style/wrap-regex'?: OxlintTypedRuleEntry<[]>;
  /**
   * Require or disallow spacing around the `*` in `yield*` expressions
   * @see https://eslint.style/rules/yield-star-spacing
   */
  'style/yield-star-spacing'?: OxlintTypedRuleEntry<StyleYieldStarSpacing>;
  /**
   * Enforce promises from async event methods are handled
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/await-async-events.md
   */
  'testing-library/await-async-events'?: OxlintTypedRuleEntry<TestingLibraryAwaitAsyncEvents>;
  /**
   * Enforce promises from async queries to be handled
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/await-async-queries.md
   */
  'testing-library/await-async-queries'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce promises from async utils to be awaited properly
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/await-async-utils.md
   */
  'testing-library/await-async-utils'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ensures consistent usage of `data-testid`
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/consistent-data-testid.md
   */
  'testing-library/consistent-data-testid'?: OxlintTypedRuleEntry<TestingLibraryConsistentDataTestid>;
  /**
   * Disallow unnecessary `await` for sync events
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-await-sync-events.md
   */
  'testing-library/no-await-sync-events'?: OxlintTypedRuleEntry<TestingLibraryNoAwaitSyncEvents>;
  /**
   * Disallow unnecessary `await` for sync queries
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-await-sync-queries.md
   */
  'testing-library/no-await-sync-queries'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow the use of `container` methods
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-container.md
   */
  'testing-library/no-container'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow the use of debugging utilities like `debug`
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-debugging-utils.md
   */
  'testing-library/no-debugging-utils'?: OxlintTypedRuleEntry<TestingLibraryNoDebuggingUtils>;
  /**
   * Disallow importing from DOM Testing Library
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-dom-import.md
   */
  'testing-library/no-dom-import'?: OxlintTypedRuleEntry<TestingLibraryNoDomImport>;
  /**
   * Disallow the use of the global RegExp flag (/g) in queries
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-global-regexp-flag-in-query.md
   */
  'testing-library/no-global-regexp-flag-in-query'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow the use of `cleanup`
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-manual-cleanup.md
   */
  'testing-library/no-manual-cleanup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow direct Node access
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-node-access.md
   */
  'testing-library/no-node-access'?: OxlintTypedRuleEntry<TestingLibraryNoNodeAccess>;
  /**
   * Disallow the use of promises passed to a `fireEvent` method
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-promise-in-fire-event.md
   */
  'testing-library/no-promise-in-fire-event'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow the use of `render` in testing frameworks setup functions
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-render-in-lifecycle.md
   */
  'testing-library/no-render-in-lifecycle'?: OxlintTypedRuleEntry<TestingLibraryNoRenderInLifecycle>;
  /**
   * Ensure no `data-testid` queries are used
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-test-id-queries.md
   */
  'testing-library/no-test-id-queries'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow wrapping Testing Library utils or empty callbacks in `act`
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-unnecessary-act.md
   */
  'testing-library/no-unnecessary-act'?: OxlintTypedRuleEntry<TestingLibraryNoUnnecessaryAct>;
  /**
   * Disallow the use of multiple `expect` calls inside `waitFor`
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-wait-for-multiple-assertions.md
   */
  'testing-library/no-wait-for-multiple-assertions'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow the use of side effects in `waitFor`
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-wait-for-side-effects.md
   */
  'testing-library/no-wait-for-side-effects'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ensures no snapshot is generated inside of a `waitFor` call
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/no-wait-for-snapshot.md
   */
  'testing-library/no-wait-for-snapshot'?: OxlintTypedRuleEntry<[]>;
  /**
   * Suggest using explicit assertions rather than standalone queries
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/prefer-explicit-assert.md
   */
  'testing-library/prefer-explicit-assert'?: OxlintTypedRuleEntry<TestingLibraryPreferExplicitAssert>;
  /**
   * Suggest using `find(All)By*` query instead of `waitFor` + `get(All)By*` to wait for elements
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/prefer-find-by.md
   */
  'testing-library/prefer-find-by'?: OxlintTypedRuleEntry<[]>;
  /**
   * Suggest using implicit assertions for getBy* & findBy* queries
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/prefer-implicit-assert.md
   */
  'testing-library/prefer-implicit-assert'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ensure appropriate `get*`/`query*` queries are used with their respective matchers
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/prefer-presence-queries.md
   */
  'testing-library/prefer-presence-queries'?: OxlintTypedRuleEntry<TestingLibraryPreferPresenceQueries>;
  /**
   * Suggest using `queryBy*` queries when waiting for disappearance
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/prefer-query-by-disappearance.md
   */
  'testing-library/prefer-query-by-disappearance'?: OxlintTypedRuleEntry<[]>;
  /**
   * Ensure the configured `get*`/`query*` query is used with the corresponding matchers
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/prefer-query-matchers.md
   */
  'testing-library/prefer-query-matchers'?: OxlintTypedRuleEntry<TestingLibraryPreferQueryMatchers>;
  /**
   * Suggest using `screen` while querying
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/prefer-screen-queries.md
   */
  'testing-library/prefer-screen-queries'?: OxlintTypedRuleEntry<[]>;
  /**
   * Suggest using `userEvent` over `fireEvent` for simulating user interactions
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/prefer-user-event.md
   */
  'testing-library/prefer-user-event'?: OxlintTypedRuleEntry<TestingLibraryPreferUserEvent>;
  /**
   * Suggest using userEvent with setup() instead of direct methods
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/prefer-user-event-setup.md
   */
  'testing-library/prefer-user-event-setup'?: OxlintTypedRuleEntry<[]>;
  /**
   * Enforce a valid naming for return value from `render`
   * @see https://github.com/testing-library/eslint-plugin-testing-library/tree/main/docs/rules/render-result-naming-convention.md
   */
  'testing-library/render-result-naming-convention'?: OxlintTypedRuleEntry<[]>;
  /**
   * Disallow duplicate imports
   */
  'custom/no-duplicate-imports'?: OxlintTypedRuleEntry<CustomNoDuplicateImports>;
  /**
   * Disallow inline type imports mixed with value imports in the same statement
   */
  'custom/no-inline-type-imports'?: OxlintTypedRuleEntry<[]>;
  /**
   * Prohibit destructuring and inline object types in function parameters
   */
  'custom/no-param-destructuring'?: OxlintTypedRuleEntry<CustomNoParamDestructuring>;
}
type AntfuConsistentChaining = [
  {
    /** Allow leading property access to be on the same line */
    allowLeadingPropertyAccess?: boolean;
  },
];
type AntfuConsistentListNewline = [
  {
    ArrayExpression?: boolean;
    ArrayPattern?: boolean;
    ArrowFunctionExpression?: boolean;
    CallExpression?: boolean;
    ExportNamedDeclaration?: boolean;
    FunctionDeclaration?: boolean;
    FunctionExpression?: boolean;
    IfStatement?: boolean;
    ImportDeclaration?: boolean;
    JSONArrayExpression?: boolean;
    JSONObjectExpression?: boolean;
    JSXOpeningElement?: boolean;
    NewExpression?: boolean;
    ObjectExpression?: boolean;
    ObjectPattern?: boolean;
    TSFunctionType?: boolean;
    TSInterfaceDeclaration?: boolean;
    TSTupleType?: boolean;
    TSTypeLiteral?: boolean;
    TSTypeParameterDeclaration?: boolean;
    TSTypeParameterInstantiation?: boolean;
  },
];
type AntfuIndentUnindent = [
  {
    indent?: number;
    tags?: string[];
  },
];
type AntfuReasonableNewline = [
  {
    arrayLineLength?: number;
    minArrayItems?: number;
    minObjectProperties?: number;
    objectLineLength?: number;
  },
];
type SonarjsFunctionName = [
  {
    format?: string;
    ignoreCallArgumentKeys?: boolean;
  },
];
type SonarjsClassName = [
  {
    format?: string;
  },
];
type SonarjsMaxLines = [
  {
    maximum?: number;
  },
];
type SonarjsVariableName = [
  {
    format?: string;
  },
];
type SonarjsCommentRegex = [
  {
    flags?: string;
    message?: string;
    regularExpression?: string;
  },
];
type SonarjsNestedControlFlow = [
  {
    maximumNestingLevel?: number;
  },
];
type SonarjsMaxLinesPerFunction = [
  {
    maximum?: number;
  },
];
type SonarjsExpressionComplexity = [
  {
    max?: number;
  },
];
type SonarjsNoDuplicateString = [
  {
    ignoreStrings?: string;
    threshold?: number;
  },
];
type SonarjsFileHeader = [
  {
    headerFormat?: string;
    isRegularExpression?: boolean;
  },
];
type SonarjsMaxSwitchCases = [number];
type SonarjsCyclomaticComplexity = [
  {
    threshold?: number;
  },
];
type SonarjsNoNestedFunctions = [
  {
    threshold?: number;
  },
];
type SonarjsNoHardcodedPasswords = [
  {
    passwordWords?: string[];
  },
];
type SonarjsNewOperatorMisuse = [
  {
    considerJSDoc?: boolean;
  },
];
type SonarjsArrowFunctionConvention = [
  {
    requireBodyBraces?: boolean;
    requireParameterParentheses?: boolean;
  },
];
type SonarjsCognitiveComplexity = ['silence-issues' | number, 'silence-issues'];
type SonarjsNoIdenticalFunctions = [number];
type SonarjsNoImplicitDependencies = [
  {
    whitelist?: string[];
  },
];
type SonarjsMaxUnionSize = [
  {
    threshold?: number;
  },
];
type SonarjsNoIntrusivePermissions = [
  {
    permissions?: string[];
  },
];
type SonarjsContentLength = [
  {
    fileUploadSizeLimit?: number;
    standardSizeLimit?: number;
  },
];
type SonarjsRegexComplexity = [
  {
    threshold?: number;
  },
];
type SonarjsNoHardcodedSecrets = [
  {
    randomnessSensibility?: number;
    secretWords?: string;
  },
];
type RegexpHexadecimalEscape = ['always' | 'never'];
type RegexpLetterCase = [
  {
    caseInsensitive?: 'ignore' | 'lowercase' | 'uppercase';
    controlEscape?: 'ignore' | 'lowercase' | 'uppercase';
    hexadecimalEscape?: 'ignore' | 'lowercase' | 'uppercase';
    unicodeEscape?: 'ignore' | 'lowercase' | 'uppercase';
  },
];
type RegexpMatchAny = [
  {
    allows?: ('[\\s\\S]' | '[\\S\\s]' | '[^]' | 'dotAll')[];
  },
];
type RegexpNoDupeDisjunctions = [
  {
    report?: 'all' | 'interesting' | 'trivial';
    reportExponentialBacktracking?: 'certain' | 'none' | 'potential';
    reportUnreachable?: 'certain' | 'potential';
  },
];
type RegexpNoLazyEnds = [
  {
    ignorePartial?: boolean;
  },
];
type RegexpNoLegacyFeatures = [
  {
    prototypeMethods?: 'compile'[];
    staticProperties?: ('$_' | "$'" | '$&' | '$`' | '$+' | '$1' | '$2' | '$3' | '$4' | '$5' | '$6' | '$7' | '$8' | '$9' | 'input' | 'lastMatch' | 'lastParen' | 'leftContext' | 'rightContext')[];
  },
];
type RegexpNoMisleadingCapturingGroup = [
  {
    reportBacktrackingEnds?: boolean;
  },
];
type RegexpNoMisleadingUnicodeCharacter = [
  {
    fixable?: boolean;
  },
];
type RegexpNoMissingGFlag = [
  {
    strictTypes?: boolean;
  },
];
type RegexpNoObscureRange = [
  {
    allowed?: 'all' | 'alphanumeric' | ('alphanumeric' | string)[] | ['all' | 'alphanumeric'];
  },
];
type RegexpNoSuperLinearBacktracking = [
  {
    report?: 'certain' | 'potential';
  },
];
type RegexpNoSuperLinearMove = [
  {
    ignorePartial?: boolean;
    ignoreSticky?: boolean;
    report?: 'certain' | 'potential';
  },
];
type RegexpNoUnusedCapturingGroup = [
  {
    allowNamed?: boolean;
    fixable?: boolean;
  },
];
type RegexpNoUselessCharacterClass = [
  {
    ignores?: string[];
  },
];
type RegexpNoUselessFlag = [
  {
    ignore?: ('g' | 'i' | 'm' | 's' | 'y')[];
    strictTypes?: boolean;
  },
];
type RegexpNoUselessNonCapturingGroup = [
  {
    allowTop?: 'always' | 'never' | 'partial' | boolean;
  },
];
type RegexpOptimalQuantifierConcatenation = [
  {
    capturingGroups?: 'ignore' | 'report';
  },
];
type RegexpPreferCharacterClass = [
  {
    minAlternatives?: number;
  },
];
type RegexpPreferD = [
  {
    insideCharacterClass?: 'd' | 'ignore' | 'range';
  },
];
type RegexpPreferLookaround = [
  {
    lookbehind?: boolean;
    strictTypes?: boolean;
  },
];
type RegexpPreferNamedReplacement = [
  {
    strictTypes?: boolean;
  },
];
type RegexpPreferQuantifier = [
  {
    allows?: string[];
  },
];
type RegexpPreferRange = [
  {
    target?: 'all' | 'alphanumeric' | ('alphanumeric' | string)[] | ['all' | 'alphanumeric'];
  },
];
type RegexpPreferResultArrayGroups = [
  {
    strictTypes?: boolean;
  },
];
type RegexpSortCharacterClassElements = [
  {
    order?: ('[]' | '*' | '\\d' | '\\p' | '\\q' | '\\s' | '\\w')[];
  },
];
type RegexpUnicodeEscape = ['unicodeCodePointEscape' | 'unicodeEscape'];
type RegexpUnicodeProperty = [
  {
    generalCategory?: 'always' | 'ignore' | 'never';
    key?: 'ignore' | 'long' | 'short';
    property?:
      | 'ignore'
      | 'long'
      | 'short'
      | {
          binary?: 'ignore' | 'long' | 'short';
          generalCategory?: 'ignore' | 'long' | 'short';
          script?: 'ignore' | 'long' | 'short';
        };
  },
];
type E18eBanDependencies = [
  {
    /** Module names to allow even if matched by a preset */
    allowed?: string[];
    /** Additional module names to disallow */
    modules?: string[];
    /** Preset groups of modules to disallow */
    presets?: string[];
  },
];
type DeMorganNoNegatedDisjunction = [
  {
    /** Transform negated disjunctions that mix `&&` and `||` without grouping parentheses */
    enforceForMixedOperators?: boolean;
  },
];
type ZodArrayStyle = [
  {
    /** Decides which style for zod array function */
    style?: 'function' | 'method';
  },
];
type ZodConsistentImportSource = [
  {
    /** An array of allowed Zod import sources. */
    sources?: ('zod' | 'zod/v3' | 'zod/v4')[];
  },
];
type ZodConsistentImport = [
  {
    /** Specifies the import syntax to use for Zod. */
    syntax?: 'default' | 'named' | 'namespace';
  },
];
type ZodConsistentObjectPropertyKeyStyle = [
  {
    /** Decides which object schema creation methods are checked */
    allow?: ('looseObject' | 'object' | 'strictObject')[];
    /** Decides which naming style to enforce for object property keys */
    style?: 'camelCase' | 'snake_case';
  },
];
type ZodConsistentObjectSchemaType = [
  {
    /** Decides which object methods are allowed */
    allow?: ('looseObject' | 'object' | 'strictObject')[];
  },
];
type ZodConsistentSchemaVarName = [
  {
    /** The required suffix for Zod schema variables */
    after?: string;
    /** The required prefix for Zod schema variables */
    before?: string;
  },
];
type ZodConsistentSchemaOutputTypeStyle = [
  {
    /** Decides which style to use for schema type inference */
    style?: 'infer' | 'output';
  },
];
type ZodNoConflictingChecks = [
  {
    /** Report technically valid but almost certainly mistaken combinations */
    checkConfusingCases?: boolean;
    /** Report provably unsatisfiable combinations — the checks can never all pass */
    checkImpossibleCases?: boolean;
    /** Report checks that don't apply to the schema's base type */
    checkInapplicableChecks?: boolean;
  },
];
type ZodNoOptionalAndDefaultTogether = [
  {
    /** Determines which method to keep when both are present */
    preferredMethod?: 'default' | 'none' | 'optional';
  },
];
type ZodPreferTopLevelStringFormats = [
  {
    /** Top-level string format methods to ignore for this rule. */
    ignore?: (
      | 'base64'
      | 'base64url'
      | 'cidrv4'
      | 'cidrv6'
      | 'cuid'
      | 'cuid2'
      | 'date'
      | 'datetime'
      | 'duration'
      | 'e164'
      | 'email'
      | 'emoji'
      | 'guid'
      | 'ipv4'
      | 'ipv6'
      | 'jwt'
      | 'ksuid'
      | 'nanoid'
      | 'time'
      | 'ulid'
      | 'url'
      | 'uuid'
      | 'uuidv4'
      | 'uuidv6'
      | 'uuidv7'
      | 'xid'
    )[];
  },
];
type ZodSchemaErrorPropertyStyle = [
  {
    /** Example code to help the user understand the required pattern */
    example?: string;
    /** An ESQuery string to match the required pattern */
    selector?: string;
  },
];
type PerfectionistSortVariableDeclarations = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'initialized' | 'uninitialized';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Selector filter. */
          selector?: 'initialized' | 'uninitialized';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Regular expression. */
  ignoreCallbackDependenciesPatterns?:
    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string;
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
  /** Enables experimental dependency detection for sorting rules that support it. */
  useExperimentalDependencyDetection?: boolean;
}[];
type PerfectionistSortIntersectionTypes = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'conditional' | 'function' | 'import' | 'intersection' | 'keyword' | 'literal' | 'named' | 'nullish' | 'object' | 'operator' | 'tuple' | 'union';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Selector filter. */
          selector?: 'conditional' | 'function' | 'import' | 'intersection' | 'keyword' | 'literal' | 'named' | 'nullish' | 'object' | 'operator' | 'tuple' | 'union';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  ignoreCallableTypes?: boolean;
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortImportAttributes = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortExportAttributes = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortHeritageClauses = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortArrayIncludes = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'literal';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Selector filter. */
          selector?: 'literal';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortNamedImports = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        /** Modifier filters. */
        modifiers?: ('type' | 'value')[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'import';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Modifier filters. */
          modifiers?: ('type' | 'value')[];
          /** Selector filter. */
          selector?: 'import';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether to ignore alias names. */
  ignoreAlias?: boolean;
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortNamedExports = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        /** Modifier filters. */
        modifiers?: ('type' | 'value')[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'export';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Modifier filters. */
          modifiers?: ('type' | 'value')[];
          /** Selector filter. */
          selector?: 'export';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether to ignore alias names. */
  ignoreAlias?: boolean;
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortObjectTypes = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Regular expression. */
        elementValuePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'name' | 'value';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        /** Modifier filters. */
        modifiers?: ('multiline' | 'optional' | 'required')[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'index-signature' | 'member' | 'method' | 'property';
        sortBy?: 'name' | 'value';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Regular expression. */
          elementValuePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Modifier filters. */
          modifiers?: ('multiline' | 'optional' | 'required')[];
          /** Selector filter. */
          selector?: 'index-signature' | 'member' | 'method' | 'property';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'name' | 'value';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        sortBy?: 'name' | 'value';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    sortBy?: 'name' | 'value';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'name' | 'value';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        sortBy?: 'name' | 'value';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  sortBy?: 'name' | 'value';
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Regular expression. */
    declarationCommentMatchesPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
              scope?: 'deep' | 'shallow';
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
          scope?: 'deep' | 'shallow';
        }
      | string;
    /** Regular expression. */
    declarationMatchesPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
              scope?: 'deep' | 'shallow';
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
          scope?: 'deep' | 'shallow';
        }
      | string;
    /** Specifies whether to only match types that have exclusively numeric keys. */
    hasNumericKeysOnly?: boolean;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortUnionTypes = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'conditional' | 'function' | 'import' | 'intersection' | 'keyword' | 'literal' | 'named' | 'nullish' | 'object' | 'operator' | 'tuple' | 'union';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Selector filter. */
          selector?: 'conditional' | 'function' | 'import' | 'intersection' | 'keyword' | 'literal' | 'named' | 'nullish' | 'object' | 'operator' | 'tuple' | 'union';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortSwitchCase = [
  {
    /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
    alphabet?: string;
    /** Fallback sort order. */
    fallbackSort?: {
      /** Specifies whether to sort items in ascending or descending order. */
      order?: 'asc' | 'desc';
      /** Specifies the sorting method. */
      type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
    };
    /** Controls whether sorting should be case-sensitive or not. */
    ignoreCase?: boolean;
    /** Specifies the sorting locales. */
    locales?: string | string[];
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies whether to trim, remove, or keep special characters before sorting. */
    specialCharacters?: 'keep' | 'remove' | 'trim';
    /** Specifies the sorting method. */
    type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  },
];
type PerfectionistSortDecorators = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Controls whether sorting should be enabled for class accessor decorators. */
  sortOnAccessors?: boolean;
  /** Controls whether sorting should be enabled for class decorators. */
  sortOnClasses?: boolean;
  /** Controls whether sorting should be enabled for class method decorators. */
  sortOnMethods?: boolean;
  /** Controls whether sorting should be enabled for method parameter decorators. */
  sortOnParameters?: boolean;
  /** Controls whether sorting should be enabled for class property decorators. */
  sortOnProperties?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
}[];
type PerfectionistSortInterfaces = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Regular expression. */
        elementValuePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'name' | 'value';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        /** Modifier filters. */
        modifiers?: ('multiline' | 'optional' | 'required')[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'index-signature' | 'member' | 'method' | 'property';
        sortBy?: 'name' | 'value';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Regular expression. */
          elementValuePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Modifier filters. */
          modifiers?: ('multiline' | 'optional' | 'required')[];
          /** Selector filter. */
          selector?: 'index-signature' | 'member' | 'method' | 'property';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'name' | 'value';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        sortBy?: 'name' | 'value';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    sortBy?: 'name' | 'value';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'name' | 'value';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        sortBy?: 'name' | 'value';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  sortBy?: 'name' | 'value';
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Regular expression. */
    declarationCommentMatchesPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
              scope?: 'deep' | 'shallow';
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
          scope?: 'deep' | 'shallow';
        }
      | string;
    /** Regular expression. */
    declarationMatchesPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
              scope?: 'deep' | 'shallow';
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
          scope?: 'deep' | 'shallow';
        }
      | string;
    /** Specifies whether to only match types that have exclusively numeric keys. */
    hasNumericKeysOnly?: boolean;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortJsxProps = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Regular expression. */
        elementValuePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        /** Modifier filters. */
        modifiers?: ('multiline' | 'shorthand')[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'prop';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Regular expression. */
          elementValuePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Modifier filters. */
          modifiers?: ('multiline' | 'shorthand')[];
          /** Selector filter. */
          selector?: 'prop';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
    /** Regular expression. */
    tagMatchesPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
  };
}[];
type PerfectionistSortModules = [
  {
    /** Specifies the node types to analyze as module blocks, in addition to the built-in ones. */
    additionalModuleBlockTypes?: string[];
    /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
    alphabet?: string;
    /** Defines custom groups to match specific members. */
    customGroups?: /** Custom group. */
    (
      | {
          /** Regular expression. */
          decoratorNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Fallback sort order. */
          fallbackSort?: {
            /** Specifies whether to sort items in ascending or descending order. */
            order?: 'asc' | 'desc';
            /** Specifies the sorting method. */
            type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted' | 'usage';
          };
          /** Custom group name. */
          groupName: string;
          /** Modifier filters. */
          modifiers?: ('arrow' | 'async' | 'declare' | 'decorated' | 'default' | 'export')[];
          newlinesInside?:
            /** Specifies how to handle newlines between groups elements */
            'ignore' | number;
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Selector filter. */
          selector?: 'class' | 'enum' | 'function' | 'interface' | 'type';
          /** Specifies the sorting method. */
          type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted' | 'usage';
        }
      /** Custom group block. */
      | {
          anyOf: {
            /** Regular expression. */
            decoratorNamePattern?:
              | (
                  | {
                      /** Regular expression flags. */
                      flags?: string;
                      /** Regular expression pattern. */
                      pattern: string;
                    }
                  | string
                )[]
              /** Regular expression. */
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string;
            /** Regular expression. */
            elementNamePattern?:
              | (
                  | {
                      /** Regular expression flags. */
                      flags?: string;
                      /** Regular expression pattern. */
                      pattern: string;
                    }
                  | string
                )[]
              /** Regular expression. */
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string;
            /** Modifier filters. */
            modifiers?: ('arrow' | 'async' | 'declare' | 'decorated' | 'default' | 'export')[];
            /** Selector filter. */
            selector?: 'class' | 'enum' | 'function' | 'interface' | 'type';
          }[];
          /** Fallback sort order. */
          fallbackSort?: {
            /** Specifies whether to sort items in ascending or descending order. */
            order?: 'asc' | 'desc';
            /** Specifies the sorting method. */
            type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted' | 'usage';
          };
          /** Custom group name. */
          groupName: string;
          newlinesInside?:
            /** Specifies how to handle newlines between groups elements */
            'ignore' | number;
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted' | 'usage';
        }
    )[];
    /** Fallback sort order. */
    fallbackSort?: {
      /** Specifies whether to sort items in ascending or descending order. */
      order?: 'asc' | 'desc';
      /** Specifies the sorting method. */
      type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted' | 'usage';
    };
    /** Specifies a list of groups for sorting. */
    groups?: (
      | {
          /** Specifies a comment to enforce above the group. */
          commentAbove?: string;
          /** Fallback sort order. */
          fallbackSort?: {
            /** Specifies whether to sort items in ascending or descending order. */
            order?: 'asc' | 'desc';
            /** Specifies the sorting method. */
            type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted' | 'usage';
          };
          group: string | string[];
          newlinesInside?:
            /** Specifies how to handle newlines between groups elements */
            'ignore' | number;
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted' | 'usage';
        }
      | {
          newlinesBetween:
            /** Specifies how to handle newlines between groups. */
            'ignore' | number;
        }
      | string
      | string[]
    )[];
    /** Controls whether sorting should be case-sensitive or not. */
    ignoreCase?: boolean;
    /** Specifies the sorting locales. */
    locales?: string | string[];
    newlinesBetween?:
      /** Specifies how to handle newlines between groups. */
      'ignore' | number;
    newlinesBetweenOverloadSignatures?:
      /** Specifies how to handle newlines between groups. */
      'ignore' | number;
    newlinesInside?:
      /** Specifies how to handle newlines between groups elements */
      'ignore' | number | 'newlinesBetween';
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Enables the use of comments to separate the nodes into logical groups. */
    partitionByComment?:
      /** Regular expression. */

      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string
      | {
          /** Enables specific block comments to separate the nodes. */
          block?:
            /** Regular expression. */

            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string
            | boolean;
          /** Enables specific line comments to separate the nodes. */
          line?:
            /** Regular expression. */

            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string
            | boolean;
        }
      | boolean;
    /** Enables the use of newlines to separate the nodes into logical groups. */
    partitionByNewLine?: boolean;
    /** Enables sorting of arrow functions declared with const. */
    sortArrowFunctions?: boolean;
    /** Specifies whether to trim, remove, or keep special characters before sorting. */
    specialCharacters?: 'keep' | 'remove' | 'trim';
    tsconfig?: {
      /** Specifies the tsConfig filename. */
      filename?: string;
      /** Specifies the tsConfig root directory. */
      rootDir: string;
    };
    /** Specifies the sorting method. */
    type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted' | 'usage';
    /** Enables experimental dependency detection for sorting rules that support it. */
    useExperimentalDependencyDetection?: boolean;
  },
];
type PerfectionistSortClasses = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        decoratorNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Regular expression. */
        elementValuePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        /** Modifier filters. */
        modifiers?: ('abstract' | 'async' | 'declare' | 'decorated' | 'optional' | 'override' | 'private' | 'protected' | 'public' | 'readonly' | 'static')[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'accessor-property' | 'constructor' | 'function-property' | 'get-method' | 'index-signature' | 'method' | 'property' | 'set-method' | 'static-block';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          decoratorNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Regular expression. */
          elementValuePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Modifier filters. */
          modifiers?: ('abstract' | 'async' | 'declare' | 'decorated' | 'optional' | 'override' | 'private' | 'protected' | 'public' | 'readonly' | 'static')[];
          /** Selector filter. */
          selector?: 'accessor-property' | 'constructor' | 'function-property' | 'get-method' | 'index-signature' | 'method' | 'property' | 'set-method' | 'static-block';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Regular expression. */
  ignoreCallbackDependenciesPatterns?:
    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string;
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesBetweenOverloadSignatures?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
  /** Enables experimental dependency detection for sorting rules that support it. */
  useExperimentalDependencyDetection?: boolean;
}[];
type PerfectionistSortImports = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'path' | 'specifier';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'type-import-first' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        /** Modifier filters. */
        modifiers?: ('default' | 'multiline' | 'named' | 'require' | 'side-effect' | 'singleline' | 'ts-equals' | 'type' | 'value' | 'wildcard')[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'builtin' | 'external' | 'import' | 'index' | 'internal' | 'parent' | 'sibling' | 'side-effect-style' | 'side-effect' | 'style' | 'subpath' | 'tsconfig-path' | 'type';
        sortBy?: 'path' | 'specifier';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'type-import-first' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Modifier filters. */
          modifiers?: ('default' | 'multiline' | 'named' | 'require' | 'side-effect' | 'singleline' | 'ts-equals' | 'type' | 'value' | 'wildcard')[];
          /** Selector filter. */
          selector?: 'builtin' | 'external' | 'import' | 'index' | 'internal' | 'parent' | 'sibling' | 'side-effect-style' | 'side-effect' | 'style' | 'subpath' | 'tsconfig-path' | 'type';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'path' | 'specifier';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'type-import-first' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        sortBy?: 'path' | 'specifier';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'type-import-first' | 'unsorted';
      }
  )[];
  /** Specifies the environment. */
  environment?: 'bun' | 'node';
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    sortBy?: 'path' | 'specifier';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'type-import-first' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'path' | 'specifier';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'type-import-first' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        sortBy?: 'path' | 'specifier';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'type-import-first' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Regular expression. */
  internalPattern?:
    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  /** Specifies the maximum line length. */
  maxLineLength?: number;
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  sortBy?: 'path' | 'specifier';
  /** Controls whether side-effect imports should be sorted. */
  sortSideEffects?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  tsconfig?: {
    /** Specifies the tsConfig filename. */
    filename?: string;
    /** Specifies the tsConfig root directory. */
    rootDir: string;
  };
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'type-import-first' | 'unsorted';
  /** Enables experimental dependency detection for sorting rules that support it. */
  useExperimentalDependencyDetection?: boolean;
}[];
type PerfectionistSortExports = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        /** Modifier filters. */
        modifiers?: ('multiline' | 'named' | 'singleline' | 'type' | 'value' | 'wildcard')[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'export';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Modifier filters. */
          modifiers?: ('multiline' | 'named' | 'singleline' | 'type' | 'value' | 'wildcard')[];
          /** Selector filter. */
          selector?: 'export';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
}[];
type PerfectionistSortObjects = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Regular expression. */
        elementValuePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'name' | 'value';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        /** Modifier filters. */
        modifiers?: 'multiline'[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'member' | 'method' | 'property';
        sortBy?: 'name' | 'value';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Regular expression. */
          elementValuePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Modifier filters. */
          modifiers?: 'multiline'[];
          /** Selector filter. */
          selector?: 'member' | 'method' | 'property';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'name' | 'value';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        sortBy?: 'name' | 'value';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    sortBy?: 'name' | 'value';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          sortBy?: 'name' | 'value';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        sortBy?: 'name' | 'value';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Regular expression. */
  ignoreCallbackDependenciesPatterns?:
    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string;
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Controls whether to partition objects by computed keys. */
  partitionByComputedKey?: boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  sortBy?: 'name' | 'value';
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Controls whether to sort styled components. */
  styledComponents?: boolean;
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Regular expression. */
    callingFunctionNamePattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
              scope?: 'deep' | 'shallow';
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
          scope?: 'deep' | 'shallow';
        }
      | string;
    /** Regular expression. */
    declarationCommentMatchesPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
              scope?: 'deep' | 'shallow';
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
          scope?: 'deep' | 'shallow';
        }
      | string;
    /** Regular expression. */
    declarationMatchesPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
              scope?: 'deep' | 'shallow';
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
          scope?: 'deep' | 'shallow';
        }
      | string;
    /** Specifies whether to only match objects that have exclusively numeric keys. */
    hasNumericKeysOnly?: boolean;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
    /** Specifies whether to only match destructured objects or regular objects. */
    objectType?: 'destructured' | 'non-destructured';
  };
  /** Enables experimental dependency detection for sorting rules that support it. */
  useExperimentalDependencyDetection?: boolean;
}[];
type PerfectionistSortEnums = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Regular expression. */
        elementValuePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Regular expression. */
          elementValuePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to sort enums by value. */
  sortByValue?: 'always' | 'ifNumericEnum' | 'never';
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
  /** Enables experimental dependency detection for sorting rules that support it. */
  useExperimentalDependencyDetection?: boolean;
}[];
type PerfectionistSortSets = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'literal';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Selector filter. */
          selector?: 'literal';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortMaps = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf?: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortConstructorParameters = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        decoratorNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        /** Modifier filters. */
        modifiers?: ('decorated' | 'override' | 'private' | 'protected' | 'public' | 'readonly')[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'parameter';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          decoratorNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Modifier filters. */
          modifiers?: ('decorated' | 'override' | 'private' | 'protected' | 'public' | 'readonly')[];
          /** Selector filter. */
          selector?: 'parameter';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type PerfectionistSortArrays = {
  /** Used only when the `type` option is set to `'custom'`. Specifies the custom alphabet for sorting. */
  alphabet?: string;
  /** Defines custom groups to match specific members. */
  customGroups?: /** Custom group. */
  (
    | {
        /** Regular expression. */
        elementNamePattern?:
          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Selector filter. */
        selector?: 'literal';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    /** Custom group block. */
    | {
        anyOf: {
          /** Regular expression. */
          elementNamePattern?:
            | (
                | {
                    /** Regular expression flags. */
                    flags?: string;
                    /** Regular expression pattern. */
                    pattern: string;
                  }
                | string
              )[]
            /** Regular expression. */
            | {
                /** Regular expression flags. */
                flags?: string;
                /** Regular expression pattern. */
                pattern: string;
              }
            | string;
          /** Selector filter. */
          selector?: 'literal';
        }[];
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        /** Custom group name. */
        groupName: string;
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
  )[];
  /** Fallback sort order. */
  fallbackSort?: {
    /** Specifies whether to sort items in ascending or descending order. */
    order?: 'asc' | 'desc';
    /** Specifies the sorting method. */
    type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  };
  /** Specifies a list of groups for sorting. */
  groups?: (
    | {
        /** Specifies a comment to enforce above the group. */
        commentAbove?: string;
        /** Fallback sort order. */
        fallbackSort?: {
          /** Specifies whether to sort items in ascending or descending order. */
          order?: 'asc' | 'desc';
          /** Specifies the sorting method. */
          type: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
        };
        group: string | string[];
        newlinesInside?:
          /** Specifies how to handle newlines between groups elements */
          'ignore' | number;
        /** Specifies whether to sort items in ascending or descending order. */
        order?: 'asc' | 'desc';
        /** Specifies the sorting method. */
        type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
      }
    | {
        newlinesBetween:
          /** Specifies how to handle newlines between groups. */
          'ignore' | number;
      }
    | string
    | string[]
  )[];
  /** Controls whether sorting should be case-sensitive or not. */
  ignoreCase?: boolean;
  /** Specifies the sorting locales. */
  locales?: string | string[];
  newlinesBetween?:
    /** Specifies how to handle newlines between groups. */
    'ignore' | number;
  newlinesInside?:
    /** Specifies how to handle newlines between groups elements */
    'ignore' | number | 'newlinesBetween';
  /** Specifies whether to sort items in ascending or descending order. */
  order?: 'asc' | 'desc';
  /** Enables the use of comments to separate the nodes into logical groups. */
  partitionByComment?:
    /** Regular expression. */

    | (
        | {
            /** Regular expression flags. */
            flags?: string;
            /** Regular expression pattern. */
            pattern: string;
          }
        | string
      )[]
    /** Regular expression. */
    | {
        /** Regular expression flags. */
        flags?: string;
        /** Regular expression pattern. */
        pattern: string;
      }
    | string
    | {
        /** Enables specific block comments to separate the nodes. */
        block?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
        /** Enables specific line comments to separate the nodes. */
        line?:
          /** Regular expression. */

          | (
              | {
                  /** Regular expression flags. */
                  flags?: string;
                  /** Regular expression pattern. */
                  pattern: string;
                }
              | string
            )[]
          /** Regular expression. */
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
          | boolean;
      }
    | boolean;
  /** Enables the use of newlines to separate the nodes into logical groups. */
  partitionByNewLine?: boolean;
  /** Specifies whether to trim, remove, or keep special characters before sorting. */
  specialCharacters?: 'keep' | 'remove' | 'trim';
  /** Specifies the sorting method. */
  type?: 'alphabetical' | 'custom' | 'line-length' | 'natural' | 'subgroup-order' | 'unsorted';
  /** Specifies filters to match a particular options configuration for a given element to sort. */
  useConfigurationIf: {
    /** Regular expression. */
    allNamesMatchPattern?:
      | (
          | {
              /** Regular expression flags. */
              flags?: string;
              /** Regular expression pattern. */
              pattern: string;
            }
          | string
        )[]
      /** Regular expression. */
      | {
          /** Regular expression flags. */
          flags?: string;
          /** Regular expression pattern. */
          pattern: string;
        }
      | string;
    /** Specifies an AST selector to match elements for conditional configuration. */
    matchesAstSelector?: string;
  };
}[];
type ReactRefreshOnlyExportComponents = [
  {
    allowCompoundComponents?: boolean;
    allowConstantExport?: boolean;
    allowExportNames?: string[];
    checkJS?: boolean;
    extraHOCs?: string[];
  },
];
type StyleArrayBracketNewline = [
  | 'always'
  | 'consistent'
  | 'never'
  | {
      minItems?: number | null;
      multiline?: boolean;
    },
];
type StyleArrayBracketSpacing = [
  'always' | 'never',
  {
    arraysInArrays?: boolean;
    objectsInArrays?: boolean;
    singleValue?: boolean;
  },
];
type StyleArrayElementNewline = [
  | {
      ArrayExpression?: StyleArrayElementNewlineBasicConfig;
      ArrayPattern?: StyleArrayElementNewlineBasicConfig;
    }
  | StyleArrayElementNewlineBasicConfig,
];
type StyleArrayElementNewlineBasicConfig =
  | 'always'
  | 'consistent'
  | 'never'
  | {
      consistent?: boolean;
      minItems?: number | null;
      multiline?: boolean;
    };
type StyleArrowParens = [
  'always' | 'as-needed',
  {
    requireForBlockBody?: boolean;
  },
];
type StyleArrowSpacing = [
  {
    after?: boolean;
    before?: boolean;
  },
];
type StyleBlockSpacing = ['always' | 'never'];
type StyleBraceStyle = [
  '1tbs' | 'allman' | 'stroustrup',
  {
    allowSingleLine?: boolean;
  },
];
type StyleCommaDangle = [
  | {
      arrays?: StyleCommaDangleValueWithIgnore;
      dynamicImports?: StyleCommaDangleValueWithIgnore;
      enums?: StyleCommaDangleValueWithIgnore;
      exports?: StyleCommaDangleValueWithIgnore;
      functions?: StyleCommaDangleValueWithIgnore;
      generics?: StyleCommaDangleValueWithIgnore;
      importAttributes?: StyleCommaDangleValueWithIgnore;
      imports?: StyleCommaDangleValueWithIgnore;
      objects?: StyleCommaDangleValueWithIgnore;
      tuples?: StyleCommaDangleValueWithIgnore;
    }
  | StyleCommaDangleValue,
];
type StyleCommaDangleValue = 'always-multiline' | 'always' | 'never' | 'only-multiline';
type StyleCommaDangleValueWithIgnore = 'always-multiline' | 'always' | 'ignore' | 'never' | 'only-multiline';
type StyleCommaSpacing = [
  {
    after?: boolean;
    before?: boolean;
  },
];
type StyleCommaStyle = [
  'first' | 'last',
  {
    exceptions?: {
      [key: string]: boolean;
    };
  },
];
type StyleComputedPropertySpacing = [
  'always' | 'never',
  {
    enforceForClassMembers?: boolean;
  },
];
type StyleCurlyNewline = [
  | 'always'
  | 'never'
  | {
      ArrowFunctionExpression?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      BlockStatement?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      ClassBody?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      consistent?: boolean;
      DoWhileStatement?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      ForInStatement?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      ForOfStatement?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      ForStatement?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      FunctionDeclaration?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      FunctionExpression?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      IfStatementAlternative?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      IfStatementConsequent?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      minElements?: number;
      multiline?: boolean;
      Property?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      StaticBlock?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      SwitchCase?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      SwitchStatement?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      TryStatementBlock?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      TryStatementFinalizer?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      TryStatementHandler?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      TSModuleBlock?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      WhileStatement?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
      WithStatement?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minElements?: number;
            multiline?: boolean;
          };
    },
];
type StyleDotLocation = ['object' | 'property'];
type StyleEolLast = ['always' | 'never'];
type StyleFunctionCallArgumentNewline = ['always' | 'consistent' | 'never'];
type StyleFunctionCallSpacing =
  | [
      'always',
      {
        allowNewlines?: boolean;
        optionalChain?: {
          after?: boolean;
          before?: boolean;
        };
      },
    ]
  | ['never'];
type StyleFunctionParenNewline = [
  | 'always'
  | 'consistent'
  | 'multiline-arguments'
  | 'multiline'
  | 'never'
  | {
      minItems?: number;
    },
];
type StyleGeneratorStarSpacing = [
  | 'after'
  | 'before'
  | 'both'
  | 'neither'
  | {
      after?: boolean;
      anonymous?:
        | 'after'
        | 'before'
        | 'both'
        | 'neither'
        | {
            after?: boolean;
            before?: boolean;
          };
      before?: boolean;
      method?:
        | 'after'
        | 'before'
        | 'both'
        | 'neither'
        | {
            after?: boolean;
            before?: boolean;
          };
      named?:
        | 'after'
        | 'before'
        | 'both'
        | 'neither'
        | {
            after?: boolean;
            before?: boolean;
          };
      shorthand?:
        | 'after'
        | 'before'
        | 'both'
        | 'neither'
        | {
            after?: boolean;
            before?: boolean;
          };
    },
];
type StyleImplicitArrowLinebreak = ['below' | 'beside'];
type StyleIndent = [
  'tab' | number,
  {
    ArrayExpression?: 'first' | 'off' | number;
    assignmentOperator?: 'off' | number;
    CallExpression?: {
      arguments?: 'first' | 'off' | number;
    };
    flatTernaryExpressions?: boolean;
    FunctionDeclaration?: {
      body?: number;
      parameters?: 'first' | 'off' | number;
      returnType?: number;
    };
    FunctionExpression?: {
      body?: number;
      parameters?: 'first' | 'off' | number;
      returnType?: number;
    };
    ignoreComments?: boolean;
    ignoredNodes?: string[];
    ImportDeclaration?: 'first' | 'off' | number;
    jsx?: 'half' | number;
    MemberExpression?: 'off' | number;
    ObjectExpression?: 'first' | 'off' | number;
    offsetTernaryExpressions?:
      | {
          AwaitExpression?: boolean;
          CallExpression?: boolean;
          NewExpression?: boolean;
        }
      | boolean;
    outerIIFEBody?: 'off' | number;
    StaticBlock?: {
      body?: number;
    };
    SwitchCase?: number;
    tabLength?: number;
    VariableDeclarator?:
      | 'first'
      | 'off'
      | number
      | {
          const?: 'first' | 'off' | number;
          let?: 'first' | 'off' | number;
          using?: 'first' | 'off' | number;
          var?: 'first' | 'off' | number;
        };
  },
];
type StyleIndentBinaryOps = ['tab' | number];
type StyleJsxClosingBracketLocation = [
  | 'after-props'
  | 'line-aligned'
  | 'props-aligned'
  | 'tag-aligned'
  | {
      location?: 'after-props' | 'line-aligned' | 'props-aligned' | 'tag-aligned';
    }
  | {
      nonEmpty?: 'after-props' | 'line-aligned' | 'props-aligned' | 'tag-aligned' | false;
      selfClosing?: 'after-props' | 'line-aligned' | 'props-aligned' | 'tag-aligned' | false;
    },
];
type StyleJsxClosingTagLocation = ['line-aligned' | 'tag-aligned'];
type StyleJsxCurlyBracePresence = [
  | 'always'
  | 'ignore'
  | 'never'
  | {
      children?: 'always' | 'ignore' | 'never';
      propElementValues?: 'always' | 'ignore' | 'never';
      props?: 'always' | 'ignore' | 'never';
    },
];
type StyleJsxCurlyNewline = [
  | 'consistent'
  | 'never'
  | {
      multiline?: 'consistent' | 'forbid' | 'require';
      singleline?: 'consistent' | 'forbid' | 'require';
    },
];
type StyleJsxCurlySpacing = [
  (
    | 'always'
    | 'never'
    | {
        allowMultiline?: boolean;
        attributes?:
          | {
              allowMultiline?: boolean;
              spacing?: {
                objectLiterals?: 'always' | 'never';
              };
              when?: 'always' | 'never';
            }
          | boolean;
        children?:
          | {
              allowMultiline?: boolean;
              spacing?: {
                objectLiterals?: 'always' | 'never';
              };
              when?: 'always' | 'never';
            }
          | boolean;
        spacing?: {
          objectLiterals?: 'always' | 'never';
        };
        when?: 'always' | 'never';
      }
  ),
  {
    allowMultiline?: boolean;
    spacing?: {
      objectLiterals?: 'always' | 'never';
    };
  },
];
type StyleJsxEqualsSpacing = ['always' | 'never'];
type StyleJsxFirstPropNewLine = ['always' | 'multiline-multiprop' | 'multiline' | 'multiprop' | 'never'];
type StyleJsxFunctionCallNewline = ['always' | 'multiline'];
type StyleJsxIndentProps = [
  | 'first'
  | 'tab'
  | {
      ignoreTernaryOperator?: boolean;
      indentMode?: 'first' | 'tab' | number;
    }
  | number,
];
type StyleJsxMaxPropsPerLine = [
  | {
      maximum?: {
        multi?: number;
        single?: number;
      };
    }
  | {
      maximum?: number;
      when?: 'always' | 'multiline';
    },
];
type StyleJsxNewline = [
  {
    allowMultilines?: boolean;
    prevent?: boolean;
  },
];
type StyleJsxOneExpressionPerLine = [
  {
    allow?: 'literal' | 'non-jsx' | 'none' | 'single-child' | 'single-line';
  },
];
type StyleJsxPascalCase = [
  {
    allowAllCaps?: boolean;
    allowLeadingUnderscore?: boolean;
    allowNamespace?: boolean;
    ignore?: string[];
  },
];
type StyleExpJsxPropsStyle = [
  {
    multiLine?: {
      maxItemsPerLine?: number;
      minItems?: number;
    };
    singleLine?: {
      maxItems?: number;
    };
  },
];
type StyleJsxQuotes = ['prefer-double' | 'prefer-single'];
type StyleJsxSelfClosingComp = [
  {
    component?: boolean;
    html?: boolean;
  },
];
type StyleJsxTagSpacing = [
  {
    afterOpening?: 'allow-multiline' | 'allow' | 'always' | 'never';
    beforeClosing?: 'allow' | 'always' | 'never' | 'proportional-always';
    beforeSelfClosing?: 'allow' | 'always' | 'never' | 'proportional-always';
    closingSlash?: 'allow' | 'always' | 'never';
  },
];
type StyleJsxWrapMultilines = [
  {
    arrow?: 'ignore' | 'parens-new-line' | 'parens' | false | true;
    assignment?: 'ignore' | 'parens-new-line' | 'parens' | false | true;
    condition?: 'ignore' | 'parens-new-line' | 'parens' | false | true;
    declaration?: 'ignore' | 'parens-new-line' | 'parens' | false | true;
    logical?: 'ignore' | 'parens-new-line' | 'parens' | false | true;
    prop?: 'ignore' | 'parens-new-line' | 'parens' | false | true;
    propertyValue?: 'ignore' | 'parens-new-line' | 'parens' | false | true;
    return?: 'ignore' | 'parens-new-line' | 'parens' | false | true;
  },
];
type StyleKeySpacing = [
  | {
      afterColon?: boolean;
      align?:
        | 'colon'
        | 'value'
        | {
            afterColon?: boolean;
            beforeColon?: boolean;
            mode?: 'minimum' | 'strict';
            on?: 'colon' | 'value';
          };
      beforeColon?: boolean;
      ignoredNodes?: ('ClassBody' | 'ExportAllDeclaration' | 'ExportNamedDeclaration' | 'ImportDeclaration' | 'ObjectExpression' | 'ObjectPattern' | 'TSInterfaceBody' | 'TSTypeLiteral')[];
      mode?: 'minimum' | 'strict';
    }
  | {
      align?: {
        afterColon?: boolean;
        beforeColon?: boolean;
        mode?: 'minimum' | 'strict';
        on?: 'colon' | 'value';
      };
      multiLine?: {
        afterColon?: boolean;
        beforeColon?: boolean;
        mode?: 'minimum' | 'strict';
      };
      singleLine?: {
        afterColon?: boolean;
        beforeColon?: boolean;
        mode?: 'minimum' | 'strict';
      };
    }
  | {
      multiLine?: {
        afterColon?: boolean;
        align?:
          | 'colon'
          | 'value'
          | {
              afterColon?: boolean;
              beforeColon?: boolean;
              mode?: 'minimum' | 'strict';
              on?: 'colon' | 'value';
            };
        beforeColon?: boolean;
        mode?: 'minimum' | 'strict';
      };
      singleLine?: {
        afterColon?: boolean;
        beforeColon?: boolean;
        mode?: 'minimum' | 'strict';
      };
    },
];
type StyleKeywordSpacing = [
  {
    after?: boolean;
    before?: boolean;
    overrides?: {
      abstract?: {
        after?: boolean;
        before?: boolean;
      };
      accessor?: {
        after?: boolean;
        before?: boolean;
      };
      arguments?: {
        after?: boolean;
        before?: boolean;
      };
      as?: {
        after?: boolean;
        before?: boolean;
      };
      async?: {
        after?: boolean;
        before?: boolean;
      };
      await?: {
        after?: boolean;
        before?: boolean;
      };
      boolean?: {
        after?: boolean;
        before?: boolean;
      };
      break?: {
        after?: boolean;
        before?: boolean;
      };
      byte?: {
        after?: boolean;
        before?: boolean;
      };
      case?: {
        after?: boolean;
        before?: boolean;
      };
      catch?: {
        after?: boolean;
        before?: boolean;
      };
      char?: {
        after?: boolean;
        before?: boolean;
      };
      class?: {
        after?: boolean;
        before?: boolean;
      };
      const?: {
        after?: boolean;
        before?: boolean;
      };
      continue?: {
        after?: boolean;
        before?: boolean;
      };
      debugger?: {
        after?: boolean;
        before?: boolean;
      };
      default?: {
        after?: boolean;
        before?: boolean;
      };
      delete?: {
        after?: boolean;
        before?: boolean;
      };
      do?: {
        after?: boolean;
        before?: boolean;
      };
      double?: {
        after?: boolean;
        before?: boolean;
      };
      else?: {
        after?: boolean;
        before?: boolean;
      };
      enum?: {
        after?: boolean;
        before?: boolean;
      };
      eval?: {
        after?: boolean;
        before?: boolean;
      };
      export?: {
        after?: boolean;
        before?: boolean;
      };
      extends?: {
        after?: boolean;
        before?: boolean;
      };
      false?: {
        after?: boolean;
        before?: boolean;
      };
      final?: {
        after?: boolean;
        before?: boolean;
      };
      finally?: {
        after?: boolean;
        before?: boolean;
      };
      float?: {
        after?: boolean;
        before?: boolean;
      };
      for?: {
        after?: boolean;
        before?: boolean;
      };
      from?: {
        after?: boolean;
        before?: boolean;
      };
      function?: {
        after?: boolean;
        before?: boolean;
      };
      get?: {
        after?: boolean;
        before?: boolean;
      };
      goto?: {
        after?: boolean;
        before?: boolean;
      };
      if?: {
        after?: boolean;
        before?: boolean;
      };
      implements?: {
        after?: boolean;
        before?: boolean;
      };
      import?: {
        after?: boolean;
        before?: boolean;
      };
      in?: {
        after?: boolean;
        before?: boolean;
      };
      instanceof?: {
        after?: boolean;
        before?: boolean;
      };
      int?: {
        after?: boolean;
        before?: boolean;
      };
      interface?: {
        after?: boolean;
        before?: boolean;
      };
      let?: {
        after?: boolean;
        before?: boolean;
      };
      long?: {
        after?: boolean;
        before?: boolean;
      };
      native?: {
        after?: boolean;
        before?: boolean;
      };
      new?: {
        after?: boolean;
        before?: boolean;
      };
      null?: {
        after?: boolean;
        before?: boolean;
      };
      of?: {
        after?: boolean;
        before?: boolean;
      };
      package?: {
        after?: boolean;
        before?: boolean;
      };
      private?: {
        after?: boolean;
        before?: boolean;
      };
      protected?: {
        after?: boolean;
        before?: boolean;
      };
      public?: {
        after?: boolean;
        before?: boolean;
      };
      return?: {
        after?: boolean;
        before?: boolean;
      };
      satisfies?: {
        after?: boolean;
        before?: boolean;
      };
      set?: {
        after?: boolean;
        before?: boolean;
      };
      short?: {
        after?: boolean;
        before?: boolean;
      };
      static?: {
        after?: boolean;
        before?: boolean;
      };
      super?: {
        after?: boolean;
        before?: boolean;
      };
      switch?: {
        after?: boolean;
        before?: boolean;
      };
      synchronized?: {
        after?: boolean;
        before?: boolean;
      };
      this?: {
        after?: boolean;
        before?: boolean;
      };
      throw?: {
        after?: boolean;
        before?: boolean;
      };
      throws?: {
        after?: boolean;
        before?: boolean;
      };
      transient?: {
        after?: boolean;
        before?: boolean;
      };
      true?: {
        after?: boolean;
        before?: boolean;
      };
      try?: {
        after?: boolean;
        before?: boolean;
      };
      type?: {
        after?: boolean;
        before?: boolean;
      };
      typeof?: {
        after?: boolean;
        before?: boolean;
      };
      using?: {
        after?: boolean;
        before?: boolean;
      };
      var?: {
        after?: boolean;
        before?: boolean;
      };
      void?: {
        after?: boolean;
        before?: boolean;
      };
      volatile?: {
        after?: boolean;
        before?: boolean;
      };
      while?: {
        after?: boolean;
        before?: boolean;
      };
      with?: {
        after?: boolean;
        before?: boolean;
      };
      yield?: {
        after?: boolean;
        before?: boolean;
      };
    };
  },
];
type StyleLineCommentPosition = [
  | 'above'
  | 'beside'
  | {
      applyDefaultIgnorePatterns?: boolean;
      ignorePattern?: string;
      position?: 'above' | 'beside';
    },
];
type StyleLinebreakStyle = ['unix' | 'windows'];
type StyleLinesAroundComment = [
  {
    afterBlockComment?: boolean;
    afterHashbangComment?: boolean;
    afterLineComment?: boolean;
    allowArrayEnd?: boolean;
    allowArrayStart?: boolean;
    allowBlockEnd?: boolean;
    allowBlockStart?: boolean;
    allowClassEnd?: boolean;
    allowClassStart?: boolean;
    allowEnumEnd?: boolean;
    allowEnumStart?: boolean;
    allowInterfaceEnd?: boolean;
    allowInterfaceStart?: boolean;
    allowModuleEnd?: boolean;
    allowModuleStart?: boolean;
    allowObjectEnd?: boolean;
    allowObjectStart?: boolean;
    allowTypeEnd?: boolean;
    allowTypeStart?: boolean;
    applyDefaultIgnorePatterns?: boolean;
    beforeBlockComment?: boolean;
    beforeLineComment?: boolean;
    ignorePattern?: string;
  },
];
type StyleLinesBetweenClassMembers = [
  (
    | 'always'
    | 'never'
    | {
        enforce: {
          blankLine: 'always' | 'never';
          next: '*' | 'field' | 'method';
          prev: '*' | 'field' | 'method';
        }[];
      }
  ),
  {
    exceptAfterOverload?: boolean;
    exceptAfterSingleLine?: boolean;
  },
];
type StyleListStyle = [
  {
    empty?: 'always' | 'ignore' | 'never';
    multiLine?: StyleListStyleMultiLineConfig;
    overrides?: {
      '()'?: StyleListStyleOverrideConfig;
      '[]'?: StyleListStyleOverrideConfig;
      '{}'?: StyleListStyleOverrideConfig;
      '<>'?: StyleListStyleOverrideConfig;
      ArrayExpression?: StyleListStyleOverrideConfig;
      ArrayPattern?: StyleListStyleOverrideConfig;
      ArrowFunctionExpression?: StyleListStyleOverrideConfig;
      CallExpression?: StyleListStyleOverrideConfig;
      ExportNamedDeclaration?: StyleListStyleOverrideConfig;
      FunctionDeclaration?: StyleListStyleOverrideConfig;
      FunctionExpression?: StyleListStyleOverrideConfig;
      IfStatement?: StyleListStyleOverrideConfig;
      ImportAttributes?: StyleListStyleOverrideConfig;
      ImportDeclaration?: StyleListStyleOverrideConfig;
      JSONArrayExpression?: StyleListStyleOverrideConfig;
      JSONObjectExpression?: StyleListStyleOverrideConfig;
      NewExpression?: StyleListStyleOverrideConfig;
      ObjectExpression?: StyleListStyleOverrideConfig;
      ObjectPattern?: StyleListStyleOverrideConfig;
      TSDeclareFunction?: StyleListStyleOverrideConfig;
      TSEnumBody?: StyleListStyleOverrideConfig;
      TSFunctionType?: StyleListStyleOverrideConfig;
      TSInterfaceBody?: StyleListStyleOverrideConfig;
      TSTupleType?: StyleListStyleOverrideConfig;
      TSTypeLiteral?: StyleListStyleOverrideConfig;
      TSTypeParameterDeclaration?: StyleListStyleOverrideConfig;
      TSTypeParameterInstantiation?: StyleListStyleOverrideConfig;
    };
    singleLine?: StyleListStyleSingleLineConfig;
  },
];
type StyleListStyleMultiLineConfig = {
  minItems?: number;
};
type StyleListStyleSingleLineConfig = {
  maxItems?: number;
  spacing?: 'always' | 'never';
};
type StyleListStyleBaseConfig = {
  empty?: 'always' | 'ignore' | 'never';
  multiLine?: StyleListStyleMultiLineConfig;
  singleLine?: StyleListStyleSingleLineConfig;
};
type StyleListStyleOverrideConfig = 'off' | StyleListStyleBaseConfig;
type StyleMaxLen = [
  (
    | {
        code?: number;
        comments?: number;
        ignoreComments?: boolean;
        ignorePattern?: string;
        ignoreRegExpLiterals?: boolean;
        ignoreStrings?: boolean;
        ignoreTemplateLiterals?: boolean;
        ignoreTrailingComments?: boolean;
        ignoreUrls?: boolean;
        tabWidth?: number;
      }
    | number
  ),
  (
    | {
        code?: number;
        comments?: number;
        ignoreComments?: boolean;
        ignorePattern?: string;
        ignoreRegExpLiterals?: boolean;
        ignoreStrings?: boolean;
        ignoreTemplateLiterals?: boolean;
        ignoreTrailingComments?: boolean;
        ignoreUrls?: boolean;
        tabWidth?: number;
      }
    | number
  ),
  {
    code?: number;
    comments?: number;
    ignoreComments?: boolean;
    ignorePattern?: string;
    ignoreRegExpLiterals?: boolean;
    ignoreStrings?: boolean;
    ignoreTemplateLiterals?: boolean;
    ignoreTrailingComments?: boolean;
    ignoreUrls?: boolean;
    tabWidth?: number;
  },
];
type StyleMaxStatementsPerLine = [
  {
    ignoredNodes?: (
      | 'BreakStatement'
      | 'ClassDeclaration'
      | 'ContinueStatement'
      | 'DebuggerStatement'
      | 'DoWhileStatement'
      | 'ExportAllDeclaration'
      | 'ExportDefaultDeclaration'
      | 'ExportNamedDeclaration'
      | 'ExpressionStatement'
      | 'ForInStatement'
      | 'ForOfStatement'
      | 'ForStatement'
      | 'FunctionDeclaration'
      | 'IfStatement'
      | 'ImportDeclaration'
      | 'LabeledStatement'
      | 'ReturnStatement'
      | 'SwitchStatement'
      | 'ThrowStatement'
      | 'TryStatement'
      | 'VariableDeclaration'
      | 'WhileStatement'
      | 'WithStatement'
    )[];
    max?: number;
  },
];
type StyleMemberDelimiterStyle = [
  {
    multiline?: {
      delimiter?: StyleMemberDelimiterStyleMultiLineOption;
      requireLast?: boolean;
    };
    multilineDetection?: 'brackets' | 'last-member';
    overrides?: {
      interface?: StyleMemberDelimiterStyleDelimiterConfig;
      typeLiteral?: StyleMemberDelimiterStyleDelimiterConfig;
    };
    singleline?: {
      delimiter?: StyleMemberDelimiterStyleSingleLineOption;
      requireLast?: boolean;
    };
  },
];
type StyleMemberDelimiterStyleMultiLineOption = 'comma' | 'none' | 'semi';
type StyleMemberDelimiterStyleSingleLineOption = 'comma' | 'semi';
type StyleMemberDelimiterStyleDelimiterConfig = {
  multiline?: {
    delimiter?: StyleMemberDelimiterStyleMultiLineOption;
    requireLast?: boolean;
  };
  singleline?: {
    delimiter?: StyleMemberDelimiterStyleSingleLineOption;
    requireLast?: boolean;
  };
};
type StyleMultilineCommentStyle =
  | ['bare-block' | 'starred-block']
  | [
      'separate-lines',
      {
        checkExclamation?: boolean;
        checkJSDoc?: boolean;
      },
    ];
type StyleMultilineTernary = [
  'always-multiline' | 'always' | 'never',
  {
    ignoreJSX?: boolean;
  },
];
type StyleNewParens = ['always' | 'never'];
type StyleNewlinePerChainedCall = [
  {
    ignoreChainWithDepth?: number;
  },
];
type StyleNoConfusingArrow = [
  {
    allowParens?: boolean;
    onlyOneSimpleParam?: boolean;
  },
];
type StyleNoExtraParens =
  | [
      'all',
      {
        allowNodesInSpreadElement?: {
          AwaitExpression?: boolean;
          ConditionalExpression?: boolean;
          LogicalExpression?: boolean;
        };
        allowParensAfterCommentPattern?: string;
        conditionalAssign?: boolean;
        enforceForArrowConditionals?: boolean;
        enforceForFunctionPrototypeMethods?: boolean;
        enforceForNewInMemberExpressions?: boolean;
        enforceForSequenceExpressions?: boolean;
        ignoredNodes?: string[];
        ignoreJSX?: 'all' | 'multi-line' | 'none' | 'single-line';
        nestedBinaryExpressions?: boolean;
        nestedConditionalExpressions?: boolean;
        returnAssign?: boolean;
        ternaryOperandBinaryExpressions?: boolean;
      },
    ]
  | ['functions'];
type StyleNoMixedOperators = [
  {
    allowSamePrecedence?: boolean;
    groups?: ('-' | '!=' | '!==' | '?:' | '??' | '*' | '**' | '/' | '&' | '&&' | '%' | '^' | '+' | '<' | '<<' | '<=' | '==' | '===' | '>' | '>=' | '>>' | '>>>' | '|' | '||' | '~' | 'in' | 'instanceof')[][];
  },
];
type StyleNoMixedSpacesAndTabs = ['smart-tabs'];
type StyleNoMultiSpaces = [
  {
    exceptions?: {
      [key: string]: boolean;
    };
    ignoreEOLComments?: boolean;
    includeTabs?: boolean;
  },
];
type StyleNoMultipleEmptyLines = [
  {
    max: number;
    maxBOF?: number;
    maxEOF?: number;
  },
];
type StyleNoTabs = [
  {
    allowIndentationTabs?: boolean;
  },
];
type StyleNoTrailingSpaces = [
  {
    ignoreComments?: boolean;
    skipBlankLines?: boolean;
  },
];
type StyleNonblockStatementBodyPosition = [
  'any' | 'below' | 'beside',
  {
    overrides?: {
      do?: 'any' | 'below' | 'beside';
      else?: 'any' | 'below' | 'beside';
      for?: 'any' | 'below' | 'beside';
      if?: 'any' | 'below' | 'beside';
      while?: 'any' | 'below' | 'beside';
    };
  },
];
type StyleObjectCurlyNewline = [
  | 'always'
  | 'never'
  | {
      consistent?: boolean;
      minProperties?: number;
      multiline?: boolean;
    }
  | {
      ExportDeclaration?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minProperties?: number;
            multiline?: boolean;
          };
      ImportDeclaration?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minProperties?: number;
            multiline?: boolean;
          };
      ObjectExpression?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minProperties?: number;
            multiline?: boolean;
          };
      ObjectPattern?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minProperties?: number;
            multiline?: boolean;
          };
      TSEnumBody?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minProperties?: number;
            multiline?: boolean;
          };
      TSInterfaceBody?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minProperties?: number;
            multiline?: boolean;
          };
      TSTypeLiteral?:
        | 'always'
        | 'never'
        | {
            consistent?: boolean;
            minProperties?: number;
            multiline?: boolean;
          };
    },
];
type StyleObjectCurlySpacing = [
  'always' | 'never',
  {
    arraysInObjects?: boolean;
    emptyObjects?: 'always' | 'ignore' | 'never';
    objectsInObjects?: boolean;
    overrides?: {
      ExportAllDeclaration?: 'always' | 'never';
      ExportNamedDeclaration?: 'always' | 'never';
      ImportAttributes?: 'always' | 'never';
      ImportDeclaration?: 'always' | 'never';
      ObjectExpression?: 'always' | 'never';
      ObjectPattern?: 'always' | 'never';
      TSEnumBody?: 'always' | 'never';
      TSInterfaceBody?: 'always' | 'never';
      TSMappedType?: 'always' | 'never';
      TSTypeLiteral?: 'always' | 'never';
    };
  },
];
type StyleObjectPropertyNewline = [
  {
    allowAllPropertiesOnSameLine?: boolean;
  },
];
type StyleOneVarDeclarationPerLine = ['always' | 'initializations'];
type StyleOperatorLinebreak = [
  'after' | 'before' | 'none' | null,
  {
    overrides?: {
      [key: string]: 'after' | 'before' | 'ignore' | 'none';
    };
  },
];
type StylePaddedBlocks = [
  (
    | 'always'
    | 'end'
    | 'never'
    | 'start'
    | {
        blocks?: 'always' | 'end' | 'never' | 'start';
        classes?: 'always' | 'end' | 'never' | 'start';
        switches?: 'always' | 'end' | 'never' | 'start';
      }
  ),
  {
    allowSingleLineBlocks?: boolean;
  },
];
type StylePaddingLineBetweenStatements = {
  blankLine: StylePaddingLineBetweenStatementsPaddingType;
  next: StylePaddingLineBetweenStatementsStatementOption;
  prev: StylePaddingLineBetweenStatementsStatementOption;
}[];
type StylePaddingLineBetweenStatementsPaddingType = 'always' | 'any' | 'never';
type StylePaddingLineBetweenStatementsStatementType =
  | '*'
  | 'block-like'
  | 'block'
  | 'break'
  | 'case'
  | 'cjs-export'
  | 'cjs-import'
  | 'class'
  | 'const'
  | 'continue'
  | 'debugger'
  | 'default'
  | 'directive'
  | 'do'
  | 'empty'
  | 'enum'
  | 'export'
  | 'exports'
  | 'expression'
  | 'for'
  | 'function-overload'
  | 'function'
  | 'if'
  | 'iife'
  | 'import'
  | 'interface'
  | 'let'
  | 'multiline-block-like'
  | 'multiline-const'
  | 'multiline-export'
  | 'multiline-expression'
  | 'multiline-let'
  | 'multiline-return'
  | 'multiline-type'
  | 'multiline-using'
  | 'multiline-var'
  | 'require'
  | 'return'
  | 'singleline-block-like'
  | 'singleline-const'
  | 'singleline-export'
  | 'singleline-expression'
  | 'singleline-let'
  | 'singleline-return'
  | 'singleline-type'
  | 'singleline-using'
  | 'singleline-var'
  | 'switch'
  | 'throw'
  | 'try'
  | 'ts-method'
  | 'type'
  | 'using'
  | 'var'
  | 'while'
  | 'with';
type StylePaddingLineBetweenStatementsSelectorOption = {
  lineMode?: 'any' | 'multiline' | 'singleline';
  selector: string;
};
type StylePaddingLineBetweenStatementsStatementMatcher = StylePaddingLineBetweenStatementsSelectorOption | StylePaddingLineBetweenStatementsStatementType;
type StylePaddingLineBetweenStatementsStatementOption = StylePaddingLineBetweenStatementsStatementMatcher | StylePaddingLineBetweenStatementsStatementMatcher[];
type StyleQuoteProps =
  | [
      'always' | 'as-needed' | 'consistent-as-needed' | 'consistent',
      {
        keywords?: boolean;
        numbers?: boolean;
        unnecessary?: boolean;
      },
    ]
  | ['always' | 'as-needed' | 'consistent-as-needed' | 'consistent'];
type StyleQuotes = [
  'backtick' | 'double' | 'single',
  {
    allowTemplateLiterals?: 'always' | 'avoidEscape' | 'never';
    avoidEscape?: boolean;
    ignoreStringLiterals?: boolean;
  },
];
type StyleRestSpreadSpacing = ['always' | 'never'];
type StyleSemi =
  | [
      'always',
      {
        omitLastInOneLineBlock?: boolean;
        omitLastInOneLineClassBody?: boolean;
      },
    ]
  | [
      'never',
      {
        beforeStatementContinuationChars?: 'always' | 'any' | 'never';
      },
    ];
type StyleSemiSpacing = [
  {
    after?: boolean;
    before?: boolean;
  },
];
type StyleSemiStyle = ['first' | 'last'];
type StyleSpaceBeforeBlocks = [
  | 'always'
  | 'never'
  | {
      classes?: 'always' | 'never' | 'off';
      functions?: 'always' | 'never' | 'off';
      keywords?: 'always' | 'never' | 'off';
      modules?: 'always' | 'never' | 'off';
    },
];
type StyleSpaceBeforeFunctionParen = [
  | 'always'
  | 'never'
  | {
      anonymous?: 'always' | 'ignore' | 'never';
      asyncArrow?: 'always' | 'ignore' | 'never';
      catch?: 'always' | 'ignore' | 'never';
      named?: 'always' | 'ignore' | 'never';
    },
];
type StyleSpaceInParens = [
  'always' | 'never',
  {
    exceptions?: ('()' | '[]' | '{}' | 'empty')[];
  },
];
type StyleSpaceInfixOps = [
  {
    ignoreOperators?: string[];
    ignoreTypes?: boolean;
    int32Hint?: boolean;
  },
];
type StyleSpaceUnaryOps = [
  {
    nonwords?: boolean;
    overrides?: {
      [key: string]: boolean;
    };
    words?: boolean;
  },
];
type StyleSpacedComment = [
  'always' | 'never',
  {
    block?: {
      balanced?: boolean;
      exceptions?: string[];
      markers?: string[];
    };
    exceptions?: string[];
    line?: {
      exceptions?: string[];
      markers?: string[];
    };
    markers?: string[];
  },
];
type StyleSwitchColonSpacing = [
  {
    after?: boolean;
    before?: boolean;
  },
];
type StyleTemplateCurlySpacing = ['always' | 'never'];
type StyleTemplateTagSpacing = ['always' | 'never'];
type StyleTypeAnnotationSpacing = [
  {
    after?: boolean;
    before?: boolean;
    overrides?: {
      colon?: StyleTypeAnnotationSpacingSpacingConfig;
      parameter?: StyleTypeAnnotationSpacingSpacingConfigWithIgnore;
      property?: StyleTypeAnnotationSpacingSpacingConfigWithIgnore;
      questionMark?: StyleTypeAnnotationSpacingSpacingConfigWithIgnore;
      returnType?: StyleTypeAnnotationSpacingSpacingConfigWithIgnore;
      variable?: StyleTypeAnnotationSpacingSpacingConfigWithIgnore;
    };
  },
];
type StyleTypeAnnotationSpacingSpacingConfig = {
  after?: boolean;
  before?: boolean;
};
type StyleTypeAnnotationSpacingSpacingConfigWithIgnore = 'ignore' | StyleTypeAnnotationSpacingSpacingConfig;
type StyleTypeGenericSpacing = [
  {
    after?: boolean;
    before?: boolean;
  },
];
type StyleWrapIife = [
  'any' | 'inside' | 'outside',
  {
    functionPrototypeMethods?: boolean;
  },
];
type StyleYieldStarSpacing = [
  | 'after'
  | 'before'
  | 'both'
  | 'neither'
  | {
      after?: boolean;
      before?: boolean;
    },
];
type TestingLibraryAwaitAsyncEvents = [
  {
    eventModule?: 'fireEvent' | 'userEvent' | ('fireEvent' | 'userEvent')[];
  },
];
type TestingLibraryConsistentDataTestid = [
  {
    customMessage?: string;
    testIdAttribute?: string | string[];
    testIdPattern: string;
  },
];
type TestingLibraryNoAwaitSyncEvents = [
  {
    eventModules?: ('fire-event' | 'user-event')[];
  },
];
type TestingLibraryNoDebuggingUtils = [
  {
    utilsToCheckFor?: {
      debug?: boolean;
      logDOM?: boolean;
      logRoles?: boolean;
      logTestingPlaygroundURL?: boolean;
      prettyDOM?: boolean;
      prettyFormat?: boolean;
    };
  },
];
type TestingLibraryNoDomImport = [string];
type TestingLibraryNoNodeAccess = [
  {
    allowContainerFirstChild?: boolean;
  },
];
type TestingLibraryNoRenderInLifecycle = [
  {
    allowTestingFrameworkSetupHook?: 'beforeAll' | 'beforeEach';
  },
];
type TestingLibraryNoUnnecessaryAct = [
  {
    isStrict?: boolean;
  },
];
type TestingLibraryPreferExplicitAssert = [
  {
    assertion?: 'toBeDefined' | 'toBeInTheDocument' | 'toBeOnTheScreen' | 'toBeTruthy';
    includeFindQueries?: boolean;
  },
];
type TestingLibraryPreferPresenceQueries = [
  {
    absence?: boolean;
    presence?: boolean;
  },
];
type TestingLibraryPreferQueryMatchers = [
  {
    validEntries?: {
      matcher?: string;
      query?: 'get' | 'query';
    }[];
  },
];
type TestingLibraryPreferUserEvent = [
  {
    allowedMethods?: unknown[];
  },
];
type CustomNoDuplicateImports = [
  {
    /** Allow query strings in import paths to be considered for duplicates. */
    considerQueryString?: boolean;
    /** Ignore duplicate imports from declared modules. */
    ignoreDeclareModules?: boolean;
    /** Include exports in the duplicate check. */
    includeExports?: boolean;
    /** Prefer inline imports over separate import statements. */
    preferInline?: boolean;
  },
];
type CustomNoParamDestructuring = [
  {
    /** Automatically increment the default prop name when two or more destructured parameters are found. */
    autoIncrementDefaultPropName?: boolean;
    /** Default name to use when destructuring is found in function parameters, default is "props". */
    defaultPropName?: string;
    /** Ignore destructuring in arrow function parameters. */
    ignoreArrowFunctions?: boolean;
    /** Ignore destructuring in callback function parameters, like in `map`, `filter`, etc. */
    ignoreCallbackExpressions?: boolean;
    /** Ignore destructuring in non-block statement function bodies, like in single-line arrow functions. */
    ignoreNonBlockStatement?: boolean;
    /** Allow inline object types in function parameter annotations. */
    ignoreTypes?: boolean;
  },
];
