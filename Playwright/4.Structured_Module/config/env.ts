import * as dotenv from 'dotenv';
import * as path from 'path';

// Read the .env file (if it exists) and put its values into process.env.
dotenv.config({ quiet: true }); // quiet: do not print a log line on every run

// The port the sample app listens on.
const appPort = Number(process.env.APP_PORT) || 3000;

// Fail fast: in CI a missing secret is a configuration error, not something to hide behind a default.
function requireInCI(name: string, localDefault: string): string {
  const value = process.env[name];
  if (value) return value;
  if (process.env.CI) throw new Error(`${name} must be set in CI (add it as a CI secret/variable).`);
  return localDefault;
}

// All environment values live in this one object.
// "||" means: use the value from .env, and if it is empty use the default after it.
export const env = {
  appPort,
  baseUrl: process.env.BASE_URL || `http://localhost:${appPort}`,
  // Local default is only for a laptop. In CI the key must be supplied (see requireInCI below).
  testApiKey: requireInCI('TEST_API_KEY', 'local-test-key'),
  isCI: !!process.env.CI, // true only when a CI server (like GitHub Actions) sets CI
  // Screenshots taken by BasePage.takeScreenshot() are saved here.
  // (Not inside test-results, because Playwright empties that folder at every run.)
  screenshotDir: path.resolve(__dirname, '..', 'reports', 'screenshots'),
};
