// =====================================================================
// tests/e2e/purchase-flow.spec.ts      <-- THE MAIN SCRIPT
//
// WHAT IS TESTED : ONE complete shopping journey from start to finish,
//                  exactly as a real customer would do it:
//
//   login -> sort -> add items -> check cart -> checkout -> pay -> logout
//
// HOW TO READ THIS FILE (for learners):
//   - Each test.step(...) is one clear stage of the journey. The report
//     shows the steps, so a failure tells you EXACTLY which stage broke.
//   - The detailed, one-feature-at-a-time tests live in the other folders
//     (login, inventory, cart, checkout, ...). This file proves they all
//     work TOGETHER.
// =====================================================================
import { test, expect } from '../../src/fixtures/base-test';
import { standardUser } from '../../src/test-data/users';
import { products, onesie, bikeLight } from '../../src/test-data/products';
import { pageTitles, orderComplete } from '../../src/test-data/messages';
import { calculateTax, formatMoney, sumPrices } from '../../src/utils/price-helper';
import { generateCustomer } from '../../src/utils/data-generator';

test('5.Ecommerce_Structured_one - customer buys two items end to end', { tag: '@smoke' }, async ({
  loginPage,
  inventoryPage,
  cartPage,
  checkoutInfoPage,
  checkoutOverviewPage,
  checkoutCompletePage,
  menu,
  page,
}) => {
  // Unique customer, so this test never depends on old data.
  const customer = generateCustomer();

  await test.step('1. Log in as the standard user', async () => {
    await loginPage.open();
    await loginPage.login(standardUser.username, standardUser.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.locators.pageTitle).toHaveText(pageTitles.products);
  });

  await test.step('2. Check that all six products are shown', async () => {
    await expect(inventoryPage.locators.inventoryItems).toHaveCount(products.length);
  });

  await test.step('3. Sort the products by price (low to high)', async () => {
    await inventoryPage.sortBy('lohi');
    // The two cheapest products are now first.
    await expect(inventoryPage.locators.itemNames.first()).toHaveText(onesie.name);
  });

  await test.step('4. Add the two cheapest products to the cart', async () => {
    await inventoryPage.addToCart(onesie.name);
    await inventoryPage.addToCart(bikeLight.name);
    await expect(inventoryPage.locators.cartBadge).toHaveText('2');
  });

  await test.step('5. Open the cart and check its contents', async () => {
    await inventoryPage.goToCart();
    await expect(cartPage.locators.pageTitle).toHaveText(pageTitles.cart);
    await expect(cartPage.locators.cartItems).toHaveCount(2);
    await expect(cartPage.locators.itemNames).toHaveText([onesie.name, bikeLight.name]);
  });

  await test.step('6. Start checkout and enter customer details', async () => {
    await cartPage.proceedToCheckout();
    await expect(checkoutInfoPage.locators.pageTitle).toHaveText(pageTitles.checkoutInfo);
    await checkoutInfoPage.fillInformation(customer);
    await checkoutInfoPage.continue();
  });

  await test.step('7. Check the order overview and the totals', async () => {
    await expect(checkoutOverviewPage.locators.pageTitle).toHaveText(pageTitles.checkoutOverview);

    const expectedSubtotal = sumPrices([onesie.price, bikeLight.price]);
    const expectedTax = calculateTax(expectedSubtotal);
    const expectedTotal = sumPrices([expectedSubtotal, expectedTax]);

    await expect(checkoutOverviewPage.locators.subtotalLabel).toHaveText(`Item total: ${formatMoney(expectedSubtotal)}`);
    await expect(checkoutOverviewPage.locators.taxLabel).toHaveText(`Tax: ${formatMoney(expectedTax)}`);
    await expect(checkoutOverviewPage.locators.totalLabel).toHaveText(`Total: ${formatMoney(expectedTotal)}`);
  });

  await test.step('8. Finish the order and check the confirmation', async () => {
    await checkoutOverviewPage.finish();
    await expect(checkoutCompletePage.locators.pageTitle).toHaveText(pageTitles.checkoutComplete);
    await expect(checkoutCompletePage.locators.completeHeader).toHaveText(orderComplete.header);
    await expect(checkoutCompletePage.locators.cartBadge).toHaveCount(0);
  });

  await test.step('9. Go back home and log out', async () => {
    await checkoutCompletePage.backHome();
    await expect(inventoryPage.locators.pageTitle).toHaveText(pageTitles.products);
    await menu.logout();
    await expect(loginPage.locators.loginButton).toBeVisible();
  });
});
