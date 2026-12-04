# How to explain this project to your tutor (step by step)

Total time: about 20 to 25 minutes. Keep your editor open and move through the
files in this order. Each step has: **open**, **say**, **show**.

---

## Step 0 - The goal (1 min)
**Say:** "I built an automation framework for SauceDemo using Playwright and
TypeScript. It follows the roadmap: structure, fixtures, page objects, test data,
utilities, assertions, parallel runs, reports and CI. The main script is
`5.Ecommerce_Structured_one`."
**Show:** the folder tree in the editor.

## Step 1 - Project structure (2 min)
**Open:** the folder tree, then `README.md`.
**Say:** "Each folder has one job. `tests` has only test scenarios. `pages` has
page objects. `test-data` has data. `utils` has helpers. `fixtures` has setup.
`config` has environment values. A new teammate can find anything without asking me."
**Show:** `npm test` is the single command to run everything.

## Step 2 - Config and secrets (2 min)
**Open:** `.env`, `config/env.ts`, `playwright.config.ts`.
**Say:**
- "URLs and passwords are not typed in tests. They come from `.env`."
- "`env.ts` stops with a clear message if a value is missing."
- "The config sets 3 browsers, parallel mode, `testIdAttribute: 'data-test'`, and saves screenshot, video and trace only on failure."
- "Retries are 0 so flaky tests are not hidden."

## Step 3 - Page Object Model (4 min)
**Open:** `src/locators/LoginPageLocators.ts`, `src/pages/LoginPage.ts`, then `BasePage.ts`, then `InventoryPage.ts`, then `src/factories/PageObjectFactory.ts`.
**Say:**
- "A page object holds locators and actions. It has no `expect`; the test decides what to check."
- "If a locator changes, I fix it in one file, not in many tests."
- "`BasePage` holds what every page shares (title, cart icon). Other pages extend it."
- "`MenuComponent` is a component because the menu appears on every page."
- "`productCard('Sauce Labs Backpack')` lets a test say the product name, not an index."

## Step 4 - Fixtures (3 min)
**Open:** `src/fixtures/base-test.ts`.
**Say:**
- "A fixture is setup before the test and cleanup after (`await use()` is the dividing line)."
- "Each page object is a fixture, so tests just ask for `cartPage`."
- "`loggedInInventoryPage` logs in once for tests that are not about login."
- "`testLogger` is automatic and logs start and end of every test."
- "Playwright gives every test a fresh browser context, so carts never leak between tests."

## Step 5 - Test data and utilities (3 min)
**Open:** `src/test-data/login-data.ts`, `src/test-data/products.ts`, `src/utils/price-helper.ts`, `src/utils/data-generator.ts`.
**Say:**
- "Data is separate from logic. `loginData.ts` is a table: one row creates one test."
- "`priceHelper` turns `$29.99` text into a number so I can check tax and totals."
- "`generateCustomer` makes unique data every run, so tests are repeatable."
- "I only wrote helpers that more than one test uses."

## Step 6 - Tests, assertions and waits (4 min)
**Open:** `tests/login/login.spec.ts`, then `tests/cart/cart.spec.ts`.
**Say:**
- "Every test checks an outcome (message, badge count, URL), not just clicks."
- "I use Playwright auto-waiting `expect`. There are no fixed sleeps."
- "`@smoke` tags the most important tests for CI."
- "The for-loops generate tests from data (data-driven testing)."
- "Known bugs for `problem_user` use `test.fail()`: the test is written for correct behaviour and flags when the bug is fixed."
**Show:** the list of spec folders: login, inventory, cart, checkout, logout, navigation, problem-users, e2e.

## Step 7 - The main script (2 min)
**Open:** `tests/e2e/purchase-flow.spec.ts`.
**Say:** "This is one full customer journey in 9 `test.step`s. If it fails, the report shows exactly which step broke."

## Step 7b - Cucumber / BDD layer (3 min)
**Open:** `bdd/features/e2e-purchase-flow.feature`, then `bdd/step-definitions/README.md`, then `bdd/step-definitions/cart.steps.ts`, then `bdd/support/hooks.ts` and `bdd/support/world.ts`.
**Say:**
- "Cucumber lets a non-programmer read the test. The `.feature` file is plain English (Given / When / Then)."
- "Each sentence matches a step definition, which calls the SAME page objects. No locator is written twice."
- "`Scenario Outline` + `Examples` is the table version of data-driven testing."
- "`hooks.ts` starts the browser once, gives every scenario a fresh context, and attaches a screenshot when a scenario fails."
- "`world.ts` is the box that carries the page and page objects from one step to the next."
**Show:** `npm run cucumber:dry` (proves every sentence has code) and the HTML report at `reports/cucumber/`.

## Step 8 - Run it live (3 min)
```bash
npm run test:main        # main script, Chromium
npm run test:ui          # visual mode, good for showing steps
npm test                 # everything, 3 browsers, in parallel
npm run cucumber:main    # main Cucumber feature
npm run test:full        # COMPLETE RUN: Playwright + Cucumber, one summary
npm run report           # open the Playwright HTML report
```
**Say:** "Parallel runs are safe because tests have no shared data."
**Show (optional):** change one expected text to something wrong, run the test, and
open the report. Show the failing step, the assertion message, the screenshot and trace.

## Step 9 - CI/CD (2 min)
**Open:** `.github/workflows/playwright.yml`.
**Say:** "On every push or pull request, GitHub runs a fast smoke job first. If it
passes, the full suite runs per browser in parallel. The report is uploaded even
when tests fail. The password comes from a GitHub secret."

## Step 10 - Wrap up using the roadmap checklist (1 min)
- Can I explain each part? Yes (this walk-through).
- Independent and repeatable? Yes (fresh context per test, unique data).
- Failures give enough info? Yes (steps, screenshot, video, trace, HTML report).
- Data and secrets safe? Yes (`.env`, GitHub secret).
- Runs locally and in CI? Yes.

---

## Questions your tutor may ask (and short answers)

| Question | Answer |
|---|---|
| Why Page Object Model? | One place to fix a locator; tests read like a user journey. |
| Why no `expect` in page objects? | Page objects do actions; tests decide the pass/fail rule. |
| Why fixtures instead of `beforeEach`? | They are reusable, lazy (only built when asked for) and clean up automatically. |
| Why no `waitForTimeout`? | Fixed sleeps are slow and flaky; auto-waiting waits for the real condition. |
| Why retries off? | Retries can hide flaky tests. Fix the cause instead. |
| Is parallel run safe? | Yes: each test has its own browser context, so no shared cart or data. |
| Why `test.fail()` on problem_user? | The bug is known and unfixed. The test stays, and Playwright alerts us when it is fixed. |
| Why both Playwright tests and Cucumber? | Playwright specs are for engineers; Cucumber features are readable by business and manual testers. Both reuse the same page objects. |
| What would you add next? | `storageState` to skip repeated UI login, visual comparison tests, more reports. |

## Be honest about one thing
Say that you ran the framework on your own machine and that SauceDemo's three
problem-user bug tests depend on the site's current behaviour; if the site changes,
those tests are the first to show it.
