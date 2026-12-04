import { Locator } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { locators } from '@locators/locators';
import { routes } from '@constants/routes';

export class LoginPage extends ApplicationUtils {
  async open(): Promise<void> {
    await this.goto(routes.login);
  }

  async waitUntilLoaded(): Promise<void> {
    await this.waitForPath(routes.login);
    await this.waitForVisible(locators.login.loginButton);
  }

  async typePassword(password: string): Promise<void> {
    await this.fill(locators.login.passwordInput, password);
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.fill(locators.login.usernameInput, username);
    await this.fill(locators.login.passwordInput, password);
    await this.click(locators.login.loginButton);
  }

  /** Used to test that a protected page redirects a logged-out user. */
  async openProductsDirectly(): Promise<void> {
    await this.goto(routes.inventory);
  }

  loginButtonLocator(): Locator {
    return this.locate(locators.login.loginButton);
  }

  passwordInputLocator(): Locator {
    return this.locate(locators.login.passwordInput);
  }
}
