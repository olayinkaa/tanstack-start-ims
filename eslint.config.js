//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config';

export default [
  ...tanstackConfig,
  {
    // 
    rules: {
      // Add custom rules or override tanstack rules here
      'no-useless-escape': 'error',
      '@typescript-eslint/consistent-type-imports': 'off',
      '@typescript-eslint/no-unnecessary-condition': 'off',
      'import/consistent-type-specifier-style': 'off',
      'sort-imports': 'off',
      'import/order': 'off',
    },
  },
];
