import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

export default defineConfig({
  // Where Playwright looks for test files.
  testDir: './tests',

  // Tests inside a file may run at the same time. Each test uses its own data,
  // so they do not disturb each other (this is "test isolation").
  fullyParallel: true,

  // On a CI server, fail the run if someone forgot a test.only in the code.
  forbidOnly: env.isCI,

  // Local: no retries, so a flaky test is felt immediately.
  // CI: one retry, but it is never silent. A test that passes only on retry is reported as
  // "flaky" in the summary and its trace is kept, so the flakiness is visible and can be fixed.
  retries: env.isCI ? 1 : 0,

  // CI machines are small and shared: a fixed worker count gives predictable timing.
  workers: env.isCI ? 2 : undefined,

  timeout: 30 * 1000,          // one test may take up to 30 seconds
  expect: { timeout: 5 * 1000 }, // expect() waits up to 5 seconds

  // Everything Playwright creates goes inside the "reports" folder.
  outputDir: 'reports/test-results',
  reporter: [
    ['list'],                                                    // live result in the terminal
    ['html', { outputFolder: 'reports/html', open: 'never' }],   // HTML report
    ['json', { outputFile: 'reports/results.json' }],            // used by "npm run cases"
  ],

  use: {
    baseURL: env.baseUrl,
    headless: true,                  // "--headed" on the command line overrides this
    screenshot: 'only-on-failure',   // automatic screenshot when a test fails
    trace: env.isCI ? 'on-first-retry' : 'retain-on-failure', // CI: trace only when a retry happens
    video: 'retain-on-failure',      // keep the video only for failed tests
  },

  // The same tests run in three browsers.
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],

  // Playwright starts our sample app before the tests and stops it after.
  // If the app is already running, it is reused.
  webServer: {
    command: 'npm run app',
    // The app's test tools are fail-closed, so the test run switches them on explicitly.
    env: { TEST_MODE: 'true', TEST_API_KEY: env.testApiKey, APP_PORT: String(env.appPort) },
    url: env.baseUrl,
    reuseExistingServer: !env.isCI,
    timeout: 30 * 1000,
  },
});
