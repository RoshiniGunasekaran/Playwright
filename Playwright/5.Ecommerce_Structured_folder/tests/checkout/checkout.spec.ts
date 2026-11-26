// =====================================================================
// tests/checkout/checkout.spec.ts
// WHAT IS TESTED : the 3-step checkout -
//   Step 1 "Your Information"  ->  Step 2 "Overview"  ->  "Complete".
// =====================================================================
import { test, expect } from '../../src/fixtures/base-test';
import { backpack, bikeLight } from '../../src/test-data/products';
import { validCustomer, specialCharCustomer, missingFieldCases } from '../../src/test-data/checkout-data';
import { pageTitles, orderComplete, checkoutOverviewInfo } from '../../src/test-data/messages';
import { calculateTax, formatMoney, sumPrices } from '../../src/utils/price-helper';
import { generateCustomer } from '../../src/utils/data-generator';

// ---------------------------------------------------------------------
// STEP 1 - Your Information form
// ---------------------------------------------------------------------
test.describe('Checkout step 1 - your information', () => {
  // Before every test: add the Backpack, open the cart, click Checkout.
  test.beforeEach(async ({ loggedInInventoryPage: inventory, cartPage }) => {
    await inventory.addToCart(backpack.name);
    await inventory.goToCart();
    await cartPage.proceedToCheckout();
  });

  test('checkout form opens with empty fields', async ({ checkoutInfoPage: info, page }) => {
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(info.locators.pageTitle).toHaveText(pageTitles.checkoutInfo);
    await expect(info.locators.firstNameInput).toHaveValue('');
    await expect(info.locators.lastNameInput).toHaveValue('');
    await expect(info.locators.postalCodeInput).toHaveValue('');
  });

  for (const testCase of missingFieldCases) {
    test(`shows an error when ${testCase.name}`, async ({ checkoutInfoPage: info, page }) => {
      await info.fillInformation(testCase.customer);
      await info.continue();

      await expect(info.locators.errorMessage).toHaveText(testCase.expectedError);
      // Still on step 1 - the user was not allowed to continue.
      await expect(page).toHaveURL(/checkout-step-one\.html/);
    });
  }

  test('valid details move to the overview page', async ({ checkoutInfoPage: info, checkoutOverviewPage: overview }) => {
    await info.fillInformation(validCustomer);
    await info.continue();

    await expect(overview.locators.pageTitle).toHaveText(pageTitles.checkoutOverview);
  });

  test('special characters are accepted', async ({ checkoutInfoPage: info, checkoutOverviewPage: overview }) => {
    await info.fillInformation(specialCharCustomer);
    await info.continue();

    await expect(overview.locators.pageTitle).toHaveText(pageTitles.checkoutOverview);
  });

  test('a freshly generated unique customer is accepted', async ({
    checkoutInfoPage: info,
    checkoutOverviewPage: overview,
  }) => {
    await info.fillInformation(generateCustomer());
    await info.continue();

    await expect(overview.locators.pageTitle).toHaveText(pageTitles.checkoutOverview);
  });

  test('Cancel returns to the cart', async ({ checkoutInfoPage: info, cartPage, page }) => {
    await info.cancel();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.locators.pageTitle).toHaveText(pageTitles.cart);
  });
});

// ---------------------------------------------------------------------
// STEP 2 - Overview page
// ---------------------------------------------------------------------
test.describe('Checkout step 2 - overview', () => {
  // Before every test: add TWO items and fill in the form so we land on the overview.
  test.beforeEach(async ({ loggedInInventoryPage: inventory, cartPage, checkoutInfoPage: info }) => {
    await inventory.addToCart(backpack.name);
    await inventory.addToCart(bikeLight.name);
    await inventory.goToCart();
    await cartPage.proceedToCheckout();
    await info.fillInformation(validCustomer);
    await info.continue();
  });

  test('overview lists the chosen items with their prices', async ({ checkoutOverviewPage: overview, page }) => {
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(overview.locators.itemNames).toHaveText([backpack.name, bikeLight.name]);
    await expect(overview.locators.itemPrices).toHaveText([`$${backpack.price}`, `$${bikeLight.price}`]);
  });

  test('overview shows payment and shipping information', async ({ checkoutOverviewPage: overview }) => {
    await expect(overview.locators.paymentInfo).toHaveText(checkoutOverviewInfo.payment);
    await expect(overview.locators.shippingInfo).toHaveText(checkoutOverviewInfo.shipping);
  });

  test('item total, tax and total are calculated correctly', async ({ checkoutOverviewPage: overview }) => {
    // Work out what the numbers SHOULD be...
    const expectedSubtotal = sumPrices([backpack.price, bikeLight.price]);
    const expectedTax = calculateTax(expectedSubtotal);
    const expectedTotal = sumPrices([expectedSubtotal, expectedTax]);

    // ...then compare with what the page shows.
    await expect(overview.locators.subtotalLabel).toHaveText(`Item total: ${formatMoney(expectedSubtotal)}`);
    await expect(overview.locators.taxLabel).toHaveText(`Tax: ${formatMoney(expectedTax)}`);
    await expect(overview.locators.totalLabel).toHaveText(`Total: ${formatMoney(expectedTotal)}`);

    // Extra check: total on the page = item total + tax shown on the page.
    const subtotal = await overview.getSubtotal();
    const tax = await overview.getTax();
    const total = await overview.getTotal();
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  test('Cancel returns to the Products page', async ({ checkoutOverviewPage: overview, page }) => {
    await overview.cancel();

    await expect(page).toHaveURL(/inventory\.html/);
  });
});

// ---------------------------------------------------------------------
// COMPLETE - finishing the order
// ---------------------------------------------------------------------
test.describe('Checkout complete', () => {
  test.beforeEach(async ({ loggedInInventoryPage: inventory, cartPage, checkoutInfoPage: info, checkoutOverviewPage: overview }) => {
    await inventory.addToCart(backpack.name);
    await inventory.goToCart();
    await cartPage.proceedToCheckout();
    await info.fillInformation(validCustomer);
    await info.continue();
    await overview.finish();
  });

  test('confirmation message is shown', { tag: '@smoke' }, async ({ checkoutCompletePage: complete, page }) => {
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(complete.locators.pageTitle).toHaveText(pageTitles.checkoutComplete);
    await expect(complete.locators.completeHeader).toHaveText(orderComplete.header);
    await expect(complete.locators.completeText).toHaveText(orderComplete.textStart);
  });

  test('cart is empty after the order is placed', async ({ checkoutCompletePage: complete }) => {
    await expect(complete.locators.cartBadge).toHaveCount(0);
  });

  test('Back Home returns to the Products page with an empty cart', async ({
    checkoutCompletePage: complete,
    inventoryPage: inventory,
    page,
  }) => {
    await complete.backHome();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventory.locators.cartBadge).toHaveCount(0);
    await expect(
      inventory.locators.productCard(backpack.name).getByRole('button', { name: 'Add to cart' })
    ).toBeVisible();
  });
});
