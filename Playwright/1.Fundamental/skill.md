1. install the playwright - npm init playwright@latest
2. run the playwright test - npx playwright test
3. run the playwright test with headless mode - npx playwright test --headed
4. run the playwright test with specific browser - npx playwright test --browser=firefox
5. run the playwright test with specific test file - npx playwright test tests/test1.spec.ts
6. open the HTML report - npx playwright show-report
7. debug the playwright test - npx playwright test --debug
8. process define error - npm install --save-dev @types/node

Why Playwright?
Playwright is used to automate web application testing.

Why do QA testers use it?
- Cross-browser testing – Chromium, Firefox and WebKit.
- Auto-waiting – waits for elements to become actionable.
- Parallel execution – runs multiple tests simultaneously.
- Reliable locators – identifies elements using roles, labels and text.
- Debugging – helps identify why a test failed.
- Screenshots and videos – captures test execution evidence.
- API testing – supports API requests and response validation.
- TypeScript support – provides type checking and code suggestions


Browser, context and page
- Browser: The browser instance, such as Chromium.
- Browser context: An isolated browser session. It has its own
  cookies and storage.
- Page: A tab inside a browser context.


Locators: finding elements on a page

page.getByRole('button', { name: 'Login' });
page.getByLabel('Username');
page.getByPlaceholder('Search');
page.getByText('Welcome');
page.getByTestId('login-button');
page.locator('#user-name');


Fixtures:(build-in, custom, and test-specific)
Fixtures provide the resources required by a test.
page	- Browser tab
browser	Browser instance
context	Isolated browser session
request	API request context

Hooks
Hooks execute specific code at particular stages of test execution.

beforeAll	Once before tests in the group
beforeEach	Before every test
afterEach	After every test
afterAll	Once after tests in the group

debugging:
Headed Mode	- Watch the browser
Playwright Inspector - Debug step by step and inspect locators
UI Mode -	Run and investigate tests interactively
VS Code Debugger -	Debug TypeScript code and variables
Trace Viewer	- Investigate recorded test execution



otp login
sepreat locator and assertion
applicaiotn utils -> common utils -> application 
page object factory - > another term
bseapage-> screenshot add 
beforeeach login

test data, userdata seperate, loocator sepreate page 
pages file not ot harcdoe
apply the base utitly file
add custom fixture
