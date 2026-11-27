import { test, expect, formatPrice, Pages } from '@base/customfixture';

/** Shared setup: add the given products, then open the cart. */
async function openCartWithItems(pages: Pages, itemNames: string[]): Promise<void> {
  await pages.inventoryPage.waitUntilLoaded();
  for (const name of itemNames) {
    await pages.inventoryPage.addProductToCart(name);
  }
  await pages.inventoryPage.openCart();
  await pages.cartPage.waitUntilLoaded();
}

test.describe('SauceDemo - Cart', () => {
  test('TC_CART_001: added items appear in the cart', async ({ launchApp, loginAs, testData }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await openCartWithItems(pages, [testData.inventory.items.backpack.name]);

    await expect(pages.cartPage.cartItemNamesLocator()).toHaveText([
      testData.inventory.items.backpack.name,
    ]);
    await expect(pages.cartPage.cartItemQuantitiesLocator()).toHaveText(['1']);
    await expect(pages.cartPage.cartItemPricesLocator()).toHaveText([
      formatPrice(testData.inventory.items.backpack.price),
    ]);
  });

  test('TC_CART_002: removing an item leaves the other items in the cart', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await openCartWithItems(pages, [
      testData.inventory.items.backpack.name,
      testData.inventory.items.bikeLight.name,
    ]);

    await pages.cartPage.removeItem(testData.inventory.items.backpack.name);

    await expect(pages.cartPage.cartItemNamesLocator()).toHaveText([
      testData.inventory.items.bikeLight.name,
    ]);
  });

  test('TC_CART_003: Continue Shopping returns to the product list', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await openCartWithItems(pages, [testData.inventory.items.backpack.name]);

    await pages.cartPage.continueShopping();

    await pages.inventoryPage.waitUntilLoaded();
  });

  test('TC_CART_004: Checkout opens step one', async ({ launchApp, loginAs, testData }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await openCartWithItems(pages, [testData.inventory.items.backpack.name]);

    await pages.cartPage.proceedToCheckout();

    await pages.checkoutPage.waitUntilStepOne();
    await expect(pages.checkoutPage.firstNameLocator()).toBeVisible();
  });
});
