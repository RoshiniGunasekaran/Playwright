import { test, expect } from '../fixtures/test-fixtures';
import { users, loginMessages } from '../test-data/users';

test.describe('Login Functionality', () => {
    test('login page elements are displayed', async ({ openedLoginPage }) => {
        await openedLoginPage.verifyLoginPageElements();
    });

    test('valid user logs in successfully', async ({ openedLoginPage, page }) => {
        await openedLoginPage.login(users.standard.username, users.standard.password);
        await expect(page).toHaveURL(/inventory/);
    });

    test('valid username with wrong password shows error', async ({ openedLoginPage }) => {
        await openedLoginPage.login(users.wrongPassword.username, users.wrongPassword.password);
        await openedLoginPage.verifyErrorMessage(loginMessages.invalidCredentials);
    });

    test('wrong username with valid password shows error', async ({ openedLoginPage }) => {
        await openedLoginPage.login(users.wrongUsername.username, users.wrongUsername.password);
        await openedLoginPage.verifyErrorMessage(loginMessages.invalidCredentials);
    });

    test('wrong username and wrong password shows error', async ({ openedLoginPage }) => {
        await openedLoginPage.login(users.wrongBoth.username, users.wrongBoth.password);
        await openedLoginPage.verifyErrorMessage(loginMessages.invalidCredentials);
    });

    test('empty username and password shows username required', async ({ openedLoginPage }) => {
        await openedLoginPage.login(users.emptyBoth.username, users.emptyBoth.password);
        await openedLoginPage.verifyErrorMessage(loginMessages.usernameRequired);
    });

    test('empty username only shows username required', async ({ openedLoginPage }) => {
        await openedLoginPage.login(users.emptyUsername.username, users.emptyUsername.password);
        await openedLoginPage.verifyErrorMessage(loginMessages.usernameRequired);
    });

    test('empty password only shows password required', async ({ openedLoginPage }) => {
        await openedLoginPage.login(users.emptyPassword.username, users.emptyPassword.password);
        await openedLoginPage.verifyErrorMessage(loginMessages.passwordRequired);
    });

    test('locked out user cannot log in', async ({ openedLoginPage, page }) => {
        await openedLoginPage.login(users.lockedOut.username, users.lockedOut.password);
        await openedLoginPage.verifyErrorMessage(loginMessages.lockedOut);
        await expect(page).not.toHaveURL(/inventory/);
    });

    test('login fields are still usable after page reload', async ({ openedLoginPage, page }) => {
        await page.reload();
        await expect(openedLoginPage.username).toBeEnabled();
        await expect(openedLoginPage.password).toBeEnabled();
    });

    test('logout returns user to login page', async ({ loggedInInventoryPage, page }) => {
        await loggedInInventoryPage.logout();
        await expect(page).not.toHaveURL(/inventory/);
        await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    });
});