
import path from 'path';
import dotenv from 'dotenv';
import { defineConfig, devices } from '@playwright/test';
import { timeouts } from './src/config/timeouts';

const envPath = path.resolve(__dirname, 'src/resource/localConfig.env');

const result = dotenv.config({ path: envPath });

if (result.error) {
    throw result.error;
}

console.log('BASE_URL:', process.env.BASE_URL);

export default defineConfig({
  testDir: './tests/testcase',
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
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});