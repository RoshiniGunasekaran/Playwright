import { test, expect, sortOptions, formatPrice } from '@base/customfixture';

test.describe('SauceDemo - Inventory', () => {
  test('TC_INV_001: six products are listed', async ({ launchApp, loginAs, testData }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
    await expect(pages.inventoryPage.productNamesLocator()).toHaveCount(
      testData.inventory.catalog.length,
    );
  });

  test('TC_INV_002: adding one product sets the cart badge to 1', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
    await pages.inventoryPage.addProductToCart(testData.inventory.items.backpack.name);
    await expect(pages.inventoryPage.cartBadgeLocator()).toHaveText('1');
  });

  test('TC_INV_003: adding two products sets the cart badge to 2', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
    await pages.inventoryPage.addProductToCart(testData.inventory.items.backpack.name);
    await pages.inventoryPage.addProductToCart(testData.inventory.items.bikeLight.name);
    await expect(pages.inventoryPage.cartBadgeLocator()).toHaveText('2');
  });

  test('TC_INV_004: removing a product clears the cart badge', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
    await pages.inventoryPage.addProductToCart(testData.inventory.items.backpack.name);
    await pages.inventoryPage.removeProductFromCart(testData.inventory.items.backpack.name);
    await expect(pages.inventoryPage.cartBadgeLocator()).toBeHidden();
  });

  test('TC_INV_005: sort by name A to Z', async ({ launchApp, loginAs, testData }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
    await pages.inventoryPage.sortBy(sortOptions.nameAZ);

    const expectedNames = testData.inventory.catalog.map((item) => item.name).sort();
    await expect(pages.inventoryPage.sortDropdownLocator()).toHaveValue(sortOptions.nameAZ);
    await expect(pages.inventoryPage.productNamesLocator()).toHaveText(expectedNames);
  });

  test('TC_INV_006: sort by name Z to A', async ({ launchApp, loginAs, testData }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
    await pages.inventoryPage.sortBy(sortOptions.nameZA);

    const expectedNames = testData.inventory.catalog
      .map((item) => item.name)
      .sort()
      .reverse();
    await expect(pages.inventoryPage.sortDropdownLocator()).toHaveValue(sortOptions.nameZA);
    await expect(pages.inventoryPage.productNamesLocator()).toHaveText(expectedNames);
  });

  test('TC_INV_007: sort by price low to high', async ({ launchApp, loginAs, testData }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
    await pages.inventoryPage.sortBy(sortOptions.priceLowToHigh);

    const expectedPrices = testData.inventory.catalog
      .map((item) => item.price)
      .sort((a, b) => a - b)
      .map(formatPrice);
    await expect(pages.inventoryPage.sortDropdownLocator()).toHaveValue(sortOptions.priceLowToHigh);
    await expect(pages.inventoryPage.productPricesLocator()).toHaveText(expectedPrices);
  });

  test('TC_INV_008: sort by price high to low', async ({ launchApp, loginAs, testData }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
    await pages.inventoryPage.sortBy(sortOptions.priceHighToLow);

    const expectedPrices = testData.inventory.catalog
      .map((item) => item.price)
      .sort((a, b) => b - a)
      .map(formatPrice);
    await expect(pages.inventoryPage.sortDropdownLocator()).toHaveValue(sortOptions.priceHighToLow);
    await expect(pages.inventoryPage.productPricesLocator()).toHaveText(expectedPrices);
  });

  test('TC_INV_009: product name opens its details page', async ({
    launchApp,
    loginAs,
    testData,
  }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
    await pages.inventoryPage.openProduct(testData.inventory.items.backpack.name);
    await pages.productDetailsPage.waitUntilLoaded();
    await expect(pages.productDetailsPage.nameLocator()).toHaveText(
      testData.inventory.items.backpack.name,
    );
  });

  test('TC_INV_010: Reset App State clears the cart', async ({ launchApp, loginAs, testData }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
    await pages.inventoryPage.addProductToCart(testData.inventory.items.backpack.name);
    await pages.inventoryPage.resetAppState();
    await expect(pages.inventoryPage.cartBadgeLocator()).toBeHidden();
  });
});
