import path from 'path';
import dotenv from 'dotenv';
import { defineConfig, devices } from '@playwright/test';
import { timeouts } from './src/config/timeouts';

// Load BASE_URL and other settings from the env file.
dotenv.config({ path: path.resolve(__dirname, 'src/resource/localConfig.env') });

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
    headless: true,
    actionTimeout: timeouts.action,
    navigationTimeout: timeouts.navigation,
    video: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});