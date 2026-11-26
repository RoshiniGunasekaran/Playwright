// =====================================================================
// tests/navigation/navigation.spec.ts
// WHAT IS TESTED : the side menu, page-to-page navigation, the footer,
//                  and protection of pages when the user is logged out.
// =====================================================================
import { test, expect } from '../../src/fixtures/base-test';
import { backpack } from '../../src/test-data/products';
import { pageTitles } from '../../src/test-data/messages';

test.describe('Side menu', () => {
  test('menu opens and shows its four links', async ({ loggedInInventoryPage: _inventory, menu }) => {
    await menu.open();

    await expect(menu.locators.allItemsLink).toBeVisible();
    await expect(menu.locators.aboutLink).toBeVisible();
    await expect(menu.locators.logoutLink).toBeVisible();
    await expect(menu.locators.resetAppStateLink).toBeVisible();
  });

  test('menu can be closed with the X button', async ({ loggedInInventoryPage: _inventory, menu }) => {
    await menu.open();
    await expect(menu.locators.menuPanel).toHaveAttribute('aria-hidden', 'false');

    await menu.close();

    await expect(menu.locators.menuPanel).toHaveAttribute('aria-hidden', 'true');
  });

  test('All Items takes the user back to Products from the cart', async ({
    loggedInInventoryPage: inventory,
    menu,
    page,
  }) => {
    await inventory.goToCart();
    await menu.goToAllItems();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventory.locators.pageTitle).toHaveText(pageTitles.products);
  });

  test('About link points to the Sauce Labs website', async ({ loggedInInventoryPage: _inventory, menu }) => {
    await menu.open();
    // We check the link address instead of leaving the site.
    await expect(menu.locators.aboutLink).toHaveAttribute('href', /saucelabs\.com/);
  });

  test('Reset App State empties the cart', async ({ loggedInInventoryPage: inventory, menu }) => {
    await inventory.addToCart(backpack.name);
    await expect(inventory.locators.cartBadge).toHaveText('1');

    await menu.resetAppState();

    await expect(inventory.locators.cartBadge).toHaveCount(0);
  });
});

test.describe('Page navigation', () => {
  test('cart icon opens the cart page', async ({ loggedInInventoryPage: inventory, cartPage, page }) => {
    await inventory.goToCart();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.locators.pageTitle).toHaveText(pageTitles.cart);
  });

  test('user stays logged in after a page refresh', async ({ loggedInInventoryPage: inventory, page }) => {
    await page.reload();

    await expect(inventory.locators.pageTitle).toHaveText(pageTitles.products);
  });

  test('browser Back button returns from the cart to Products', async ({
    loggedInInventoryPage: inventory,
    page,
  }) => {
    await inventory.goToCart();
    await page.goBack();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventory.locators.pageTitle).toHaveText(pageTitles.products);
  });
});

test.describe('Footer', () => {
  test('footer shows the copyright text', async ({ loggedInInventoryPage: inventory }) => {
    await expect(inventory.locators.footerText).toContainText('Sauce Labs. All Rights Reserved');
  });

  test('footer shows three social links', async ({ loggedInInventoryPage: inventory }) => {
    await expect(inventory.locators.socialLinks).toHaveCount(3);
  });
});

// Pages that must NOT open without logging in.
const protectedPages = [
  '/inventory.html',
  '/cart.html',
  '/checkout-step-one.html',
  '/checkout-step-two.html',
  '/checkout-complete.html',
];

test.describe('Access without login', () => {
  for (const path of protectedPages) {
    test(`${path} is blocked when the user is not logged in`, async ({ page, loginPage }) => {
      await page.goto(path);

      await expect(loginPage.locators.errorMessage).toContainText('when you are logged in');
      await expect(loginPage.locators.loginButton).toBeVisible();
    });
  }
});
