import { Locator, Page } from '@playwright/test';

/**
 * Generic Playwright helpers. Nothing in this file knows about SauceDemo.
 * Playwright auto-waits before click, fill and selectOption.
 */
export class CommonUtils {
  constructor(protected readonly page: Page) {}

  protected async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  protected async click(selector: string): Promise<void> {
    await this.page.locator(selector).click();
  }

  protected async fill(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).fill(value);
  }

  protected async selectOption(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).selectOption(value);
  }

  /** Returns a locator for assertions. Assertions on it retry automatically. */
  protected locate(selector: string): Locator {
    return this.page.locator(selector);
  }

  protected async waitForVisible(selector: string): Promise<void> {
    await this.page.locator(selector).waitFor({ state: 'visible' });
  }

  protected async waitForPath(path: string): Promise<void> {
    await this.page.waitForURL((url) => url.pathname === path);
  }
}
