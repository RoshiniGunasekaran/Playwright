import { test, expect } from '@base/customfixture';

test.describe('SauceDemo - Cart', () => {
  test('TC_CART_001: added items appear in the cart', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().addBackpackToCart();
    await OpenApp.inventoryPage().openCart();
    await OpenApp.cartPage().waitUntilLoaded();

    await expect(OpenApp.cartPage().cartItemNamesLocator()).toHaveText([
      OpenApp.cartPage().backpackName(),
    ]);
    await expect(OpenApp.cartPage().cartItemQuantitiesLocator()).toHaveText([
      OpenApp.cartPage().backpackQuantity(),
    ]);
    await expect(OpenApp.cartPage().cartItemPricesLocator()).toHaveText([
      OpenApp.cartPage().backpackPrice(),
    ]);
  });

  test('TC_CART_002: removing an item leaves the other items in the cart', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().addBackpackToCart();
    await OpenApp.inventoryPage().addBikeLightToCart();
    await OpenApp.inventoryPage().openCart();
    await OpenApp.cartPage().waitUntilLoaded();

    await OpenApp.cartPage().removeBackpack();

    await expect(OpenApp.cartPage().cartItemNamesLocator()).toHaveText([
      OpenApp.cartPage().bikeLightName(),
    ]);
  });

  test('TC_CART_003: Continue Shopping returns to the product list', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().addBackpackToCart();
    await OpenApp.inventoryPage().openCart();
    await OpenApp.cartPage().waitUntilLoaded();

    await OpenApp.cartPage().continueShopping();

    await OpenApp.inventoryPage().waitUntilLoaded();
  });

  test('TC_CART_004: Checkout opens step one', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().addBackpackToCart();
    await OpenApp.inventoryPage().openCart();
    await OpenApp.cartPage().waitUntilLoaded();

    await OpenApp.cartPage().proceedToCheckout();

    await OpenApp.checkoutPage().waitUntilStepOne();
    await expect(OpenApp.checkoutPage().firstNameLocator()).toBeVisible();
  });
});