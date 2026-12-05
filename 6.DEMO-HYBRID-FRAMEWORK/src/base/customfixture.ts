import { test as base, chromium, Browser, Page } from '@playwright/test';
import { PageObjectFactory } from '../ui/pages/PageObjectFactory';
import { routes } from '../constants/routes';
import { testData } from '../ui/testdata/testdata';

/** Holds the browser for one test. Each test gets its own. */
type BrowserState = { browser?: Browser };

type CustomFixtures = {
  browserState: BrowserState;
  launchApp: () => Promise<Page>;
  closeApp: () => Promise<void>;
  OpenApp: PageObjectFactory;
  testData: typeof testData;
};

async function closeBrowser(state: BrowserState): Promise<void> {
  const current = state.browser;
  state.browser = undefined;

  if (current?.isConnected()) {
    await current.close();
  }
}

export const test = base.extend<CustomFixtures>({
  // Created per test. Its teardown closes the browser, whether the test passed or failed.
  // eslint-disable-next-line no-empty-pattern
  browserState: async ({}, use) => {
    const state: BrowserState = {};
    await use(state);
    await closeBrowser(state);
  },

  launchApp: async ({ browserState }, use) => {
    await use(async () => {
      const baseUrl = process.env.BASE_URL;
      if (!baseUrl) {
        throw new Error('BASE_URL is not set. Check src/resource/localConfig.env.');
      }
      if (browserState.browser) {
        throw new Error('A browser is already open in this test. Call closeApp() first.');
      }

      // headless comes from playwright.config.ts (use.headless).
      browserState.browser = await chromium.launch({ headless: base.info().project.use.headless });

      try {
        const context = await browserState.browser.newContext({ baseURL: baseUrl });
        const page = await context.newPage();
        await page.goto(routes.login);
        return page;
      } catch (error) {
        await closeBrowser(browserState); // setup failed: close the browser, then report the original error
        throw error;
      }
    });
  },

  // Manual close from a test. Pages from that browser can't be used afterwards.
  closeApp: async ({ browserState }, use) => {
    await use(() => closeBrowser(browserState));
  },

  OpenApp: async ({ launchApp }, use) => {
    const page = await launchApp();
    await use(new PageObjectFactory(page));
  },

  // eslint-disable-next-line no-empty-pattern
  testData: async ({}, use) => {
    await use(testData);
  },
});

export { expect } from '@playwright/test';