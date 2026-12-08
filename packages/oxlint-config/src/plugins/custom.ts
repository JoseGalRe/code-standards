import {
  noDuplicateImports,
  noInlineTypeImports,
  noParamDestructuring,
} from '@josegalre/code-standards-rules';

/**
 * Public shape of a custom rule. It stays structural so the published types do not require `eslint`, which Oxlint
 * consumers may not install; the implementations are ESLint-compatible rule modules loaded by Oxlint's JS plugin API.
 */
type CustomPluginRule = {
  readonly create: (context: never) => unknown;
  readonly meta?: unknown;
};

type CustomPlugin = {
  readonly meta: {
    readonly name: string;
  };
  readonly rules: {
    readonly 'no-duplicate-imports': CustomPluginRule;
    readonly 'no-inline-type-imports': CustomPluginRule;
    readonly 'no-param-destructuring': CustomPluginRule;
  };
};

/**
 * Standard ESLint/Oxlint JS plugin exposing the repository custom rules.
 */
const plugin: CustomPlugin = {
  meta: {
    name: 'custom',
  },
  rules: {
    'no-duplicate-imports': noDuplicateImports,
    'no-inline-type-imports': noInlineTypeImports,
    'no-param-destructuring': noParamDestructuring,
  },
};

export default plugin;
