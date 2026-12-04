import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default tseslint.config(
  { ignores: ['node_modules/**', 'reports/**', 'sample-app/**', 'scripts/**', '*.config.*'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // Playwright rules only for test code. They catch the classic problems:
    // waitForTimeout (fixed sleeps), a forgotten "await" on expect, test.only left in the code.
    ...playwright.configs['flat/recommended'],
    files: ['tests/**/*.ts'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-focused-test': 'error',
      'playwright/missing-playwright-await': 'error',
      // OFF on purpose: our checks live in assertion classes (verify.login.expect...), and this rule
      // cannot follow an assertion through a wrapper class. Instead the assertion classes are the
      // single place where expect() is used, and code review enforces "every test calls verify.*".
      'playwright/expect-expect': 'off',
    },
  },
);
