import { test, expect } from '../../fixtures/baseTest';
import { PageFactory } from '../../pages/PageFactory';
import { Assertions } from '../../assertions/Assertions';
import { users, loginData } from '../../utils/application/appData';

// Session behaviour, logout and navigation between the login pages.
test.describe('Session without login', () => {
  test('TC_SESS_001: dashboard is protected - no session redirects to login', async ({ pages, verify }) => {
    await pages.dashboardPage.open();

    await verify.login.expectOnLoginPage();
    await verify.login.expectPageMessage(loginData.messages.sessionRequired);
  });
});

test.describe('Session after login', () => {
  // Login set-up for every test of this block.
  test.beforeEach(async ({ pages, verify }) => {
    await pages.loginPage.open();
    await pages.loginPage.login(users.validUser.username, users.validUser.password);
    await verify.dashboard.expectLoggedIn(users.validUser.fullName, loginData.dashboard.methodPassword, users.validUser.username);
  });

  test('TC_SESS_002: logout returns to login page with a logged-out message', async ({ pages, verify }) => {
    await pages.dashboardPage.logout();

    await verify.login.expectOnLoginPage();
    await verify.login.expectPageMessage(loginData.messages.loggedOut);
  });

  test('TC_SESS_003: after logout the dashboard cannot be opened again', async ({ pages, verify }) => {
    await pages.dashboardPage.logout();
    await verify.login.expectOnLoginPage();

    await pages.dashboardPage.open();
    await verify.login.expectOnLoginPage();
    await verify.login.expectPageMessage(loginData.messages.sessionRequired);
  });

  test('TC_SESS_004: browser Back button after logout does not show the dashboard', async ({ pages, verify }) => {
    await pages.dashboardPage.logout();
    await verify.login.expectOnLoginPage();

    await pages.loginPage.goBack(); // Back goes to /dashboard, but the server checks the session again
    await verify.login.expectOnLoginPage();
    await verify.login.expectPageMessage(loginData.messages.sessionRequired);
  });

  test('TC_SESS_005: session survives a page reload', async ({ pages, verify }) => {
    await pages.dashboardPage.reloadPage();

    await verify.dashboard.expectLoggedIn(users.validUser.fullName, loginData.dashboard.methodPassword, users.validUser.username);
  });

  test('TC_SESS_006: a second tab of the same browser shares the session', async ({ context, verify }) => {
    const secondTab = await context.newPage();
    const secondPages = new PageFactory(secondTab); // the factory also works for any extra page
    const secondVerify = new Assertions(secondTab);

    await secondPages.dashboardPage.open();
    await secondVerify.dashboard.expectLoggedIn(users.validUser.fullName, loginData.dashboard.methodPassword, users.validUser.username);
  });

  test('TC_SESS_007: a different browser context has no session (test isolation)', async ({ browser, baseURL }) => {
    // baseURL is a built-in fixture: the value from playwright.config.ts. New contexts do not inherit it automatically.
    const otherContext = await browser.newContext({ baseURL });
    const otherPage = await otherContext.newPage();
    const otherPages = new PageFactory(otherPage);
    const otherVerify = new Assertions(otherPage);

    await otherPages.dashboardPage.open();
    await otherVerify.login.expectOnLoginPage();
    await otherContext.close();
  });

  test('TC_SESS_008: session API says 401 after logout', async ({ pages, page }) => {
    const before = await page.request.get('/api/me');
    expect(before.status()).toBe(200);

    await pages.dashboardPage.logout();
    await pages.loginPage.locators.heading.waitFor(); // wait until the logout redirect has finished

    const after = await page.request.get('/api/me');
    expect(after.status()).toBe(401);
  });
});

test.describe('Navigation between login pages', () => {
  test.beforeEach(async ({ pages }) => {
    await pages.loginPage.open();
  });

  test('TC_NAV_001: "Log in with phone OTP" link opens the OTP login page', async ({ pages, verify }) => {
    await pages.loginPage.goToOtpLogin();
    await verify.otp.expectOnOtpLoginPage();
  });

  test('TC_NAV_002: "Log in with password" link goes back to the password login page', async ({ pages, verify }) => {
    await pages.loginPage.goToOtpLogin();
    await verify.otp.expectOnOtpLoginPage();

    await pages.otpLoginPage.goToPasswordLogin();
    await verify.login.expectOnLoginPage();
  });
});
