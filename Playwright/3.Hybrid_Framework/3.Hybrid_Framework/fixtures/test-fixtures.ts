import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    openedLoginPage: LoginPage;
    loggedInInventoryPage: InventoryPage;
};

export const test = base.extend<MyFixtures>({
    // ----- Plain page objects (just creates the object) -----
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },

    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },

    // ----- Fixtures that also do some setup work -----

    // Opens the login page. Used by the login tests.
    openedLoginPage: async ({ loginPage }, use) => {
        await loginPage.goToLoginPage();
        await use(loginPage);
    },

    // The user is ALREADY logged in because of the saved session (storageState).
    // So here we do not type username and password again. We only open the inventory page.
    loggedInInventoryPage: async ({ inventoryPage }, use) => {
        await inventoryPage.goToInventoryPage();
        await inventoryPage.verifyInventoryPageLoaded();
        await use(inventoryPage);
    },
});

export { expect } from '@playwright/test';
