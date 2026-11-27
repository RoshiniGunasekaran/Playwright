import { test, expect, messages, userTypes, loginCredentials } from '@base/customfixture';

test.describe('SauceDemo - Login', () => {
  test('TC_LOGIN_001: standard user can log in', async ({ launchApp, loginAs }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
  });

  test('TC_LOGIN_002: problem user can log in', async ({ launchApp, loginAs }) => {
    const pages = await launchApp();
    await loginAs('problem');
    await pages.inventoryPage.waitUntilLoaded();
  });

  test('TC_LOGIN_003: performance glitch user can log in', async ({ launchApp, loginAs }) => {
    const pages = await launchApp();
    await loginAs('performanceGlitch');
    await pages.inventoryPage.waitUntilLoaded();
  });

  test('TC_LOGIN_004: error user can log in', async ({ launchApp, loginAs }) => {
    const pages = await launchApp();
    await loginAs('error');
    await pages.inventoryPage.waitUntilLoaded();
  });

  test('TC_LOGIN_005: visual user can log in', async ({ launchApp, loginAs }) => {
    const pages = await launchApp();
    await loginAs('visual');
    await pages.inventoryPage.waitUntilLoaded();
  });

  test('TC_LOGIN_006: locked out user sees an error', async ({ launchApp, loginAs }) => {
    const pages = await launchApp();
    await loginAs('lockedOut');
    await expect(pages.loginPage.errorMessageLocator()).toContainText(messages.login.lockedOut);
  });

  test('TC_LOGIN_007: wrong password shows an error', async ({ launchApp }) => {
    const pages = await launchApp();
    await pages.loginPage.signIn(userTypes.standard, loginCredentials.invalidPassword);
    await expect(pages.loginPage.errorMessageLocator()).toContainText(
      messages.login.invalidCredentials,
    );
  });

  test('TC_LOGIN_008: empty username shows an error', async ({ launchApp }) => {
    const pages = await launchApp();
    await pages.loginPage.signIn('', loginCredentials.password);
    await expect(pages.loginPage.errorMessageLocator()).toContainText(
      messages.login.usernameRequired,
    );
  });

  test('TC_LOGIN_009: empty password shows an error', async ({ launchApp }) => {
    const pages = await launchApp();
    await pages.loginPage.signIn(userTypes.standard, '');
    await expect(pages.loginPage.errorMessageLocator()).toContainText(
      messages.login.passwordRequired,
    );
  });

  test('TC_LOGIN_010: password is masked by default', async ({ launchApp }) => {
    const pages = await launchApp();
    await pages.loginPage.typePassword(loginCredentials.password);
    await expect(pages.loginPage.passwordInputLocator()).toHaveAttribute('type', 'password');
  });

  test('TC_LOGIN_011: user can log out', async ({ launchApp, loginAs }) => {
    const pages = await launchApp();
    await loginAs('standard');
    await pages.inventoryPage.waitUntilLoaded();
    await pages.inventoryPage.logout();
    await pages.loginPage.waitUntilLoaded();
    await expect(pages.loginPage.loginButtonLocator()).toBeVisible();
  });

  test('TC_LOGIN_012: protected page redirects a logged-out user to login', async ({
    launchApp,
  }) => {
    const pages = await launchApp();
    await pages.loginPage.openProductsDirectly();
    await pages.loginPage.waitUntilLoaded();
    await expect(pages.loginPage.loginButtonLocator()).toBeVisible();
  });
});
