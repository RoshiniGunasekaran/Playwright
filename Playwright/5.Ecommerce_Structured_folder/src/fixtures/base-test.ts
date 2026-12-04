// =====================================================================
// src/fixtures/base-test.ts     (Fixtures - guide step 02)
// PURPOSE : Prepare everything a test needs BEFORE it starts, and
//           clean up AFTER it ends - automatically.
//
// HOW A FIXTURE WORKS:
//   - code BEFORE "await use(...)"  = setup
//   - "await use(thing)"            = hands "thing" to the test
//   - code AFTER  "await use(...)"  = teardown (runs even if the test fails)
//
// Playwright already gives every test a brand-new browser context (its
// own cookies and its own cart), so tests cannot affect each other.
// We build on top of Playwright's built-in "page" fixture.
//
// Page objects are NOT created here with `new`. A `pages` fixture holds one
// PageObjectFactory per test, and each page fixture simply asks it.
//
// Every spec file imports { test, expect } from THIS file instead of
// from '@playwright/test'.
// =====================================================================
import { test as base, expect } from '@playwright/test';
import { PageObjectFactory } from '../factories/PageObjectFactory';
import {
  LoginPage,
  InventoryPage,
  ProductDetailsPage,
  CartPage,
  CheckoutInfoPage,
  CheckoutOverviewPage,
  CheckoutCompletePage,
  MenuComponent,
} from '../pages';
import { standardUser } from '../test-data/users';
import { pageTitles } from '../test-data/messages';
import { log } from '../utils/logger';

// Tell TypeScript the names and types of our custom fixtures.
type MyFixtures = {
  pages: PageObjectFactory; // one factory per test (creates page objects)
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productDetailsPage: ProductDetailsPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInfoPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
  menu: MenuComponent;
  loggedInInventoryPage: InventoryPage; // standard user already logged in
  testLogger: void; // runs automatically for every test
};

export const test = base.extend<MyFixtures>({
  // ---- The factory: one per test, wraps this test's own `page` ----
  pages: async ({ page }, use) => {
    await use(new PageObjectFactory(page));
  },

  // ---- Page object fixtures: ask the factory (created once per test) ----
  loginPage: async ({ pages }, use) => {
    await use(pages.loginPage);
  },
  inventoryPage: async ({ pages }, use) => {
    await use(pages.inventoryPage);
  },
  productDetailsPage: async ({ pages }, use) => {
    await use(pages.productDetailsPage);
  },
  cartPage: async ({ pages }, use) => {
    await use(pages.cartPage);
  },
  checkoutInfoPage: async ({ pages }, use) => {
    await use(pages.checkoutInfoPage);
  },
  checkoutOverviewPage: async ({ pages }, use) => {
    await use(pages.checkoutOverviewPage);
  },
  checkoutCompletePage: async ({ pages }, use) => {
    await use(pages.checkoutCompletePage);
  },
  menu: async ({ pages }, use) => {
    await use(pages.menu);
  },

  // ---- Setup fixture: log in as the standard user ----
  // Tests that are NOT about login use this so they start on the
  // Products page without repeating the login steps.
  loggedInInventoryPage: async ({ loginPage, inventoryPage }, use) => {
    // SETUP
    await loginPage.open();
    await loginPage.login(standardUser.username, standardUser.password);
    await expect(inventoryPage.locators.pageTitle).toHaveText(pageTitles.products);

    // Hand the ready-to-use page to the test.
    await use(inventoryPage);

    // TEARDOWN: nothing to delete. The cart lives in this test's private
    // browser context, which Playwright throws away automatically.
  },

  // ---- Auto fixture: logs when each test starts and how it ended ----
  testLogger: [
    async ({}, use, testInfo) => {
      log.info(`START  ${testInfo.title}`);
      await use();
      log.info(`END    ${testInfo.title}  ->  ${testInfo.status}`);
    },
    { auto: true }, // auto: true = used by every test without asking for it
  ],
});

// Re-export expect so spec files need only one import line.
export { expect };
