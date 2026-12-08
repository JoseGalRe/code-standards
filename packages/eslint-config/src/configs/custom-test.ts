import {
  noDuplicateImports,
  noInlineTypeImports,
  noParamDestructuring,
} from '@josegalre/code-standards-rules';
import { describe, expect, it } from 'vite-plus/test';

import { custom } from './custom.ts';

describe('custom config', () => {
  it('registers the custom layer without an aggregate configuration', () => {
    expect(custom()).toMatchObject({
      name: 'custom',
      plugins: {
        custom: {
          rules: {
            'no-duplicate-imports': noDuplicateImports,
            'no-inline-type-imports': noInlineTypeImports,
            'no-param-destructuring': noParamDestructuring,
          },
        },
      },
    });
  });
});
