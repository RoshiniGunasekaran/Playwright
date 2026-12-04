import { Page, expect } from '@playwright/test';
import { dashboardLocators } from '../locators/DashboardLocators';
import { loginData } from '../utils/application/appData';

export class DashboardAssertions {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = dashboardLocators(page);
  }

  // Checks the URL, title and welcome text: proof that the redirect after login worked.
  async expectLoggedIn(fullName: string, method: string, identity: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${loginData.paths.dashboard}$`));
    await expect(this.page).toHaveTitle(loginData.titles.dashboard);
    await expect(this.locators.welcomeHeading).toHaveText(`${loginData.dashboard.welcomePrefix}${fullName}`);
    await expect(this.locators.loginMethod).toHaveText(method);
    await expect(this.locators.userIdentity).toHaveText(identity);
    await expect(this.locators.logoutButton).toBeEnabled();
  }
}
