// =====================================================================
// tests/problem-users/special-users.spec.ts
// WHAT IS TESTED : SauceDemo's special accounts that simulate buggy
//                  behaviour: problem_user, performance_glitch_user,
//                  error_user and visual_user.
//
// INDUSTRY NORM FOR KNOWN BUGS:
//   When a bug is known and not fixed yet, we do NOT delete the test and we
//   do NOT leave a red failure. We write the test for the CORRECT behaviour
//   and mark it  test.fail(true, 'reason').
//     - bug still there  -> test is reported as "expected failure" (green)
//     - bug gets fixed   -> Playwright reports it, telling the team to
//                           remove the test.fail line.
// =====================================================================
import { test, expect } from '../../src/fixtures/base-test';
import {
  problemUser,
  performanceGlitchUser,
  errorUser,
  visualUser,
  standardUser,
} from '../../src/test-data/users';
import { products } from '../../src/test-data/products';
import { pageTitles } from '../../src/test-data/messages';

test.describe('Special users can log in and see the product list', () => {
  const specialUsers = [
    { name: 'problem_user', user: problemUser },
    { name: 'error_user', user: errorUser },
    { name: 'visual_user', user: visualUser },
  ];

  for (const { name, user } of specialUsers) {
    test(`${name} reaches the Products page`, async ({ loginPage, inventoryPage }) => {
      await loginPage.open();
      await loginPage.login(user.username, user.password);

      await expect(inventoryPage.locators.pageTitle).toHaveText(pageTitles.products);
      await expect(inventoryPage.locators.inventoryItems).toHaveCount(products.length);
    });
  }
});

test.describe('performance_glitch_user', () => {
  test('can log in even though the login is slow', async ({ loginPage, inventoryPage }) => {
    // test.slow() gives this test 3x the normal time because the
    // website delays this user on purpose.
    test.slow();

    await loginPage.open();
    await loginPage.login(performanceGlitchUser.username, performanceGlitchUser.password);

    await expect(inventoryPage.locators.pageTitle).toHaveText(pageTitles.products, { timeout: 25_000 });
  });
});

test.describe('problem_user - known defects', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(problemUser.username, problemUser.password);
    await expect(inventoryPage.locators.pageTitle).toHaveText(pageTitles.products);
  });

  test('KNOWN BUG: every product should show its own image', async ({ inventoryPage: inventory }) => {
    test.fail(true, 'Known SauceDemo defect: problem_user sees the same image on every product');

    const imageSources = await inventory.locators.itemImages.evaluateAll((images) =>
      images.map((image) => (image as HTMLImageElement).src)
    );
    expect(new Set(imageSources).size).toBe(imageSources.length);
  });

  test('KNOWN BUG: sorting by price (low to high) should work', async ({ inventoryPage: inventory }) => {
    test.fail(true, 'Known SauceDemo defect: sorting does not work for problem_user');

    await inventory.sortBy('lohi');

    const sortedPrices = products.map((p) => p.price).sort((a, b) => a - b);
    await expect(inventory.locators.itemPrices).toHaveText(sortedPrices.map((price) => `$${price}`));
  });

  test('KNOWN BUG: last name field should keep what the user types', async ({
    inventoryPage: inventory,
    cartPage,
    checkoutInfoPage: info,
  }) => {
    test.fail(true, 'Known SauceDemo defect: problem_user cannot fill the Last Name field');

    await inventory.goToCart();
    await cartPage.proceedToCheckout();
    await info.locators.lastNameInput.fill('Kumar');

    await expect(info.locators.lastNameInput).toHaveValue('Kumar');
  });
});

// The same "unique images" check passes for the normal user -
// this proves the check itself is correct (it fails only for problem_user).
test.describe('standard_user - control check', () => {
  test('standard user sees a different image on every product', async ({ loginPage, inventoryPage: inventory }) => {
    await loginPage.open();
    await loginPage.login(standardUser.username, standardUser.password);
    await expect(inventory.locators.inventoryItems).toHaveCount(products.length);

    const imageSources = await inventory.locators.itemImages.evaluateAll((images) =>
      images.map((image) => (image as HTMLImageElement).src)
    );
    expect(new Set(imageSources).size).toBe(imageSources.length);
  });
});
