import { test } from '../../fixtures/baseTest';
import { users, loginData } from '../../utils/application/appData';
import { makeString } from '../../utils/common/randomData';

// Password login: page, valid login, and every invalid / boundary input.
test.describe('Password login', () => {
  // Runs before EVERY test in this block: the common set-up (open the login page).
  test.beforeEach(async ({ pages }) => {
    await pages.loginPage.open();
  });

  test('TC_LOGIN_001: login page loads with an empty, ready form', async ({ verify }) => {
    await verify.login.expectOnLoginPage();
    await verify.login.expectLoginFormReady();
  });

  test('TC_LOGIN_002: valid user logs in and is redirected to the dashboard', { tag: '@smoke' }, async ({ pages, verify }) => {
    await pages.loginPage.login(users.validUser.username, users.validUser.password);

    await verify.dashboard.expectLoggedIn(
      users.validUser.fullName,
      loginData.dashboard.methodPassword,
      users.validUser.username
    );
    await pages.dashboardPage.takeScreenshot('TC_LOGIN_002 dashboard after login'); // screenshot evidence
  });

  // Data-driven tests: ONE test body, one test for every row of login-data.json.
  // To add a new case you edit the JSON file only, not this code.
  for (const row of loginData.invalidLogins) {
    test(`${row.id}: ${row.name}`, async ({ pages, verify }) => {
      await pages.loginPage.login(row.username, row.password);

      await verify.login.expectErrorMessage(row.expectedMessage);
      await verify.login.expectOnLoginPage(); // still on the login page, not redirected
    });
  }

  test('TC_LOGIN_010: locked account cannot log in', async ({ pages, verify }) => {
    await pages.loginPage.login(users.lockedUser.username, users.lockedUser.password);

    await verify.login.expectErrorMessage(loginData.messages.accountLocked);
    await verify.login.expectOnLoginPage();
  });

  for (const row of loginData.usernameBoundaries) {
    test(`${row.id}: ${row.name}`, async ({ pages, verify }) => {
      await pages.loginPage.login(makeString(row.length), users.validUser.password);

      await verify.login.expectErrorMessage(row.expectedMessage);
      await verify.login.expectOnLoginPage();
    });
  }
});
