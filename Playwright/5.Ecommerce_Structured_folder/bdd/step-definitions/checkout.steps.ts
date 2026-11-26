// =====================================================================
// step-definitions/checkout.steps.ts
// PURPOSE : Steps used by features/checkout.feature and the main feature
//           (the 3 checkout pages: Your Information -> Overview -> Complete).
// =====================================================================
import { When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { products } from '../../src/test-data/products';
import { calculateTax, formatMoney, sumPrices } from '../../src/utils/price-helper';
import { generateCustomer } from '../../src/utils/data-generator';

// ---------------------------------------------------------------------
// WHEN - actions
// ---------------------------------------------------------------------

// Feature sentence:  When I start the checkout
When('I start the checkout', async function (this: CustomWorld) {
  await this.cartPage.proceedToCheckout();
});

// Feature sentence:  When I fill in first name "Asha", last name "Kumar" and postal code "636001"
// An empty "" leaves that field empty (used to test the error messages).
When(
  'I fill in first name {string}, last name {string} and postal code {string}',
  async function (this: CustomWorld, firstName: string, lastName: string, postalCode: string) {
    await this.checkoutInfoPage.fillInformation({ firstName, lastName, postalCode });
  }
);

// Feature sentence:  When I fill in the checkout form with a generated customer
// Creates brand-new unique details every run, so the scenario never
// depends on data left over from an earlier run.
When('I fill in the checkout form with a generated customer', async function (this: CustomWorld) {
  await this.checkoutInfoPage.fillInformation(generateCustomer());
});

// Feature sentence:  When I continue to the overview
When('I continue to the overview', async function (this: CustomWorld) {
  await this.checkoutInfoPage.continue();
});

// Feature sentence:  When I cancel the checkout
When('I cancel the checkout', async function (this: CustomWorld) {
  await this.checkoutInfoPage.cancel();
});

// Feature sentence:  When I cancel the order overview
When('I cancel the order overview', async function (this: CustomWorld) {
  await this.checkoutOverviewPage.cancel();
});

// Feature sentence:  When I finish the order
When('I finish the order', async function (this: CustomWorld) {
  await this.checkoutOverviewPage.finish();
});

// Feature sentence:  When I go back home
When('I go back home', async function (this: CustomWorld) {
  await this.checkoutCompletePage.backHome();
});

// ---------------------------------------------------------------------
// THEN - checks
// ---------------------------------------------------------------------

// Feature sentence:  Then I should be on the checkout step "Checkout: Your Information"
Then('I should be on the checkout step {string}', async function (this: CustomWorld, title: string) {
  await expect(this.checkoutInfoPage.locators.pageTitle).toHaveText(title);
});

// Feature sentence:  Then the overview should list these items:
//                      | Sauce Labs Backpack |
Then('the overview should list these items:', async function (this: CustomWorld, table: DataTable) {
  const expectedNames = table.raw().flat();
  await expect(this.checkoutOverviewPage.locators.itemNames).toHaveText(expectedNames);
});

// Feature sentence:  Then the overview should show the payment and shipping information
Then('the overview should show the payment and shipping information', async function (this: CustomWorld) {
  await expect(this.checkoutOverviewPage.locators.paymentInfo).toHaveText('SauceCard #31337');
  await expect(this.checkoutOverviewPage.locators.shippingInfo).toHaveText('Free Pony Express Delivery!');
});

// Feature sentence:  Then the item total, tax and total should be correct
// Step 1: look up the price of every product added earlier in this scenario.
// Step 2: calculate item total, 8% tax and total.
// Step 3: compare with what the page shows.
Then('the item total, tax and total should be correct', async function (this: CustomWorld) {
  const prices: number[] = [];
  for (const name of this.addedProductNames) {
    const product = products.find((p) => p.name === name);
    if (!product) {
      throw new Error(`"${name}" is not in test-data/products.ts`);
    }
    prices.push(product.price);
  }

  const expectedItemTotal = sumPrices(prices);
  const expectedTax = calculateTax(expectedItemTotal);
  const expectedTotal = sumPrices([expectedItemTotal, expectedTax]);

  await expect(this.checkoutOverviewPage.locators.subtotalLabel).toHaveText(`Item total: ${formatMoney(expectedItemTotal)}`);
  await expect(this.checkoutOverviewPage.locators.taxLabel).toHaveText(`Tax: ${formatMoney(expectedTax)}`);
  await expect(this.checkoutOverviewPage.locators.totalLabel).toHaveText(`Total: ${formatMoney(expectedTotal)}`);
});

// Feature sentence:  Then I should see the order confirmation "Thank you for your order!"
Then('I should see the order confirmation {string}', async function (this: CustomWorld, message: string) {
  await expect(this.checkoutCompletePage.locators.completeHeader).toHaveText(message);
});
