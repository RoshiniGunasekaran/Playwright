import { Page, test } from '@playwright/test';

export interface StepOptions {
  /** Set to false to skip the PASS screenshot for fast or read-only steps. */
  screenshot?: boolean;
  /** Set to true to skip screenshots entirely (e.g. sensitive values). */
  sensitive?: boolean;
}

export class BasePage {
  constructor(protected readonly page: Page) {}

  /**
   * Runs the action as a named Playwright/Allure step and records PASS or FAIL.
   * The original error is always rethrown. Screenshots are skipped when `sensitive` is true.
   */
  protected async stepWithScreenshot(
    stepName: string,
    action: () => Promise<void>,
    options: StepOptions = {}
  ): Promise<void> {
    const captureEnabled = options.screenshot !== false && !options.sensitive;

    await test.step(stepName, async () => {
      try {
        await action();
      } catch (error) {
        if (captureEnabled) {
          await this.attachScreenshot(stepName, 'FAIL');
        } else {
          await this.attachText(stepName, 'FAIL');
        }
        throw error;
      }

      if (captureEnabled) {
        await this.attachScreenshot(stepName, 'PASS');
      } else {
        await this.attachText(stepName, 'PASS');
      }
    });
  }

  /** Captures a viewport screenshot and attaches it. Failures are reported in the test, not swallowed. */
  protected async attachScreenshot(stepName: string, status: 'PASS' | 'FAIL'): Promise<void> {
    try {
      const body = await this.page.screenshot();
      await test.info().attach(`${status} - ${stepName}`, { body, contentType: 'image/png' });
    } catch (shotError) {
      await this.attachText(stepName, status, `Screenshot failed: ${String(shotError)}`);
    }
  }

  /** Records a text-only note, used when screenshots are skipped or unavailable. */
  protected async attachText(stepName: string, status: 'PASS' | 'FAIL', note?: string): Promise<void> {
    const body = Buffer.from(
      [`${status} - ${stepName}`, note ?? 'Screenshot skipped.'].join('\n'),
      'utf-8'
    );
    await test.info().attach(`${status} - ${stepName}`, { body, contentType: 'text/plain' });
  }
}
