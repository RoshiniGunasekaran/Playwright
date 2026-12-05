import { test, expect } from '@base/customfixture';

test.describe('SauceDemo - Inventory', () => {
  test('TC_INV_001: six products are listed', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await expect(OpenApp.inventoryPage().productNamesLocator()).toHaveCount(
      OpenApp.inventoryPage().catalogCount(),
    );
  });

  test('TC_INV_002: adding one product sets the cart badge to 1', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().addBackpackToCart();
    await expect(OpenApp.inventoryPage().cartBadgeLocator()).toHaveText('1');
  });

  test('TC_INV_003: adding two products sets the cart badge to 2', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().addBackpackToCart();
    await OpenApp.inventoryPage().addBikeLightToCart();
    await expect(OpenApp.inventoryPage().cartBadgeLocator()).toHaveText('2');
  });

  test('TC_INV_004: removing a product clears the cart badge', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().addBackpackToCart();
    await OpenApp.inventoryPage().removeBackpackFromCart();
    await expect(OpenApp.inventoryPage().cartBadgeLocator()).toBeHidden();
  });

  test('TC_INV_005: sort by name A to Z', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().sortNameAZ();
    await expect(OpenApp.inventoryPage().sortDropdownLocator()).toHaveValue(
      OpenApp.inventoryPage().sortValueNameAZ(),
    );
    await expect(OpenApp.inventoryPage().productNamesLocator()).toHaveText(
      OpenApp.inventoryPage().expectedNamesAZ(),
    );
  });

  test('TC_INV_006: sort by name Z to A', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().sortNameZA();
    await expect(OpenApp.inventoryPage().sortDropdownLocator()).toHaveValue(
      OpenApp.inventoryPage().sortValueNameZA(),
    );
    await expect(OpenApp.inventoryPage().productNamesLocator()).toHaveText(
      OpenApp.inventoryPage().expectedNamesZA(),
    );
  });

  test('TC_INV_007: sort by price low to high', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().sortPriceLowToHigh();
    await expect(OpenApp.inventoryPage().sortDropdownLocator()).toHaveValue(
      OpenApp.inventoryPage().sortValuePriceLowToHigh(),
    );
    await expect(OpenApp.inventoryPage().productPricesLocator()).toHaveText(
      OpenApp.inventoryPage().expectedPricesLowToHigh(),
    );
  });

  test('TC_INV_008: sort by price high to low', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().sortPriceHighToLow();
    await expect(OpenApp.inventoryPage().sortDropdownLocator()).toHaveValue(
      OpenApp.inventoryPage().sortValuePriceHighToLow(),
    );
    await expect(OpenApp.inventoryPage().productPricesLocator()).toHaveText(
      OpenApp.inventoryPage().expectedPricesHighToLow(),
    );
  });

  test('TC_INV_009: product name opens its details page', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().openBackpackDetails();
    await OpenApp.inventoryPage().waitUntilProductDetailsLoaded();
    await expect(OpenApp.inventoryPage().productDetailsNameLocator()).toHaveText(
      OpenApp.inventoryPage().backpackName(),
    );
  });

  test('TC_INV_010: Reset App State clears the cart', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().addBackpackToCart();
    await OpenApp.inventoryPage().resetAppState();
    await expect(OpenApp.inventoryPage().cartBadgeLocator()).toBeHidden();
  });
});

// use the const in the spec file and get the methods
