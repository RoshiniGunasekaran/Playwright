
import { expect } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { createLogger } from '../utils/logger';
import { Locators } from '@locators/locators';
import { routes } from '@constants/routes';
import { messages } from '@constants/messages';
import { UserData } from '@testdata/userdata';
import testData from '../testdata/testdata.json';

const log = createLogger('LoginPage');

export class LoginPage extends ApplicationUtils {

  async waitUntilLoaded(): Promise<void> {
    log.info('Waiting for login page');

    await this.waitForUrlContains(routes.login, 'login page');
    await this.page.waitForLoadState('domcontentloaded');

    await expect(this.locateByPlaceholder('Your email')).toBeVisible({ timeout: 30000 });
    await expect(this.locateByPlaceholder('Your password')).toBeVisible({ timeout: 30000 });
    await expect(this.locateByRole('button', 'Login')).toBeVisible({ timeout: 30000 });
  }

  // Customer login
  async loginWithValidCredentials(): Promise<void> {
    log.info(`Signing in with valid customer ${UserData.customerEmail}`);
    await this.signIn(UserData.customerEmail, UserData.customerPassword);
  }

  // Invalid login
  async loginWithInvalidCredentials(): Promise<void> {
    log.info('Signing in with invalid account');
    await this.signIn(
      testData.login.invalidEmail,
      testData.login.invalidPassword
    );
  }

  // Empty login
  async loginWithEmptyFields(): Promise<void> {
    log.info('Submitting login form with empty fields');
    await this.signIn(
      testData.login.emptyEmail,
      testData.login.emptyPassword
    );
  }

  // Incorrect password
  async loginWithWrongPassword(email: string = UserData.customerEmail): Promise<void> {
    log.info(`Signing in with email ${email} and wrong password`);
    await this.signIn(email, UserData.invalidPassword);
  }

  private async signIn(email: string, password: string): Promise<void> {
    await this.fillByPlaceholder('Your email', email, 'email', { sensitive: true });
    await this.fillByPlaceholder('Your password', password, 'password', { sensitive: true });
    await this.clickByRole('button', 'Login', 'login button');
  }

  async expectRedirectedAwayFromLogin(): Promise<void> {
    log.info('Verifying user left the login page');
    await expect(this.page).not.toHaveURL(/auth\/login/);
  }

  async expectInvalidCredentialsError(): Promise<void> {
    log.info('Verifying invalid credentials error');
    await this.assertText(
      Locators.loginError,
      messages.login.invalidCredentials,
      'login error'
    );
  }

  async expectValidationErrors(): Promise<void> {
    log.info('Verifying validation errors for email and password');
    await this.assertCountGreaterThan(
      Locators.fieldError,
      1,
      'validation errors for email and password'
    );
  }

  async signInAsCustomer(): Promise<void> {
    await this.goto(routes.login, 'login page');
    await this.waitUntilLoaded();
    await this.loginWithValidCredentials();
  }

  async signInWith(email: string, password: string): Promise<void> {
    log.info('Signing in with supplied credentials');
    await this.goto(routes.login, 'login page');
    await this.waitUntilLoaded();
    await this.signIn(email, password);
  }

  async expectLoggedIn(): Promise<void> {
    log.info('Verifying user menu is shown');
    await this.assertVisible(Locators.userMenu, 'user menu');
  }

  async logout(): Promise<void> {
    log.info('Logging out');
    await this.click(Locators.userMenu, 'user menu');
    await this.click(Locators.logout, 'logout');
  }

  async expectSignedOut(): Promise<void> {
    await this.assertVisible(Locators.signIn, 'sign in link');
  }

  async expectLoginRequiredAt(route: string): Promise<void> {
    log.info(`Opening protected route ${route} while signed out`);
    await this.goto(route, 'protected page');
    await this.waitUntilLoaded();
  }

  async expireSession(): Promise<void> {
    log.info('Expiring session');
    await this.page.context().clearCookies();
  }

  async reloadPage(): Promise<void> {
    await this.reload('page');
  }

  async openForgotPassword(): Promise<void> {
    log.info('Opening forgot password form');
    await this.click(Locators.forgotPasswordLink, 'forgot password link');
  }

  async submitResetRequest(email: string = UserData.customerEmail): Promise<void> {
    log.info('Submitting password reset request');
    await this.fill(Locators.loginEmail, email, 'email', { sensitive: true });
    await this.click(Locators.resetPasswordButton, 'reset button');
  }

  async expectResetResponseVisible(): Promise<void> {
    await this.assertVisible(Locators.alert, 'password reset response');
  }

  async expectResetValidationOrResponse(): Promise<void> {
    const shown =
      (await this.isVisible(Locators.fieldError, 'validation error')) ||
      (await this.isVisible(Locators.alert, 'response message'));

    expect(shown, 'validation or response message shown').toBe(true);
  }

  async expectResetEmailError(): Promise<void> {
    await this.assertCountGreaterThan(
      Locators.fieldError,
      0,
      'email validation error'
    );
  }

  async expectGoogleSignInVisible(): Promise<void> {
    log.info('Verifying Google sign-in option');
    await this.assertVisible(Locators.googleSignIn, 'Google sign-in');
  }

  async startGoogleSignIn(): Promise<void> {
    log.info('Starting Google sign-in');

    const popupPromise = this.page
      .waitForEvent('popup', { timeout: 15000 })
      .catch(() => null);

    await this.click(Locators.googleSignIn, 'Google sign-in');

    const popup = await popupPromise;
    const target = popup ?? this.page;

    await target.waitForURL(/accounts\.google\.com/, { timeout: 30000 });
  }

  async expectLoginRejected(): Promise<void> {
    await this.assertVisible(Locators.loginError, 'login error');
  }

  async submitInvalidResetRequest(): Promise<void> {
  await this.submitResetRequest(testData.passwordReset.invalidEmail);
}

async submitEmptyResetRequest(): Promise<void> {
  await this.submitResetRequest('');
}

}
