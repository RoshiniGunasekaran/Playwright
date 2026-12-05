
import { test } from '@base/customfixture';
import { routes } from '@constants/routes';

test.describe('Authentication - Login', () => {

  test('AUTH-007 Login with valid credentials', async ({ OpenApp }) => {
    const login = OpenApp.loginPage();

    await login.signInAsCustomer();
    await login.expectRedirectedAwayFromLogin();
    await login.expectLoggedIn();
  });

  test('AUTH-008 Login with invalid password', async ({ OpenApp }) => {
    const register = OpenApp.registerPage();

    await register.openRegisterPage();
    const email = await register.registerNewUser();
    await register.expectRedirectedToLogin();

    const login = OpenApp.loginPage();

    await login.waitUntilLoaded();
    await login.loginWithWrongPassword(email);
    await login.expectInvalidCredentialsError();
  });

  test('AUTH-009 Login with unregistered email', async ({ OpenApp }) => {
    const home = OpenApp.homePage();
    const login = OpenApp.loginPage();

    await home.openHome();
    await home.clickSignIn();
    await login.waitUntilLoaded();
    await login.loginWithInvalidCredentials();
    await login.expectInvalidCredentialsError();
  });

  test('AUTH-010 Login with empty fields', async ({ OpenApp }) => {
    const home = OpenApp.homePage();
    const login = OpenApp.loginPage();

    await home.openHome();
    await home.clickSignIn();
    await login.waitUntilLoaded();
    await login.loginWithEmptyFields();
    await login.expectValidationErrors();
  });

  test('AUTH-011 Logout', { annotation: {type: 'pending-validation', description: 'the signed-in menu and logout control are not captured in the screenshots', },},
    async ({ OpenApp }) => {
      const login = OpenApp.loginPage();

      await login.signInAsCustomer();
      await login.logout();
      await login.expectSignedOut();
    },
  );

  test( 'AUTH-012 Access protected page without login', { annotation: { type: 'pending-validation', description: 'session behaviour (expiry, refresh, protected routes) is not captured in the screenshots',      },},
    async ({ OpenApp }) => {
      const login = OpenApp.loginPage();

      await login.expectLoginRequiredAt(routes.account);
    },
  );

  test(
    'AUTH-013 Maintain login after refresh',
    {
      annotation: {
        type: 'pending-validation',
        description: 'session behaviour (expiry, refresh, protected routes) is not captured in the screenshots',
      },
    },
    async ({ OpenApp }) => {
      const login = OpenApp.loginPage();

      await login.signInAsCustomer();
      await login.expectLoggedIn();
      await login.reloadPage();
      await login.expectLoggedIn();
    },
  );

  test(
    'AUTH-014 Session expiration',
    {
      annotation: {
        type: 'pending-validation',
        description: 'session behaviour (expiry, refresh, protected routes) is not captured in the screenshots',
      },
    },
    async ({ OpenApp }) => {
      const login = OpenApp.loginPage();

      await login.signInAsCustomer();
      await login.expectLoggedIn();
      await login.expireSession();
      await login.expectLoginRequiredAt(routes.account);
    },
  );

  test(
    'AUTH-015 Password reset with valid email',
    {
      annotation: {
        type: 'pending-validation',
        description: 'password reset response is not captured in the screenshots',
      },
    },
    async ({ OpenApp }) => {
      const home = OpenApp.homePage();
      const login = OpenApp.loginPage();

      await home.openHome();
      await home.clickSignIn();
      await login.waitUntilLoaded();
      await login.openForgotPassword();
      await login.submitResetRequest();
      await login.expectResetResponseVisible();
    },
  );

  test(
    'AUTH-016 Password reset with invalid email',
    {
      annotation: {
        type: 'pending-validation',
        description: 'password reset response is not captured in the screenshots',
      },
    },
    async ({ OpenApp }) => {
      const home = OpenApp.homePage();
      const login = OpenApp.loginPage();

      await home.openHome();
      await home.clickSignIn();
      await login.waitUntilLoaded();
      await login.openForgotPassword();
      await login.submitInvalidResetRequest();
      await login.expectResetValidationOrResponse();
    },
  );

  test(
    'AUTH-017 Password reset with empty email',
    {
      annotation: {
        type: 'pending-validation',
        description: 'password reset response is not captured in the screenshots',
      },
    },
    async ({ OpenApp }) => {
      const home = OpenApp.homePage();
      const login = OpenApp.loginPage();

      await home.openHome();
      await home.clickSignIn();
      await login.waitUntilLoaded();
      await login.openForgotPassword();
      await login.submitEmptyResetRequest();
      await login.expectResetEmailError();
    },
  );

  test(
    'AUTH-018 Sign in with Google starts Google authentication',
    {
      annotation: {
        type: 'pending-validation',
        description: 'Google sign-in option is not captured in the screenshots as a testable control; new case outside the approved 105',
      },
    },
    async ({ OpenApp }) => {
      const home = OpenApp.homePage();
      const login = OpenApp.loginPage();

      await home.openHome();
      await home.clickSignIn();
      await login.waitUntilLoaded();
      await login.expectGoogleSignInVisible();
      await login.startGoogleSignIn();
    },
  );

});
