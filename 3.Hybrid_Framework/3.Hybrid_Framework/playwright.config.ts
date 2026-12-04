import { defineConfig, devices } from '@playwright/test';
import { baseUrl, authFile } from './config/environment';

export default defineConfig({
  testDir: './tests',

  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI if test.only is left in the code */
  forbidOnly: !!process.env.CI,

  /* Retry only on CI */
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  /* Show result in the terminal and also make the html report */
  reporter: [['list'], ['html', { open: 'never' }]],

  /* Max time for one test, and for one expect */
  timeout: 30 * 1000,
  expect: { timeout: 5 * 1000 },

  use: {
    // Because of baseURL we can write page.goto('/') and not the full link
    baseURL: baseUrl,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    // Step 1: this project runs first. It logs in one time and saves the session.
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },

    // Step 2: the real tests. They start already logged in (storageState)
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: authFile },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: authFile },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: authFile },
      dependencies: ['setup'],
    },
  ],
});
