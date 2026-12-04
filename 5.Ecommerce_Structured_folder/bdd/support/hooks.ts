// =====================================================================
// bdd/support/hooks.ts
// PURPOSE : Code that runs automatically around the scenarios:
//   BeforeAll -> once, before everything   : start the browser
//   Before    -> before EACH scenario      : fresh context (own cart, own login)
//   After     -> after EACH scenario       : screenshot if failed, then close
//   AfterAll  -> once, at the very end     : close the browser
//
// CHOOSE THE BROWSER:   BROWSER=firefox npm run cucumber   (default chromium)
// WATCH THE BROWSER:    HEADLESS=false npm run cucumber
// =====================================================================
import { BeforeAll, AfterAll, Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit, selectors, expect, Browser } from '@playwright/test';
import { ENV } from '../../src/config/env';
import { log } from '../../src/utils/logger';
import { CustomWorld } from './world';

// One scenario may take a while, so allow 60 seconds per step.
setDefaultTimeout(60_000);

// Same wait time that expect() uses in the Playwright tests.
expect.configure({ timeout: 7_000 });

let browser: Browser;

BeforeAll(async function () {
  // SauceDemo uses data-test="..." so getByTestId must look at that attribute.
  selectors.setTestIdAttribute('data-test');

  const browserName = process.env.BROWSER ?? 'chromium';
  const launchers = { chromium, firefox, webkit } as const;
  if (!(browserName in launchers)) {
    throw new Error(`BROWSER must be chromium, firefox or webkit (got "${browserName}")`);
  }

  const headless = process.env.HEADLESS !== 'false';
  browser = await launchers[browserName as keyof typeof launchers].launch({ headless });
  log.info(`Cucumber browser started: ${browserName} (headless=${headless})`);
});

Before(async function (this: CustomWorld, scenario) {
  log.info(`SCENARIO START  ${scenario.pickle.name}`);
  // A new context = a brand-new "private window": empty cart, not logged in.
  this.context = await browser.newContext({ baseURL: ENV.baseUrl });
  this.context.setDefaultTimeout(10_000);
  this.context.setDefaultNavigationTimeout(20_000);
  const page = await this.context.newPage();
  this.createPageObjects(page);
  this.addedProductNames = [];
});

After(async function (this: CustomWorld, scenario) {
  // On failure, attach a screenshot so it shows inside the HTML report.
  if (scenario.result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    this.attach(screenshot, 'image/png');
  }
  log.info(`SCENARIO END    ${scenario.pickle.name}  ->  ${scenario.result?.status}`);
  await this.context.close();
});

AfterAll(async function () {
  await browser.close();
});
