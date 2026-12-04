import { test, expect } from '@base/customfixture';

test.describe('SauceDemo - Login', () => {
  test('TC_LOGIN_001: standard user can log in', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
  });

  test('TC_LOGIN_002: problem user can log in', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsProblemUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
  });

  test('TC_LOGIN_003: performance glitch user can log in', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsPerformanceGlitchUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
  });

  test('TC_LOGIN_004: error user can log in', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsErrorUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
  });

  test('TC_LOGIN_005: visual user can log in', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsVisualUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
  });

  test('TC_LOGIN_006: locked out user sees an error', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsLockedOutUser();
    await expect(OpenApp.loginPage().errorMessageLocator()).toContainText(
      OpenApp.loginPage().lockedOutMessage(),
    );
  });

  test('TC_LOGIN_007: wrong password shows an error', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginWithWrongPassword();
    await expect(OpenApp.loginPage().errorMessageLocator()).toContainText(
      OpenApp.loginPage().invalidCredentialsMessage(),
    );
  });

  test('TC_LOGIN_008: empty username shows an error', async ({ OpenApp }) => {
    await OpenApp.loginPage().submitEmptyUsername();
    await expect(OpenApp.loginPage().errorMessageLocator()).toContainText(
      OpenApp.loginPage().usernameRequiredMessage(),
    );
  });

  test('TC_LOGIN_009: empty password shows an error', async ({ OpenApp }) => {
    await OpenApp.loginPage().submitEmptyPassword();
    await expect(OpenApp.loginPage().errorMessageLocator()).toContainText(
      OpenApp.loginPage().passwordRequiredMessage(),
    );
  });

  test('TC_LOGIN_010: password is masked by default', async ({ OpenApp }) => {
    await OpenApp.loginPage().typePasswordMasked();
    await expect(OpenApp.loginPage().passwordInputLocator()).toHaveAttribute('type', 'password');
  });

  test('TC_LOGIN_011: user can log out', async ({ OpenApp }) => {
    await OpenApp.loginPage().loginAsStandardUser();
    await OpenApp.inventoryPage().waitUntilLoaded();
    await OpenApp.inventoryPage().logout();
    await OpenApp.loginPage().waitUntilLoaded();
    await expect(OpenApp.loginPage().loginButtonLocator()).toBeVisible();
  });

  test('TC_LOGIN_012: protected page redirects a logged-out user to login', async ({ OpenApp }) => {
    await OpenApp.loginPage().openProductsDirectly();
    await OpenApp.loginPage().waitUntilLoaded();
    await expect(OpenApp.loginPage().loginButtonLocator()).toBeVisible();
  });
});