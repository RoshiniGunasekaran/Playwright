import { defineConfig, devices } from '@playwright/test';
import { environmentConfig } from './src/config/environment.config';
import { timeouts } from './src/config/timeouts';

export default defineConfig({
  testDir: './test/testcase',
  fullyParallel: true,
  workers: 4,
  retries: 0,
  timeout: timeouts.test,
  expect: { timeout: timeouts.assertion },
  reporter: [
    ['list'],
    ['allure-playwright', { resultsDir: 'allure-results', detail: true, suiteTitle: true }],
  ],
  use: {
    baseURL: environmentConfig.baseUrl,
    headless: true,
    actionTimeout: timeouts.action,
    navigationTimeout: timeouts.navigation,
    // Screenshot only when a test fails. Playwright also attaches it to the Allure report.
    screenshot: 'only-on-failure',
    // Trace is still saved by the custom fixture for failed tests.
    trace: 'off',
    video: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});