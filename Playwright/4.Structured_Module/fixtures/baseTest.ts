 mimport { test as base } from '@playwright/test';
import { PageFactory } from '../pages/PageFactory';
import { Assertions } from '../assertions/Assertions';
import { randomPhoneNumber } from '../utils/common/randomData';

// A "fixture" is something Playwright prepares for a test and hands it over by name.
// The built-in ones are page, context, request. Here we add three of our own.
type FrameworkFixtures = {
  pages: PageFactory;     // creates the page objects for the current browser page
  verify: Assertions;     // the assertion classes for the current browser page
  otpPhone: string;       // a new random phone number, different for every test
};

// base.extend<...>() = "take Playwright's test and add our fixtures to it".
export const test = base.extend<FrameworkFixtures>({
  // Each fixture receives the fixtures it needs ({ page }) and a function "use".
  // Code before use() is the SET-UP. Whatever is passed to use() is what the test receives.
  // Code after use() would be the CLEAN-UP (we do not need any).
  pages: async ({ page }, use) => {
    await use(new PageFactory(page));
  },

  verify: async ({ page }, use) => {
    await use(new Assertions(page));
  },

  // Playwright requires the first argument to be an object pattern, so we write {} (we need nothing).
  // eslint-disable-next-line no-empty-pattern -- Playwright demands an object pattern as first argument
  otpPhone: async ({}, use) => {
    await use(randomPhoneNumber());
  },
});

// Tests import both from this one file:  import { test, expect } from '../../fixtures/baseTest';
export { expect } from '@playwright/test';
