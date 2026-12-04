import { test } from '../../fixtures/baseTest';
import { users, loginData } from '../../utils/application/appData';

// Optional login features of the sample app: show/hide password and Remember me.
test.describe('Password visibility', () => {
  test.beforeEach(async ({ pages }) => {
    await pages.loginPage.open();
  });

  test('TC_PWD_001: password is masked by default', async ({ pages, verify }) => {
    await pages.loginPage.enterPassword(users.validUser.password);
    await verify.login.expectPasswordMasked();
  });

  test('TC_PWD_002: Show / Hide button toggles the password and keeps the typed value', async ({ pages, verify }) => {
    await pages.loginPage.enterPassword(users.validUser.password);

    await pages.loginPage.togglePasswordVisibility();
    await verify.login.expectPasswordVisible();
    await verify.login.expectPasswordValue(users.validUser.password);

    await pages.loginPage.togglePasswordVisibility();
    await verify.login.expectPasswordMasked();
    await verify.login.expectPasswordValue(users.validUser.password);
  });
});

test.describe('Remember me', () => {
  test.beforeEach(async ({ pages }) => {
    await pages.loginPage.open();
  });

  test('TC_REM_001: Remember me is unchecked by default and can be changed', async ({ pages, verify }) => {
    await verify.login.expectRememberMeChecked(false);
    await pages.loginPage.setRememberMe(true);
    await verify.login.expectRememberMeChecked(true);
    await pages.loginPage.setRememberMe(false);
    await verify.login.expectRememberMeChecked(false);
  });

  test('TC_REM_002: login WITH Remember me creates a long-lived session cookie', async ({ pages, verify, context }) => {
    await pages.loginPage.login(users.validUser.username, users.validUser.password, true);

    await verify.dashboard.expectLoggedIn(users.validUser.fullName, loginData.dashboard.methodPassword, users.validUser.username);
    await verify.login.expectSessionCookie(context, true);
  });

  test('TC_REM_003: login WITHOUT Remember me creates a temporary session cookie', async ({ pages, verify, context }) => {
    await pages.loginPage.login(users.validUser.username, users.validUser.password, false);

    await verify.dashboard.expectLoggedIn(users.validUser.fullName, loginData.dashboard.methodPassword, users.validUser.username);
    await verify.login.expectSessionCookie(context, false);
  });
});
