// =====================================================================
// tests/inventory/inventory.spec.ts
// WHAT IS TESTED : the Products page - list, sorting, product details.
// =====================================================================
import { test, expect } from '../../src/fixtures/base-test';
import { products, sortOptions } from '../../src/test-data/products';
import { pageTitles } from '../../src/test-data/messages';

// ---- Expected results, worked out from our product data ----
const namesAtoZ = [...products].map((p) => p.name).sort((a, b) => a.localeCompare(b));
const namesZtoA = [...namesAtoZ].reverse();
const pricesLowToHigh = products.map((p) => p.price).sort((a, b) => a - b);
const pricesHighToLow = [...pricesLowToHigh].reverse();
// Turn 29.99 into "$29.99" so it matches what the page shows.
const asText = (prices: number[]) => prices.map((price) => `$${price}`);

test.describe('Inventory page - product list', () => {
  test('shows all six products', { tag: '@smoke' }, async ({ loggedInInventoryPage: inventory }) => {
    await expect(inventory.locators.pageTitle).toHaveText(pageTitles.products);
    await expect(inventory.locators.inventoryItems).toHaveCount(products.length);
    // toHaveText with a list checks every item, in order.
    await expect(inventory.locators.itemNames).toHaveText(products.map((p) => p.name));
  });

  // One test per product, created by a loop.
  for (const product of products) {
    test(`product card is complete: ${product.name}`, async ({ loggedInInventoryPage: inventory }) => {
      const card = inventory.locators.productCard(product.name);

      await expect(card.locator('img')).toBeVisible();
      await expect(card.locator('.inventory_item_desc')).not.toBeEmpty();
      await expect(card.locator('.inventory_item_price')).toHaveText(`$${product.price}`);
      await expect(card.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    });
  }

  test('every product has its own image', async ({ loggedInInventoryPage: inventory }) => {
    await expect(inventory.locators.inventoryItems).toHaveCount(products.length);

    // Collect the image address (src) of every product.
    const imageSources = await inventory.locators.itemImages.evaluateAll((images) =>
      images.map((image) => (image as HTMLImageElement).src)
    );

    // A Set removes duplicates. If all images are different, the size stays the same.
    expect(new Set(imageSources).size).toBe(imageSources.length);
  });

  test('header shows the Swag Labs logo and the page has the right title', async ({
    loggedInInventoryPage: inventory,
    page,
  }) => {
    await expect(inventory.locators.appLogo).toHaveText('Swag Labs');
    await expect(page).toHaveTitle('Swag Labs');
  });
});

test.describe('Inventory page - sorting', () => {
  test('default sort is Name (A to Z)', async ({ loggedInInventoryPage: inventory }) => {
    await expect(inventory.locators.sortDropdown).toHaveValue('az');
    await expect(inventory.locators.itemNames).toHaveText(namesAtoZ);
  });

  test('sort drop-down offers the four options', async ({ loggedInInventoryPage: inventory }) => {
    await expect(inventory.locators.sortDropdown.locator('option')).toHaveText(sortOptions.map((o) => o.label));
  });

  test('sort by Name (Z to A)', async ({ loggedInInventoryPage: inventory }) => {
    await inventory.sortBy('za');
    await expect(inventory.locators.itemNames).toHaveText(namesZtoA);
  });

  test('sort by Name (A to Z) after changing it', async ({ loggedInInventoryPage: inventory }) => {
    await inventory.sortBy('za');
    await inventory.sortBy('az');
    await expect(inventory.locators.itemNames).toHaveText(namesAtoZ);
  });

  // For price sorting we compare PRICES (not names) because two products
  // cost the same ($15.99) and their order is not guaranteed.
  test('sort by Price (low to high)', async ({ loggedInInventoryPage: inventory }) => {
    await inventory.sortBy('lohi');
    await expect(inventory.locators.itemPrices).toHaveText(asText(pricesLowToHigh));
  });

  test('sort by Price (high to low)', async ({ loggedInInventoryPage: inventory }) => {
    await inventory.sortBy('hilo');
    await expect(inventory.locators.itemPrices).toHaveText(asText(pricesHighToLow));
  });
});

test.describe('Inventory page - product details', () => {
  for (const product of products) {
    test(`details page opens for: ${product.name}`, async ({
      loggedInInventoryPage: inventory,
      productDetailsPage: details,
      page,
    }) => {
      await inventory.openProductDetails(product.name);

      await expect(page).toHaveURL(/inventory-item\.html\?id=/);
      await expect(details.locators.productName).toHaveText(product.name);
      await expect(details.locators.productPrice).toHaveText(`$${product.price}`);
      await expect(details.locators.productDescription).not.toBeEmpty();
      await expect(details.locators.addToCartButton).toBeVisible();
    });
  }

  test('Back to products returns to the product list', async ({
    loggedInInventoryPage: inventory,
    productDetailsPage: details,
    page,
  }) => {
    await inventory.openProductDetails(products[0].name);
    await details.backToProducts();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventory.locators.pageTitle).toHaveText(pageTitles.products);
  });
});
