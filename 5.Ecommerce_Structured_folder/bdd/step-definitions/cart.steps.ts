// =====================================================================
// step-definitions/cart.steps.ts
// PURPOSE : Steps used by features/cart.feature
//           (adding/removing items, the cart badge, the cart page).
// =====================================================================
import { When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

// ---------------------------------------------------------------------
// WHEN - actions
// ---------------------------------------------------------------------

// Feature sentence:  When I add "Sauce Labs Backpack" to the cart
When('I add {string} to the cart', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.addToCart(productName);

  // Write the name down in the scenario's "notebook" (the World).
  // The checkout steps use this list to work out the expected total.
  this.addedProductNames.push(productName);
});

// Feature sentence:  When I remove "Sauce Labs Backpack" on the Products page
When('I remove {string} on the Products page', async function (this: CustomWorld, productName: string) {
  await this.inventoryPage.removeFromCart(productName);
  // Cross it out of the notebook too.
  this.addedProductNames = this.addedProductNames.filter((name) => name !== productName);
});

// Feature sentence:  When I remove "Sauce Labs Backpack" on the cart page
When('I remove {string} on the cart page', async function (this: CustomWorld, productName: string) {
  await this.cartPage.removeItem(productName);
  this.addedProductNames = this.addedProductNames.filter((name) => name !== productName);
});

// Feature sentence:  When I open the cart
When('I open the cart', async function (this: CustomWorld) {
  await this.inventoryPage.goToCart();
});

// Feature sentence:  When I continue shopping
When('I continue shopping', async function (this: CustomWorld) {
  await this.cartPage.continueShopping();
});

// ---------------------------------------------------------------------
// THEN - checks
// ---------------------------------------------------------------------

// Feature sentence:  Then the cart badge should show 2
Then('the cart badge should show {int}', async function (this: CustomWorld, count: number) {
  await expect(this.inventoryPage.locators.cartBadge).toHaveText(String(count));
});

// Feature sentence:  Then the cart badge should not be shown
Then('the cart badge should not be shown', async function (this: CustomWorld) {
  // The badge disappears completely when the cart is empty.
  await expect(this.inventoryPage.locators.cartBadge).toHaveCount(0);
});

// Feature sentence:  Then the button for "Sauce Labs Backpack" should be "Remove"
Then(
  'the button for {string} should be {string}',
  async function (this: CustomWorld, productName: string, buttonText: string) {
    const card = this.inventoryPage.locators.productCard(productName);
    await expect(card.getByRole('button', { name: buttonText })).toBeVisible();
  }
);

// Feature sentence:  Then the cart should list these items:
//                      | Sauce Labs Backpack   |
//                      | Sauce Labs Bike Light |
// The table under the sentence arrives as "table".
Then('the cart should list these items:', async function (this: CustomWorld, table: DataTable) {
  // table.raw() = rows of cells. flat() turns it into one simple list of names.
  const expectedNames = table.raw().flat();

  await expect(this.cartPage.locators.cartItems).toHaveCount(expectedNames.length);
  await expect(this.cartPage.locators.itemNames).toHaveText(expectedNames);
});

// Feature sentence:  Then the cart should be empty
Then('the cart should be empty', async function (this: CustomWorld) {
  await expect(this.cartPage.locators.cartItems).toHaveCount(0);
});
