// =====================================================================
// tests/logout/logout.spec.ts
// WHAT IS TESTED : logging out and what happens afterwards.
// =====================================================================
import { test, expect } from '../../src/fixtures/base-test';
import { standardUser } from '../../src/test-data/users';
import { pageTitles } from '../../src/test-data/messages';

test.describe('Logout', () => {
  test('user can log out from the menu', { tag: '@smoke' }, async ({
    loggedInInventoryPage: inventory,
    menu,
    loginPage,
    page,
  }) => {
    await menu.logout();

    // Back on the login page: URL is the home page and the form is shown.
    await expect(page).not.toHaveURL(/inventory\.html/);
    await expect(loginPage.locators.loginButton).toBeVisible();
    await expect(inventory.locators.pageTitle).toHaveCount(0);
  });

  test('login fields are empty after logout', async ({ loggedInInventoryPage: _inventory, menu, loginPage }) => {
    await menu.logout();

    await expect(loginPage.locators.usernameInput).toHaveValue('');
    await expect(loginPage.locators.passwordInput).toHaveValue('');
  });

  test('Products page cannot be opened after logout', async ({
    loggedInInventoryPage: inventory,
    menu,
    loginPage,
  }) => {
    await menu.logout();
    await inventory.open(); // try to go straight to /inventory.html

    await expect(loginPage.locators.errorMessage).toContainText('when you are logged in');
    await expect(loginPage.locators.loginButton).toBeVisible();
  });

  test('user can log in again after logging out', async ({
    loggedInInventoryPage: inventory,
    menu,
    loginPage,
  }) => {
    await menu.logout();
    await loginPage.login(standardUser.username, standardUser.password);

    await expect(inventory.locators.pageTitle).toHaveText(pageTitles.products);
  });

  test('user can log out from the cart page too', async ({
    loggedInInventoryPage: inventory,
    menu,
    loginPage,
  }) => {
    await inventory.goToCart();
    await menu.logout();

    await expect(loginPage.locators.loginButton).toBeVisible();
  });
});
