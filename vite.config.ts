import { defineConfig } from 'vite-plus';

import { oxfmtConfig } from '@thaz/oxfmt-config';
import { nativeConfig } from '@thaz/oxlint-config';

// https://viteplus.dev/config/
export default defineConfig({
  // Git hooks for staged files - https://viteplus.dev/guide/commit-hooks
  staged: {
    '*': 'vp fmt --no-error-on-unmatched-pattern',
  },

  // Oxfmt - https://oxc.rs/docs/guide/usage/formatter/config.html
  fmt: oxfmtConfig,

  // Oxlint - https://oxc.rs/docs/guide/usage/linter/config
  lint: {
    ...nativeConfig,
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: 'eslint-tanstack-query',
        specifier: '@tanstack/eslint-plugin-query',
      },
      {
        name: 'eslint-tanstack-router',
        specifier: '@tanstack/eslint-plugin-router',
      },
      {
        name: 'vite-plus',
        specifier: 'vite-plus/oxlint-plugin',
      },
    ],
    rules: {
      ...nativeConfig.rules,

      'eslint-tanstack-query/exhaustive-deps': 'warn',
      'eslint-tanstack-query/stable-query-client': 'warn',
      'eslint-tanstack-query/no-rest-destructuring': 'warn',
      'eslint-tanstack-query/no-unstable-deps': 'warn',
      'eslint-tanstack-query/infinite-query-property-order': 'warn',
      'eslint-tanstack-query/no-void-query-fn': 'warn',
      'eslint-tanstack-query/mutation-property-order': 'warn',

      'eslint-tanstack-router/create-route-property-order': 'warn',

      'vite-plus/prefer-vite-plus-imports': 'warn',
    },
  },
});
