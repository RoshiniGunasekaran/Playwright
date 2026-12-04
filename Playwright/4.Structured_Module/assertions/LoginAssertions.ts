import { BrowserContext, Page, expect } from '@playwright/test';
import { loginLocators } from '../locators/LoginLocators';
import { loginData } from '../utils/application/appData';

// All expect() checks for the password login page. Page classes only act; this class only checks.
export class LoginAssertions {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = loginLocators(page);
  }

  // The login page can have "?reason=..." after the path, so the URL check allows it.
  async expectOnLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${loginData.paths.login}(\\?.*)?$`));
    await expect(this.page).toHaveTitle(loginData.titles.login);
    await expect(this.locators.heading).toBeVisible();
  }

  async expectLoginFormReady(): Promise<void> {
    for (const field of [this.locators.usernameInput, this.locators.passwordInput]) {
      await expect(field).toBeVisible();
      await expect(field).toBeEnabled();
      await expect(field).toBeEmpty();
    }
    await expect(this.locators.loginButton).toBeEnabled();
    await expect(this.locators.rememberMeCheckbox).not.toBeChecked();
    await expect(this.locators.errorMessage).toBeHidden(); // no error before the first attempt
  }

  async expectErrorMessage(message: string): Promise<void> {
    await expect(this.locators.errorMessage).toBeVisible();
    await expect(this.locators.errorMessage).toHaveText(message);
  }

  // The page message is the info text after a redirect ("Please log in..." / "You have been logged out").
  async expectPageMessage(message: string): Promise<void> {
    await expect(this.locators.pageMessage).toBeVisible();
    await expect(this.locators.pageMessage).toHaveText(message);
  }

  async expectPasswordMasked(): Promise<void> {
    await expect(this.locators.passwordInput).toHaveAttribute('type', 'password');
    await expect(this.locators.togglePasswordButton).toHaveText('Show');
    await expect(this.locators.togglePasswordButton).toHaveAttribute('aria-pressed', 'false');
  }

  async expectPasswordVisible(): Promise<void> {
    await expect(this.locators.passwordInput).toHaveAttribute('type', 'text');
    await expect(this.locators.togglePasswordButton).toHaveText('Hide');
    await expect(this.locators.togglePasswordButton).toHaveAttribute('aria-pressed', 'true');
  }

  async expectPasswordValue(value: string): Promise<void> {
    await expect(this.locators.passwordInput).toHaveValue(value);
  }

  async expectRememberMeChecked(checked: boolean): Promise<void> {
    if (checked) {
      await expect(this.locators.rememberMeCheckbox).toBeChecked();
    } else {
      await expect(this.locators.rememberMeCheckbox).not.toBeChecked();
    }
  }

  // Remember me ON  -> the session cookie has an expiry date about 7 days away.
  // Remember me OFF -> a "session cookie": Playwright shows its expires as -1 (deleted when the browser closes).
  async expectSessionCookie(context: BrowserContext, persistent: boolean): Promise<void> {
    const cookies = await context.cookies();
    const sessionCookie = cookies.find((cookie) => cookie.name === loginData.session.cookieName);
    expect(sessionCookie, 'the session cookie must exist after login').toBeDefined();

    if (!persistent) {
      expect(sessionCookie!.expires).toBe(-1);
      return;
    }
    // "!" tells TypeScript: we already checked it is not undefined.
    const secondsPerDay = 24 * 60 * 60;
    const secondsFromNow = sessionCookie!.expires - Date.now() / 1000;
    const days = loginData.session.rememberMeDays;
    expect(secondsFromNow).toBeGreaterThan((days - 1) * secondsPerDay);
    expect(secondsFromNow).toBeLessThanOrEqual(days * secondsPerDay);
  }
}
