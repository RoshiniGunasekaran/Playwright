import { Locator } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { locators } from '@locators/locators';
import { routes } from '@constants/routes';
import { messages } from '@constants/messages';
import { UserData } from '@testdata/userdata';
import { testData } from '@testdata/testdata';

export class LoginPage extends ApplicationUtils {
  async waitUntilLoaded(): Promise<void> {
    await this.waitForPath(routes.login);
    await this.waitForVisible(locators.loginButton, 'login button');
  }

  async loginAsStandardUser(): Promise<void> {
    await this.signIn(UserData.standardUser, UserData.password);
  }

  async loginAsProblemUser(): Promise<void> {
    await this.signIn(UserData.problemUser, UserData.password);
  }

  async loginAsPerformanceGlitchUser(): Promise<void> {
    await this.signIn(UserData.performanceGlitchUser, UserData.password);
  }

  async loginAsErrorUser(): Promise<void> {
    await this.signIn(UserData.errorUser, UserData.password);
  }

  async loginAsVisualUser(): Promise<void> {
    await this.signIn(UserData.visualUser, UserData.password);
  }

  async loginAsLockedOutUser(): Promise<void> {
    await this.signIn(UserData.lockedOutUser, UserData.password);
  }

  async loginWithWrongPassword(): Promise<void> {
    await this.signIn(UserData.standardUser, testData.login.invalidPassword);
  }

  async submitEmptyUsername(): Promise<void> {
    await this.signIn(testData.login.emptyUsername, UserData.password);
  }

  async submitEmptyPassword(): Promise<void> {
    await this.signIn(UserData.standardUser, testData.login.emptyPassword);
  }

  async typePasswordMasked(): Promise<void> {
    await this.fill(locators.passwordInput, UserData.password, 'password', { sensitive: true });
  }

  async openProductsDirectly(): Promise<void> {
    await this.goto(routes.inventory);
  }

  private async signIn(username: string, password: string): Promise<void> {
    await this.fill(locators.usernameInput, username, 'username', { sensitive: true });
    await this.fill(locators.passwordInput, password, 'password', { sensitive: true });
    await this.click(locators.loginButton, 'login button');
  }

  errorMessageLocator(): Locator {
    return this.locate(locators.errorMessage);
  }

  lockedOutMessage(): string {
    return messages.login.lockedOut;
  }

  invalidCredentialsMessage(): string {
    return messages.login.invalidCredentials;
  }

  usernameRequiredMessage(): string {
    return messages.login.usernameRequired;
  }

  passwordRequiredMessage(): string {
    return messages.login.passwordRequired;
  }

  loginButtonLocator(): Locator {
    return this.locate(locators.loginButton);
  }

  passwordInputLocator(): Locator {
    return this.locate(locators.passwordInput);
  }
}