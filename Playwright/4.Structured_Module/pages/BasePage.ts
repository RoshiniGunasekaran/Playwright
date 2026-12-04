import { Locator, Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { env } from '../config/env';
import { timestampForFileName } from '../utils/common/dateTime';

// BasePage holds the actions that EVERY page needs. LoginPage, OtpLoginPage and
// DashboardPage "extend" it, so they get all of these methods without rewriting them.
export class BasePage {
  // "protected readonly page" in the constructor is a TypeScript shortcut. It does two things:
  //   1) creates a property  this.page   2) fills it with the value that was passed in.
  // "protected" = this class and the classes that extend it can use it, tests cannot.
  constructor(protected readonly page: Page) {}

  // Opens a path of the app, for example '/login'. The domain comes from baseURL in the config.
  async open(urlPath: string): Promise<void> {
    await this.page.goto(urlPath);
  }

  async fillField(field: Locator, value: string): Promise<void> {
    await field.fill(value);
  }

  async clickElement(element: Locator): Promise<void> {
    await element.click();
  }

  async reloadPage(): Promise<void> {
    await this.page.reload();
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  // Takes a screenshot and returns the path of the saved file.
  // Example: takeScreenshot('login success') -> reports/screenshots/login-success_2026-11-24_10-30-15-123.png
  async takeScreenshot(name: string): Promise<string> {
    // Make the name safe for a file name: letters and digits stay, everything else becomes "-".
    const safeName = name.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');
    const filePath = path.join(env.screenshotDir, `${safeName}_${timestampForFileName()}.png`);

    try {
      fs.mkdirSync(env.screenshotDir, { recursive: true }); // create the folder if it is missing
      await this.page.screenshot({ path: filePath, fullPage: true });
    } catch (error) {
      throw new Error(`Could not save screenshot "${name}": ${(error as Error).message}`);
    }
    return filePath;
  }
}
