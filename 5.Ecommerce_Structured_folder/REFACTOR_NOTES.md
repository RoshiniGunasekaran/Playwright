# Refactor notes: Page Object Factory + separate locators

## Layering
locators (where) -> pages (what to do) -> PageObjectFactory (how to build) -> tests / steps (ask + assert)

## How tests use the factory
Playwright specs (unchanged style): fixtures hand over page objects built by the factory.
```ts
import { test, expect } from '../../src/fixtures/base-test';
test('add item', async ({ loggedInInventoryPage: inventory, cartPage }) => {
  await inventory.addToCart('Sauce Labs Backpack');
  await expect(inventory.locators.cartBadge).toHaveText('1');   // selectors via .locators
  await inventory.goToCart();
  await expect(cartPage.locators.cartItems).toHaveCount(1);
});
```
Or use the factory directly: `async ({ pages }) => { await pages.loginPage.open(); ... pages.get(CartPage) }`.

Cucumber: `this.cartPage` / `this.pages.cartPage` (World builds one factory per scenario).

## Adding a new page
1. `src/locators/XxxPageLocators.ts` (extends BasePageLocators for post-login pages) + export in `index.ts`
2. `src/pages/XxxPage.ts` (extends `BasePage<XxxPageLocators>`) + export in `index.ts`
3. A getter in `PageObjectFactory`, and a one-line fixture in `src/fixtures/base-test.ts`
