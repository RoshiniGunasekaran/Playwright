import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../test-data/users';

type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    openedLoginPage: LoginPage;
    loggedInInventoryPage: InventoryPage;
};

export const test = base.extend<MyFixtures>({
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

    openedLoginPage: async ({ loginPage }, use) => {
        await loginPage.NavigateToLoginPage();
        await use(loginPage);
    },

    loggedInInventoryPage: async ({ openedLoginPage, inventoryPage }, use) => {
        await openedLoginPage.login(users.standard.username, users.standard.password);
        await inventoryPage.verifyInventoryPageLoaded();
        await use(inventoryPage);
    },
});

export { expect } from '@playwright/test';