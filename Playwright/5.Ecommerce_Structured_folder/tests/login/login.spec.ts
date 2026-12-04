// =====================================================================
// tests/login/login.spec.ts
// WHAT IS TESTED : the Login page - good logins, bad logins, locked user.
// =====================================================================
import { test, expect } from '../../src/fixtures/base-test';
import { standardUser, lockedOutUser } from '../../src/test-data/users';
import { invalidLoginCases } from '../../src/test-data/login-data';
import { loginErrors, pageTitles } from '../../src/test-data/messages';

// test.describe groups related tests under one heading in the report.
test.describe('Login page', () => {
  // beforeEach runs before EVERY test in this group: open the login page.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('login form shows username, password and login button', async ({ loginPage }) => {
    await expect(loginPage.locators.usernameInput).toBeVisible();
    await expect(loginPage.locators.passwordInput).toBeVisible();
    await expect(loginPage.locators.loginButton).toBeVisible();
  });

  test('password is hidden while typing', async ({ loginPage }) => {
    // type="password" is what makes the browser show dots instead of text.
    await expect(loginPage.locators.passwordInput).toHaveAttribute('type', 'password');
  });

  // { tag: '@smoke' } marks the most important tests. CI runs only these first.
  test('standard user can log in', { tag: '@smoke' }, async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(standardUser.username, standardUser.password);

    // Check the OUTCOME: right page, and the Products title is visible.
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.locators.pageTitle).toHaveText(pageTitles.products);
  });

  test('user can log in by pressing Enter', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.enterUsername(standardUser.username);
    await loginPage.enterPassword(standardUser.password);
    await page.keyboard.press('Enter');

    await expect(inventoryPage.locators.pageTitle).toHaveText(pageTitles.products);
  });

  test('locked out user cannot log in', { tag: '@smoke' }, async ({ loginPage, page }) => {
    await loginPage.login(lockedOutUser.username, lockedOutUser.password);

    await expect(loginPage.locators.errorMessage).toHaveText(loginErrors.lockedOut);
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  // DATA-DRIVEN TESTS: this loop creates one test for every row in
  // src/test-data/login-data.ts.
  for (const testCase of invalidLoginCases) {
    test(`shows an error for: ${testCase.name}`, async ({ loginPage }) => {
      await loginPage.login(testCase.username, testCase.password);

      await expect(loginPage.locators.errorMessage).toHaveText(testCase.expectedError);
      // The user must still be on the login page.
      await expect(loginPage.locators.loginButton).toBeVisible();
    });
  }

  test('error message can be closed with the X button', async ({ loginPage }) => {
    await loginPage.login('', '');
    await expect(loginPage.locators.errorMessage).toBeVisible();

    await loginPage.locators.errorCloseButton.click();

    await expect(loginPage.locators.errorMessage).toHaveCount(0);
  });
});
