# 4.Structured_Module - Playwright + TypeScript framework

A standalone, structured automation framework (it does not use Modules 1-3).
It tests **password login** and **phone OTP login** of a small sample app that is part of this project.

## Why a local sample app?
Typical public login demo sites (for example saucedemo.com, the-internet.herokuapp.com) offer password login only, with **no OTP**.
Public services that do send OTPs normally deliver them to a real phone or inbox, which an automated test cannot read reliably.
So `sample-app/` is a small Express app with **real OTP logic on the server**: random 6-digit code,
60 s expiry, 3 attempts, one-time use, resend. It "sends the SMS" into a fake inbox that only the tests
can read (`/api/test/sms-inbox`, protected by `TEST_MODE` + `TEST_API_KEY`).
No OTP is hardcoded: each test reads the real OTP the app generated.

**Limitations (honest list)**
- The SMS is not a real SMS; it goes to a test inbox. A production app would not have this test API.
- The sample app is ours, so these tests prove the framework, not a third-party product.
- Video recording needs ffmpeg, which `npx playwright install` downloads.

## Setup
```bash
npm install
npx playwright install        # downloads Chromium, Firefox, WebKit (+ ffmpeg for video)
cp .env.example .env          # optional: defaults already work
npm run typecheck
```

## Run
| Goal | Command |
|---|---|
| All tests, all 3 browsers (headless) | `npm test` |
| Headed (see the browser) | `npm run test:headed` |
| One browser | `npm run test:chromium` / `test:firefox` / `test:webkit` |
| Auth tests / OTP tests only | `npm run test:auth` / `npm run test:otp` |
| API tests only (no browser, ~2 s) | `npm run test:api` |
| Smoke subset (tests tagged `@smoke`) | `npm run test:smoke` |
| Lint / typecheck | `npm run lint` / `npm run typecheck` |
| One file | `npx playwright test tests/auth/login.spec.ts` |
| One test by ID | `npx playwright test -g "TC_OTP_002"` |
| One test, one browser, headed | `npx playwright test -g "TC_OTP_002" --project=firefox --headed` |
| Debug (Inspector) | `npm run test:debug` |
| Open HTML report | `npm run report` |
| Build the test-case table from the last run | `npm run cases` -> `docs/TEST_CASES.md` |

Playwright starts the sample app by itself (`webServer` in `playwright.config.ts`).
To start it manually: `npm run app`.

## Folder structure
```
config/env.ts          environment values (port, base URL, API key, screenshot folder) from .env
types/                 TypeScript shapes of the JSON data files
data/test-data/        login-data.json, otp-data.json   -> messages, paths, titles, invalid input rows
data/users/            users.json                        -> user credentials only
locators/              WHERE elements are (no actions, no expect)
pages/                 BasePage + LoginPage, OtpLoginPage, DashboardPage + PageFactory   -> ACTIONS
assertions/            expect() checks per page + Assertions (one object for all)       -> CHECKS
fixtures/baseTest.ts   custom fixtures: pages, verify, otpPhone
utils/common/          generic helpers: readJson, random data, timestamp
utils/application/     appData (loads the JSON once) and otpUtils (read OTP, expire OTP, wrong OTP)
tests/auth/            login, login options (password visibility, remember me), session/navigation
tests/otp/             OTP flow, OTP input validation
tests/framework/       tests of our own helpers, BasePage screenshot, locator correctness
sample-app/            the application under test
scripts/               generate-test-cases.js
docs/                  test-case-catalog.json (scenario, steps, expected) and generated TEST_CASES.md
reports/               (git-ignored) html report, test-results (traces, videos), screenshots
```

## How the files work together
```
test  --uses fixtures-->  pages (PageFactory)  --uses-->  locators
  |                          \--extends--> BasePage (open, fill, click, takeScreenshot)
  |--uses fixtures--> verify (Assertions) --uses--> locators + expect()
  \--reads--> data/ (via utils/application/appData)   \--OTP--> utils/application/otpUtils
```
A test says *what happens* ("log in, expect error"). Pages know *how to act*. Locators know *where*.
Assertions know *what to check*. Data files hold *the values*.

## Reviewer requirements - where each one lives
| # | Requirement | Where |
|---|---|---|
| 1 | OTP login testing | `tests/otp/`, `utils/application/otpUtils.ts`, `sample-app/server.js` |
| 2 | Separate locators | `locators/` |
| 3 | Separate assertions | `assertions/` |
| 4 | Application + common utilities | `utils/application/`, `utils/common/` |
| 5 | Page Object Factory | `pages/PageFactory.ts` (and `assertions/Assertions.ts`) |
| 6 | BasePage with screenshot | `pages/BasePage.ts` -> `takeScreenshot()` (used in TC_LOGIN_002, TC_OTP_002, tested by TC_FW_013) |
| 7 | Login set-up with beforeEach | `test.beforeEach` in `tests/auth/session.spec.ts` (login), other specs open the page |
| 8 | Separate test data | `data/test-data/` |
| 9 | Separate user data | `data/users/users.json` |
| 10 | Separate page files | `pages/` |
| 11 | No hardcoding in pages/tests | messages, paths, titles, inputs, cookie name come from `data/` |
| 12 | Reuse of BasePage + utils | all pages extend BasePage; tests use utils |
| 13 | Custom fixtures | `fixtures/baseTest.ts` |

## Reporting and debugging
- HTML report: `reports/html` (`npm run report`)
- Screenshot on failure, trace and video kept **only for failed tests** (`reports/test-results`)
- Open a trace: `npx playwright show-trace <path>/trace.zip`
- Retries: **0 locally** (a flaky test is felt at once). **1 in CI**, never silent: a test that passes only on
  retry is listed as *flaky* in the summary and its trace is kept (`trace: on-first-retry`).

## Security of the test setup
- The app's test tools (fake SMS inbox, expire-OTP) are **fail-closed**: off unless `TEST_MODE=true`, and the app
  refuses to start with `TEST_MODE=true` and no `TEST_API_KEY`. The test run switches them on itself (`webServer.env`).
  If you start the app by hand with `npm run app`, keep `TEST_MODE=true` in your `.env`.
- The session secret is random per start (or `SESSION_SECRET`). In CI, `TEST_API_KEY` must come from a CI secret;
  `config/env.ts` throws if it is missing (the local default exists only for a laptop).

## Test layers
| Layer | Where | Speed | What it proves |
|---|---|---|---|
| API | `tests/api` | ~20 ms each | the business rules (3 attempts, expiry, one-time use) and the response contracts |
| UI / E2E | `tests/auth`, `tests/otp` | ~1 s each | the screens show the result of those rules, and the user journey works |
| Framework | `tests/framework` | fast | helpers, locators and BasePage behave as the framework promises |

## CI (`.github/workflows/playwright.yml`)
Job 1 `quality-gate` (typecheck, lint, API tests, smoke) must pass before job 2 `regression` runs every test on
chromium, firefox and webkit as parallel matrix jobs. Reports are uploaded as artifacts even when tests fail.
A nightly schedule runs the full matrix. Add `TEST_API_KEY` under repo Settings > Secrets.

## Test cases
All test cases with scenario, preconditions, steps, expected and actual result, and status per browser:
**`docs/TEST_CASES.md`** (generated from the real run, never typed by hand).
