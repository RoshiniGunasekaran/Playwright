
import { test as base, expect, devices, BrowserContext, TestInfo } from '@playwright/test';
import { createPages, Pages } from '@pages/pagefactory';
import { testData as testDataSource, formatPrice } from '@testdata/testdata.loader';
import { loginCredentials, userTypes, UserRole } from '@constants/usertypes';
import { messages } from '@constants/messages';
import { sortOptions } from '@constants/sortoptions';
import { environmentConfig } from '@config/environment.config';

type AppSession = {
  context?: BrowserContext;
  pages?: Pages;
  closed: boolean;
};

type Fixtures = {
  appSession: AppSession;
  launchApp: () => Promise<Pages>;
  loginAs: (role: UserRole) => Promise<void>;
  closeApp: () => Promise<void>;
  testData: typeof testDataSource;
};

// Closes the session and saves the trace if the test fails.
async function closeSession(session: AppSession, testInfo: TestInfo): Promise<void> {
  if (session.closed || !session.context) {
    session.closed = true;
    return;
  }

  session.closed = true;

  if (testInfo.status !== testInfo.expectedStatus) {
    const tracePath = testInfo.outputPath('trace.zip');
    await session.context.tracing.stop({ path: tracePath });
    await testInfo.attach('trace', { path: tracePath, contentType: 'application/zip' });
  } else {
    await session.context.tracing.stop();
  }

  await session.context.close();
}

// Manages the application lifecycle for each test.
export const test = base.extend<Fixtures>({
  // Creates a session and closes it after the test.
  // eslint-disable-next-line no-empty-pattern
  appSession: async ({}, use, testInfo) => {
    const session: AppSession = { closed: false };
    await use(session);
    await closeSession(session, testInfo);
  },

  // Opens the browser and login page.
  launchApp: async ({ appSession, browser }, use) => {
    await use(async () => {
      if (appSession.context) throw new Error('launchApp() was already called in this test.');

      appSession.context = await browser.newContext({ ...devices['Desktop Chrome'], baseURL: environmentConfig.baseUrl,});

      await appSession.context.tracing.start({ screenshots: true, snapshots: true });

      const page = await appSession.context.newPage();
      appSession.pages = createPages(page);
      await appSession.pages.loginPage.open();

      return appSession.pages;
    });
  },

  // Logs in using the selected role.
  loginAs: async ({ appSession }, use) => {
    await use(async (role: UserRole) => {
      if (!appSession.pages) throw new Error('Call launchApp() before loginAs().');
      await appSession.pages.loginPage.signIn(userTypes[role], loginCredentials.password);
    });
  },

  // Closes the application when called from a test.
  closeApp: async ({ appSession }, use, testInfo) => {
    await use(() => closeSession(appSession, testInfo));
  },

  // Provides test data.
  // eslint-disable-next-line no-empty-pattern
  testData: async ({}, use) => {
    await use(testDataSource);
  },
});

// Exports for test files.
export { expect, messages, userTypes, loginCredentials, sortOptions, formatPrice };
export type { UserRole, Pages };
