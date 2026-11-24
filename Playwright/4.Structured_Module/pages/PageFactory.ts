import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { OtpLoginPage } from './OtpLoginPage';
import { DashboardPage } from './DashboardPage';

// The Page Object Factory: ONE place that creates every page object.
// A test asks the factory (pages.loginPage) instead of writing  new LoginPage(page)  again and again.
// A new page file is added here once, and every test can use it.
export class PageFactory {
  readonly loginPage: LoginPage;
  readonly otpLoginPage: OtpLoginPage;
  readonly dashboardPage: DashboardPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
    this.otpLoginPage = new OtpLoginPage(page);
    this.dashboardPage = new DashboardPage(page);
  }
}
