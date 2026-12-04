// =====================================================================
// playwright.config.ts
// PURPOSE : The "control panel" of the framework. Playwright reads this
//           file first and decides WHERE tests are, WHICH browsers to
//           use, HOW MANY run at once, and WHAT evidence to save.
// =====================================================================
import { defineConfig, devices } from '@playwright/test';
import { ENV } from './src/config/env';

export default defineConfig({
  // Folder where Playwright looks for files ending in .spec.ts
  testDir: './tests',

  // Run test files AND tests inside a file in parallel.
  // This is only safe because every test is independent (own browser
  // context, own cart, no shared data).
  fullyParallel: true,

  // On CI, fail the build if someone forgot a "test.only" in the code.
  forbidOnly: !!process.env.CI,

  // No retries. A retry can HIDE a flaky test, and we want to see it.
  retries: 0,

  // Locally: Playwright picks a sensible number of workers.
  // On CI: start small (2), measure, then increase.
  workers: process.env.CI ? 2 : undefined,

  // Max time for ONE test, and max time for ONE expect() to keep retrying.
  timeout: 30_000,
  expect: { timeout: 7_000 },

  // Reports: "list" prints in the terminal, "html" makes a clickable report,
  // "junit" makes an XML file that CI tools understand.
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'reports/html-report' }],
    ['junit', { outputFile: 'reports/junit-results.xml' }],
  ],

  // Screenshots, videos and traces are saved here.
  outputDir: 'reports/test-artifacts',

  // Settings shared by EVERY test.
  use: {
    // Lets us write page.goto('/cart.html') instead of the full URL.
    baseURL: ENV.baseUrl,

    // SauceDemo marks elements with data-test="..." (not Playwright's
    // default data-testid). This line lets us use page.getByTestId('...').
    testIdAttribute: 'data-test',

    // Evidence for failures (guide step 09): keep it only when a test fails,
    // so passing runs stay fast and small.
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',

    actionTimeout: 10_000,
    navigationTimeout: 20_000,
  },

  // The three browsers you asked for. "npx playwright test" runs all three.
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
