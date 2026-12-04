// =====================================================================
// step-definitions/inventory.steps.ts
// PURPOSE : Steps used by features/inventory.feature
//           (the Products page: list, sorting, product details).
// =====================================================================
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { products, sortOptions } from '../../src/test-data/products';

// ---------------------------------------------------------------------
// WHEN - actions on the Products page
// ---------------------------------------------------------------------

// Feature sentence:  When I sort the products by "Price (low to high)"
// The drop-down needs a short value (like 'lohi'), so we look it up
// from the label in test-data/products.ts.
When('I sort the products by {string}', async function (this: CustomWorld, label: string) {
  const option = sortOptions.find((o) => o.label === label);
  if (!option) {
    throw new Error(`"${label}" is not a sort option. Check the spelling in the feature file.`);
  }
  await this.inventoryPage.sortBy(option.value);
});

// Feature sentence:  When I open the details of "Sauce Labs Backpack"
When('I open the details of {string}', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.openProductDetails(productName);
});

// Feature sentence:  When I go back to the products
When('I go back to the products', async function (this: CustomWorld) {
  await this.productDetailsPage.backToProducts();
});

// ---------------------------------------------------------------------
// THEN - checks on the Products page
// ---------------------------------------------------------------------

// Feature sentence:  Then I should see 6 products
// {int} catches a number, so "6" arrives as the number 6.
Then('I should see {int} products', async function (this: CustomWorld, count: number) {
  await expect(this.inventoryPage.locators.inventoryItems).toHaveCount(count);
});

// Feature sentence:  Then the first product should be "Sauce Labs Onesie"
Then('the first product should be {string}', async function (this: CustomWorld, productName: string) {
  await expect(this.inventoryPage.locators.itemNames.first()).toHaveText(productName);
});

// Feature sentence:  Then the products should be sorted by "Name (A to Z)"
// Step 1: work out what the correct order SHOULD be from our test data.
// Step 2: compare it with what the page shows.
Then('the products should be sorted by {string}', async function (this: CustomWorld, label: string) {
  // All names sorted A to Z, and all prices sorted low to high.
  const namesAtoZ = products.map((p) => p.name).sort((a, b) => a.localeCompare(b));
  const pricesLowToHigh = products.map((p) => p.price).sort((a, b) => a - b);

  // Turn 29.99 into "$29.99", because that is how the page shows it.
  const asText = (prices: number[]) => prices.map((price) => `$${price}`);

  if (label === 'Name (A to Z)') {
    await expect(this.inventoryPage.locators.itemNames).toHaveText(namesAtoZ);
  } else if (label === 'Name (Z to A)') {
    await expect(this.inventoryPage.locators.itemNames).toHaveText([...namesAtoZ].reverse());
  } else if (label === 'Price (low to high)') {
    // For price sorting we compare PRICES, because two products cost
    // the same ($15.99) and their order is not guaranteed.
    await expect(this.inventoryPage.locators.itemPrices).toHaveText(asText(pricesLowToHigh));
  } else if (label === 'Price (high to low)') {
    await expect(this.inventoryPage.locators.itemPrices).toHaveText(asText([...pricesLowToHigh].reverse()));
  } else {
    throw new Error(`"${label}" is not a sort option. Check the spelling in the feature file.`);
  }
});

// Feature sentence:  Then I should see the product details for "Sauce Labs Backpack"
Then('I should see the product details for {string}', async function (this: CustomWorld, productName: string) {
  const product = products.find((p) => p.name === productName);
  if (!product) {
    throw new Error(`"${productName}" is not in test-data/products.ts`);
  }
  await expect(this.productDetailsPage.locators.productName).toHaveText(product.name);
  await expect(this.productDetailsPage.locators.productPrice).toHaveText(`$${product.price}`);
});

// Feature sentence:  Then every product should have its own image
Then('every product should have its own image', async function (this: CustomWorld) {
  await expect(this.inventoryPage.locators.inventoryItems).toHaveCount(products.length);

  // Collect the address (src) of every product image.
  const imageSources = await this.inventoryPage.locators.itemImages.evaluateAll((images) =>
    images.map((image) => (image as HTMLImageElement).src)
  );

  // A Set removes duplicates. If all images differ, the size stays the same.
  expect(new Set(imageSources).size).toBe(imageSources.length);
});
