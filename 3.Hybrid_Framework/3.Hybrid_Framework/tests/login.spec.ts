import { test, expect } from '../fixtures/test-fixtures';
import { readJson } from '../utils/dataReader';
import { LoginData } from '../utils/types';

const loginData = readJson<LoginData>('login-data.json');

test.describe('Login Functionality', () => {
    // For login tests we want a NEW user who is not logged in.
    // So we remove the saved session only for this file.
    test.use({ storageState: { cookies: [], origins: [] } });

    test('login page elements are displayed', { tag: '@smoke' }, async ({ openedLoginPage }) => {
        await openedLoginPage.verifyLoginPageElements();
    });

    test('valid user logs in successfully', { tag: '@smoke' }, async ({ openedLoginPage, inventoryPage }) => {
        await openedLoginPage.login(loginData.validUser.username, loginData.validUser.password);
        await inventoryPage.verifyInventoryPageLoaded();
    });

    // DATA DRIVEN: this loop makes one test for each row in invalidLogins (login-data.json)
    // To add a new negative test, just add one more row in the json file.
    for (const data of loginData.invalidLogins) {
        test(`invalid login: ${data.testName}`, { tag: '@regression' }, async ({ openedLoginPage }) => {
            await openedLoginPage.login(data.username, data.password);
            await openedLoginPage.verifyErrorMessage(data.expectedMessage);
        });
    }

    test('locked out user cannot log in', { tag: '@regression' }, async ({ openedLoginPage, page }) => {
        await openedLoginPage.login(loginData.lockedOutUser.username, loginData.lockedOutUser.password);
        await openedLoginPage.verifyErrorMessage(loginData.messages.lockedOut);
        await expect(page).not.toHaveURL(/inventory/);
    });

    test('login fields are still usable after page reload', { tag: '@regression' }, async ({ openedLoginPage, page }) => {
        await page.reload();
        await expect(openedLoginPage.username).toBeEnabled();
        await expect(openedLoginPage.password).toBeEnabled();
    });

    test('logout returns user to login page', { tag: '@smoke' }, async ({ openedLoginPage, inventoryPage, page }) => {
        await openedLoginPage.login(loginData.validUser.username, loginData.validUser.password);
        await inventoryPage.verifyInventoryPageLoaded();
        await inventoryPage.logout();
        await expect(page).not.toHaveURL(/inventory/);
        await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    });
});
