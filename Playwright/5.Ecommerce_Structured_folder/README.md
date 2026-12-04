# 5.Ecommerce_Structured_folder

Automation framework for the **SauceDemo** shop (`https://www.saucedemo.com`).

## Tech stack

| Item | Choice |
|---|---|
| Test tool | **Playwright** (`@playwright/test`) |
| Language | **TypeScript** |
| Runtime | Node.js 20 or newer |
| Config values | `.env` file read with `dotenv` |
| Browsers | Chromium, Firefox, WebKit |
| CI/CD | GitHub Actions |
| BDD layer | **Cucumber** (`@cucumber/cucumber`) with Gherkin `.feature` files, run through `tsx` |
| Pattern | Page Object Model + Page Object Factory + separate locator classes + custom fixtures + data-driven tests |

Main script: `tests/e2e/purchase-flow.spec.ts` (Playwright)
Main feature: `bdd/features/e2e-purchase-flow.feature` (Cucumber)

## Folder structure

```
5.Ecommerce_Structured_folder/
├── .github/workflows/playwright.yml
├── src/                               FRAMEWORK CODE (no test cases here)
│   ├── config/env.ts                  reads .env once, exports ENV
│   ├── factories/
│   │   └── PageObjectFactory.ts       the ONLY place that creates page objects
│   ├── locators/                      selectors ONLY - one class per page/component
│   │   ├── BasePageLocators.ts
│   │   ├── LoginPageLocators.ts
│   │   ├── InventoryPageLocators.ts
│   │   ├── ProductDetailsPageLocators.ts
│   │   ├── CartPageLocators.ts
│   │   ├── CheckoutInfoPageLocators.ts
│   │   ├── CheckoutOverviewPageLocators.ts
│   │   ├── CheckoutCompletePageLocators.ts
│   │   ├── MenuComponentLocators.ts
│   │   └── index.ts
│   ├── pages/                         actions / business logic ONLY (no selectors, no expect)
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts  InventoryPage.ts  ProductDetailsPage.ts  CartPage.ts
│   │   ├── CheckoutInfoPage.ts  CheckoutOverviewPage.ts  CheckoutCompletePage.ts
│   │   ├── components/MenuComponent.ts
│   │   └── index.ts
│   ├── fixtures/base-test.ts          Playwright fixtures (pages factory, logged-in, auto logger)
│   ├── test-data/                     users, products, messages, login-data, checkout-data
│   └── utils/                         logger, price-helper, data-generator
├── tests/                             PLAYWRIGHT specs (kebab-case *.spec.ts)
│   ├── login/ inventory/ cart/ checkout/ logout/ navigation/
│   ├── problem-users/special-users.spec.ts
│   └── e2e/purchase-flow.spec.ts      <- main script
├── bdd/                               CUCUMBER
│   ├── features/                      plain-English .feature files (e2e-purchase-flow.feature = main)
│   ├── step-definitions/              the code behind each sentence (+ README.md)
│   └── support/                       world.ts (holds the factory), hooks.ts
├── scripts/run-all.js                 the COMPLETE RUN (Playwright + Cucumber)
├── cucumber.js  playwright.config.ts  tsconfig.json  package.json
├── .env  .env.example
└── TUTOR_GUIDE.md  REFACTOR_NOTES.md
```

**Layering rule:** `locators` know *where* things are -> `pages` know *what to do* -> `PageObjectFactory` knows *how to build pages* -> tests/steps only *ask the factory and assert*.

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Install the three browsers
npx playwright install

# 3. .env is already included. If it is missing:
cp .env.example .env      # then set SAUCE_PASSWORD=secret_sauce
```

## Run

| Command | What it does |
|---|---|
| `npm test` | all tests, all 3 browsers |
| `npm run test:chromium` | all tests, Chromium only (fastest) |
| `npm run test:smoke` | only tests tagged `@smoke` |
| `npm run test:main` | only the main script `purchase-flow.spec.ts` |
| `npm run test:headed` | watch the browser while it runs |
| `npm run test:ui` | Playwright UI mode (great for learning) |
| `npm run report` | open the HTML report |
| `npm run typecheck` | check TypeScript without running tests |
| `npm run cucumber` | all Cucumber scenarios (Chromium) |
| `npm run cucumber:smoke` | Cucumber scenarios tagged `@smoke` |
| `npm run cucumber:main` | only the main feature `e2e-purchase-flow.feature` (tag `@main`) |
| `npm run cucumber:dry` | check every step has code, no browser opened |
| **`npm run test:full`** | **COMPLETE RUN: Playwright (3 browsers) then Cucumber, one summary** |
| `npm run test:full -- chromium` | complete run on one browser only (faster) |

Cucumber options: `BROWSER=firefox npm run cucumber` (Linux/Mac) or `$env:BROWSER="firefox"; npm run cucumber` (Windows PowerShell). Use `HEADLESS=false` to watch the browser.

Cucumber report: `reports/cucumber/cucumber-report.html` (failed scenarios include a screenshot).

Run one file: `npx playwright test tests/cart/cart.spec.ts --project=chromium`

## What each spec tests

| Spec | Covers |
|---|---|
| `login.spec.ts` | form visible, password masked, standard login, Enter key, locked-out user, 7 wrong-login cases (empty fields, wrong password, unknown user, upper-case user, SQL text), closing the error |
| `inventory.spec.ts` | 6 products listed, each card complete, unique images, logo and title, default sort, 4 sort options, name and price sorting, product details page and Back |
| `cart.spec.ts` | empty cart, badge counts (1, 3, 6), Add/Remove buttons, remove, add from details page, cart page contents, empty cart page, remove in cart, Continue Shopping, refresh and navigation keep the cart |
| `checkout.spec.ts` | step 1 form and 4 missing-field errors, special characters, unique generated customer, Cancel (step 1 and 2), overview items, payment and shipping, item total + 8% tax + total, confirmation, empty cart after order, Back Home |
| `logout.spec.ts` | logout from menu, empty fields afterwards, blocked access afterwards, log in again, logout from the cart page |
| `navigation.spec.ts` | menu links, close menu, All Items, About link, Reset App State, cart icon, refresh, browser Back, footer, 5 pages blocked without login |
| `specialUsers.spec.ts` | problem, error, visual users reach Products, slow login for performance_glitch_user, 3 known-bug tests (`test.fail`), control check |
| `purchase-flow.spec.ts` | full journey: login, sort, add 2 items, cart, checkout, totals, finish, logout (9 `test.step`s) |

### Cucumber features (55 scenarios, reuse the same page objects)

| Feature | Covers |
|---|---|
| `login.feature` | standard and locked-out login, Enter key, hidden password, wrong/missing details (outlines), closing the error |
| `inventory.feature` | 6 products, unique images, default sort, 4 sort options, details page for all 6 products, Back |
| `cart.feature` | empty cart, badge, Add/Remove, cart page contents, remove in cart, Continue Shopping, refresh |
| `checkout.feature` | form errors, special characters, Cancel, overview items/payment/totals, order complete, Back Home |
| `logout.feature` | logout, blocked after logout, 5 protected pages |
| `e2e-purchase-flow.feature` | the full customer journey in business language |

How Cucumber fits: a `.feature` file holds plain-English steps; each step matches a function in `step-definitions/`; that function calls page objects from the `PageObjectFactory` (`src/pages/`). Nothing is written twice.

## How a beginner should read the code

Read in this order, the same order the framework was built:

1. `package.json`, `.env`, `config/env.ts`, `playwright.config.ts`
2. `src/test-data/` (the data)
3. `src/locators/LoginPageLocators.ts`, `src/pages/LoginPage.ts`, `BasePage.ts`, then the others, then `src/factories/PageObjectFactory.ts`
4. `src/fixtures/base-test.ts`
5. `tests/login/login.spec.ts`, then `cart`, `inventory`, `checkout`
6. `src/utils/` when a test uses a helper
7. `tests/e2e/purchase-flow.spec.ts` (everything together)
8. `bdd/features/e2e-purchase-flow.feature`, then `bdd/step-definitions/` (start with its README.md), then `bdd/support/`
9. `scripts/run-all.js` and `.github/workflows/playwright.yml`

Every file starts with a comment block saying its purpose.

## Notes

- **Known-bug tests:** three `problem_user` tests are marked `test.fail()`. They show as passing while the bug exists and flag when SauceDemo fixes it.
- **Retries are off** on purpose so flaky tests are visible, not hidden.
- **Cart isolation:** each test gets a fresh browser context, so tests are independent and safe to run in parallel.
- **Next steps to learn:** reuse the login with `storageState`, add visual comparison tests, API tests on a site that has an API.
