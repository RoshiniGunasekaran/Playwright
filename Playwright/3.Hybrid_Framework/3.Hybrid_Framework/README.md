# SauceDemo Hybrid Framework (Playwright + TypeScript)

This is the 3rd step. In `2.Resuable_Method` I used POM + fixtures + test data.
Here I keep all of that and add more things, so it becomes a **hybrid framework**.

Hybrid = POM + Fixtures + Data Driven + Saved Login + Config, all used together.

Website used: https://www.saucedemo.com

## What is NEW compared to folder 2

| New thing | Where | Why |
|---|---|---|
| BasePage | `pages/BasePage.ts` | click / fill / verify code is written only once. All pages `extend` it. |
| Data driven testing | `test-data/*.json` + `for` loops in specs | One loop makes many tests. New test = add one row in json. |
| JSON data + types | `utils/dataReader.ts`, `utils/types.ts` | Data is outside the code. VS Code also shows suggestions. |
| Helpers | `utils/helpers.ts` | Total price calculation, random data. |
| Login only once | `tests/auth.setup.ts` | Login is done one time and saved. Other tests start logged in (faster). |
| Config / .env | `config/environment.ts`, `.env.example` | Website link is not hard coded in the tests. `baseURL` is used. |
| test.step | `BasePage.ts`, `e2e-purchase.spec.ts` | Report shows every step, easy to find where it failed. |
| Tags | `{ tag: '@smoke' }` in tests | Run only smoke or only regression tests. |
| Better report settings | `playwright.config.ts` | Screenshot + video on failure, list + html report. |
| End to end test | `tests/e2e-purchase.spec.ts` | One full buying journey. |

## Folder structure

```
3.Hybrid_Framework/
  config/
    environment.ts        -> base url and auth file path
  fixtures/
    test-fixtures.ts      -> page objects given to tests by name
  pages/
    BasePage.ts           -> common actions (parent class)
    LoginPage.ts
    InventoryPage.ts
    CartPage.ts
    CheckoutPage.ts
  test-data/
    login-data.json
    products.json
    checkout-data.json
  utils/
    dataReader.ts         -> reads json files
    helpers.ts            -> sumPrices, randomName, randomPostalCode
    types.ts              -> shape of the json data
  tests/
    auth.setup.ts         -> logs in one time and saves session
    login.spec.ts
    inventory.spec.ts
    cart.spec.ts
    checkout.spec.ts
    e2e-purchase.spec.ts
  playwright.config.ts
  tsconfig.json
  package.json
  .env.example
```

## How it works (the flow)

1. `npx playwright test` starts the **setup** project first.
2. `auth.setup.ts` logs in with the valid user and saves the cookies in `playwright/.auth/user.json`.
3. The browser projects (chromium, firefox, webkit) load that file, so every test is already logged in.
4. `login.spec.ts` removes the saved session with `test.use({ storageState: ... })`, because login tests need a user who is not logged in.
5. Tests ask for fixtures like `loggedInInventoryPage` or `cartPage`. The fixture creates the page object.
6. Page objects use the methods from `BasePage`, and the data comes from the json files.

## How to run

```bash
npm install
npx playwright install        # only the first time, downloads the browsers

npm test                      # all tests in chromium
npm run test:smoke            # only @smoke tests
npm run test:regression       # only @regression tests
npm run test:headed           # see the browser
npm run test:ui               # Playwright UI mode
npm run test:all              # chromium + firefox + webkit
npm run report                # open the html report
```

Optional: copy `.env.example` to `.env` to change the website link.

## Things to remember

- Page files have locators and actions. Test files only say WHAT to check.
- Data (names, prices, messages) is in json files, not typed inside tests.
- `extends BasePage` + `super(page)` is needed in every page class.
- Setup project runs first because of `dependencies: ['setup']` in the config.
- Every test must still work on its own (cart is empty at the start of each test).
