import { test, expect, messages, Pages } from '@base/customfixture';

/** Shared setup: one item in the cart, with checkout step one open. */
async function reachCheckoutStepOne(pages: Pages, itemName: string): Promise<void> {
  await pages.inventoryPage.waitUntilLoaded();
  await pages.inventoryPage.addProductToCart(itemName);
  await pages.inventoryPage.openCart();
  await pages.cartPage.waitUntilLoaded();
  await pages.cartPage.proceedToCheckout();
  await pages.checkoutPage.waitUntilStepOne();
}

/** Shared setup: checkout step one completed with the given customer, overview open. */
async function reachOverview(
  pages: Pages,
  itemName: string,
  customer: { firstName: string; lastName: string; postalCode: string },
): Promise<void> {
  await reachCheckoutStepOne(pages, itemName);
  await pages.checkoutPage.fillCustomerDetails(customer);
  await pages.checkoutPage.continueToOverview();
  await pages.checkoutPage.waitUntilStepTwo();
}

test.describe('SauceDemo - Checkout', () => {
  test('TC_CHK_001: valid details reach the overview', async ({ launchApp, loginAs, testData }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await reachCheckoutStepOne(pages, testData.inventory.items.backpack.name);

    await pages.checkoutPage.fillCustomerDetails(testData.checkout.validCustomer);
    await pages.checkoutPage.continueToOverview();

    await pages.checkoutPage.waitUntilStepTwo();
  });

  test('TC_CHK_002: missing first name shows an error', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await reachCheckoutStepOne(pages, testData.inventory.items.backpack.name);

    await pages.checkoutPage.fillCustomerDetails(testData.checkout.missingFirstName);
    await pages.checkoutPage.continueToOverview();

    await expect(pages.checkoutPage.errorMessageLocator()).toContainText(
      messages.checkout.firstNameRequired,
    );
  });

  test('TC_CHK_003: missing last name shows an error', async ({ launchApp, loginAs, testData }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await reachCheckoutStepOne(pages, testData.inventory.items.backpack.name);

    await pages.checkoutPage.fillCustomerDetails(testData.checkout.missingLastName);
    await pages.checkoutPage.continueToOverview();

    await expect(pages.checkoutPage.errorMessageLocator()).toContainText(
      messages.checkout.lastNameRequired,
    );
  });

  test('TC_CHK_004: missing postal code shows an error', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await reachCheckoutStepOne(pages, testData.inventory.items.backpack.name);

    await pages.checkoutPage.fillCustomerDetails(testData.checkout.missingPostalCode);
    await pages.checkoutPage.continueToOverview();

    await expect(pages.checkoutPage.errorMessageLocator()).toContainText(
      messages.checkout.postalCodeRequired,
    );
  });

  test('TC_CHK_005: Cancel on step one returns to the cart', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await reachCheckoutStepOne(pages, testData.inventory.items.backpack.name);

    await pages.checkoutPage.cancel();

    await pages.cartPage.waitUntilLoaded();
  });

  test('TC_CHK_006: overview lists the selected item', async ({ launchApp, loginAs, testData }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await reachOverview(
      pages,
      testData.inventory.items.backpack.name,
      testData.checkout.validCustomer,
    );

    await expect(pages.checkoutPage.overviewItemNamesLocator()).toHaveText([
      testData.inventory.items.backpack.name,
    ]);
  });

  test('TC_CHK_007: item total, tax and total are correct', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await reachOverview(
      pages,
      testData.inventory.items.backpack.name,
      testData.checkout.validCustomer,
    );

    const totals = testData.checkout.backpackTotals;
    await expect(pages.checkoutPage.subtotalLocator()).toContainText(
      `$${totals.itemTotal.toFixed(2)}`,
    );
    await expect(pages.checkoutPage.taxLocator()).toContainText(`$${totals.tax.toFixed(2)}`);
    await expect(pages.checkoutPage.totalLocator()).toContainText(`$${totals.total.toFixed(2)}`);
  });

  test('TC_CHK_008: Cancel on the overview returns to the product list', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await reachOverview(
      pages,
      testData.inventory.items.backpack.name,
      testData.checkout.validCustomer,
    );

    await pages.checkoutPage.cancel();

    await pages.inventoryPage.waitUntilLoaded();
  });

  test('TC_CHK_009: finishing the order shows the confirmation', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await reachOverview(
      pages,
      testData.inventory.items.backpack.name,
      testData.checkout.validCustomer,
    );

    await pages.checkoutPage.finish();

    await pages.confirmationPage.waitUntilLoaded();
    await expect(pages.confirmationPage.headerLocator()).toContainText(
      messages.checkout.orderComplete,
    );
    await expect(pages.inventoryPage.cartBadgeLocator()).toBeHidden();
  });

  test('TC_CHK_010: Back Home returns to the product list', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await reachOverview(
      pages,
      testData.inventory.items.backpack.name,
      testData.checkout.validCustomer,
    );
    await pages.checkoutPage.finish();
    await pages.confirmationPage.waitUntilLoaded();

    await pages.confirmationPage.backHome();

    await pages.inventoryPage.waitUntilLoaded();
  });
});
