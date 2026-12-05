import { test } from '@base/customfixture';

test.describe('Customer account', () => {
  test(
    'ACC-001 View customer profile',
    { annotation: { type: 'pending-validation', description: 'profile page is not captured in the screenshots' } },
    async ({ OpenApp }) => {
      const login = OpenApp.loginPage();
      await login.signInAsCustomer();
      const account = OpenApp.accountPage();
      await account.openProfile();
      await account.expectProfileFieldsVisible();
    },
  );

  test(
    'ACC-002 Update customer profile',
    { annotation: { type: 'pending-validation', description: 'profile page is not captured in the screenshots' } },
    async ({ OpenApp }) => {
      const login = OpenApp.loginPage();
      await login.signInAsCustomer();
      const account = OpenApp.accountPage();
      await account.openProfile();
      await account.captureOriginalPhone();
      try {
        await account.changePhoneToTestValue();
      } finally {
        await account.restoreOriginalPhone();
      }
    },
  );

  test(
    'ACC-003 Update profile with invalid data',
    { annotation: { type: 'pending-validation', description: 'profile page is not captured in the screenshots' } },
    async ({ OpenApp }) => {
      const login = OpenApp.loginPage();
      await login.signInAsCustomer();
      const account = OpenApp.accountPage();
      await account.openProfile();
      await account.enterInvalidPhone();
      await account.expectValidationError();
    },
  );

  test(
    'ACC-004 Update profile with missing required data',
    { annotation: { type: 'pending-validation', description: 'profile page is not captured in the screenshots' } },
    async ({ OpenApp }) => {
      const login = OpenApp.loginPage();
      await login.signInAsCustomer();
      const account = OpenApp.accountPage();
      await account.openProfile();
      await account.clearPhone();
      await account.saveProfile();
      await account.expectValidationError();
    },
  );

  test(
    'ACC-005 Verify profile changes after refresh',
    { annotation: { type: 'pending-validation', description: 'profile page is not captured in the screenshots' } },
    async ({ OpenApp }) => {
      const login = OpenApp.loginPage();
      await login.signInAsCustomer();
      const account = OpenApp.accountPage();
      await account.openProfile();
      await account.captureOriginalPhone();
      try {
        await account.changePhoneToTestValue();
        await account.reloadPage();
        await account.expectPhoneIsTestValue();
      } finally {
        await account.restoreOriginalPhone();
      }
    },
  );
});