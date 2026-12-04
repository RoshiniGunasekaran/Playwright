import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { loginLocators } from '../locators/LoginLocators';
import { loginData } from '../utils/application/appData';

// LoginPage = the ACTIONS a user can do on the password login page.
// It has no expect(): checking results is the job of assertions/LoginAssertions.ts.
export class LoginPage extends BasePage {
  // "readonly" = the value is set one time and never replaced.
  // Tests may read these locators when they need them (for example, to type an invalid value).
  readonly locators;

  constructor(page: Page) {
    super(page); // run the BasePage constructor first
    this.locators = loginLocators(page);
  }

  async open(): Promise<void> {
    await super.open(loginData.paths.login);
  }

  async enterUsername(username: string): Promise<void> {
    await this.fillField(this.locators.usernameInput, username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.fillField(this.locators.passwordInput, password);
  }

  // Ticks or unticks "Remember me". setChecked does nothing if it already has the wanted state.
  async setRememberMe(checked: boolean): Promise<void> {
    await this.locators.rememberMeCheckbox.setChecked(checked);
  }

  async togglePasswordVisibility(): Promise<void> {
    await this.clickElement(this.locators.togglePasswordButton);
  }

  async clickLoginButton(): Promise<void> {
    await this.clickElement(this.locators.loginButton);
  }

  // The complete login flow. An empty string means "leave this field empty".
  async login(username: string, password: string, rememberMe: boolean = false): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.setRememberMe(rememberMe);
    await this.clickLoginButton();
  }

  async goToOtpLogin(): Promise<void> {
    await this.clickElement(this.locators.otpLoginLink);
  }
}
