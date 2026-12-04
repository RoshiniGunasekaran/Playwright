import { Page, TestInfo } from '@playwright/test';

/**
 * Standalone base class with one job: taking screenshots.
 * The custom fixture calls it when a test fails.
 */
export class BasePage {
  constructor(protected readonly page: Page) {}

  async takeScreenshot(name: string, testInfo?: TestInfo): Promise<Buffer> {
    const body = await this.page.screenshot({ fullPage: true });
    if (testInfo) {
      await testInfo.attach(name, { body, contentType: 'image/png' });
    }
    return body;
  }
}
