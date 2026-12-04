import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { dashboardLocators } from '../locators/DashboardLocators';
import { loginData } from '../utils/application/appData';

// DashboardPage = the page a user sees after a successful login.
export class DashboardPage extends BasePage {
  readonly locators;

  constructor(page: Page) {
    super(page);
    this.locators = dashboardLocators(page);
  }

  async open(): Promise<void> {
    await super.open(loginData.paths.dashboard);
  }

  async logout(): Promise<void> {
    await this.clickElement(this.locators.logoutButton);
  }
}
