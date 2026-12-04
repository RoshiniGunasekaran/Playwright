// =====================================================================
// src/pages/LoginPage.ts
// PURPOSE : What a user can DO on the login page. Selectors are in
//           src/locators/LoginPageLocators.ts.
//
// RULE: a page object contains NO expect() checks. The test decides what
//       to verify; the page object only knows how to click and type.
// =====================================================================
import { Page } from '@playwright/test';
import { LoginPageLocators } from '../locators';

export class LoginPage {
  readonly locators: LoginPageLocators;

  constructor(readonly page: Page) {
    this.locators = new LoginPageLocators(page);
  }

  // Open the login page. '/' is added to the baseURL from the config.
  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async enterUsername(username: string): Promise<void> {
    await this.locators.usernameInput.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.locators.passwordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.locators.loginButton.click();
  }

  // A shortcut that does the three steps above in order.
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.submit();
  }
}
