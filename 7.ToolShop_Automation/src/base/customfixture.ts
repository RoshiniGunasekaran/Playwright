import { test as base, chromium, firefox, webkit, Browser, Page } from '@playwright/test';
import { PageObjectFactory } from '../ui/pages/PageObjectFactory';
import { routes } from '../constants/routes';
import testData from '@testdata/testdata.json';

/** Holds the browser for one test. */
type BrowserState = {
    browser?: Browser;
};

type CustomFixtures = {
    browserState: BrowserState;
    launchApp: () => Promise<Page>;
    closeApp: () => Promise<void>;
    OpenApp: PageObjectFactory;
    testData: typeof testData;
};

/** Maps the project's browser name to Playwright's launcher, so each project runs in its own browser. */
const browserLaunchers = { chromium, firefox, webkit };

/** Closes the browser safely. */
async function closeBrowser(state: BrowserState): Promise<void> {
    const current = state.browser;
    state.browser = undefined;

    if (current?.isConnected()) {
        await current.close();
    }
}

export const test = base.extend<CustomFixtures>({

    // Browser lifecycle
    // Each test gets its own browser.
    // eslint-disable-next-line no-empty-pattern
    browserState: async ({}, use) => {
        const state: BrowserState = {};

        await use(state);

        await closeBrowser(state);
    },

    // Launch the application in the browser of the current project and open the home page.
    launchApp: async ({ browserState, browserName }, use) => {

        await use(async () => {

            const baseUrl = process.env.BASE_URL;

            if (!baseUrl) {
                throw new Error(
                    'BASE_URL is not set. Check src/resource/localConfig.env.'
                );
            }

            if (browserState.browser) {
                throw new Error(
                    'Browser is already open. Call closeApp() first.'
                );
            }

            // browserName is chromium, firefox or webkit, as set in playwright.config.ts.
            browserState.browser = await browserLaunchers[browserName].launch({
                headless: base.info().project.use.headless
            });

            try {
                const context = await browserState.browser.newContext({ baseURL: baseUrl });
                const page = await context.newPage();

                // Start on the home page. Tests reach login through the Sign in link.
                const homeUrl = new URL(routes.home, baseUrl).toString();

                await page.goto(homeUrl);

                return page;

            } catch (error) {

                await closeBrowser(browserState);

                throw error;
            }
        });
    },

    // Close browser manually when required.
    closeApp: async ({ browserState }, use) => {
        await use(async () => {
            await closeBrowser(browserState);
        });
    },

    // Initialize Page Object Factory.
    OpenApp: async ({ launchApp }, use) => {

        const page = await launchApp();

        await use(new PageObjectFactory(page));
    },

    // Provide test data.
    // eslint-disable-next-line no-empty-pattern
    testData: async ({}, use) => {
        await use(testData);
    },

});

export { expect } from '@playwright/test';