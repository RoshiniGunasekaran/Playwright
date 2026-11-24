import * as dotenv from 'dotenv';
import * as path from 'path';

// Read the .env file (if it exists) and put its values into process.env.
dotenv.config({ quiet: true }); // quiet: do not print a log line on every run

// The port the sample app listens on.
const appPort = Number(process.env.APP_PORT) || 3000;

// All environment values live in this one object.
// "||" means: use the value from .env, and if it is empty use the default after it.
export const env = {
  appPort,
  baseUrl: process.env.BASE_URL || `http://localhost:${appPort}`,
  testApiKey: process.env.TEST_API_KEY || 'local-test-key',
  isCI: !!process.env.CI, // true only when a CI server (like GitHub Actions) sets CI
  // Screenshots taken by BasePage.takeScreenshot() are saved here.
  // (Not inside test-results, because Playwright empties that folder at every run.)
  screenshotDir: path.resolve(__dirname, '..', 'reports', 'screenshots'),
};
