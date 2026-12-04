# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> Login Functionality >> Verify the login functionality invalid username and valid password
- Location: tests\login.spec.ts:26:4

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | import {LoginPage} from '../pages/LoginPage';
  3  | 
  4  | 
  5  | test.describe("Login Functionality",()=>{
  6  |     let loginPage:LoginPage;
  7  | 
> 8  |   test.beforeEach(async({page})=>{
     |        ^ Test timeout of 30000ms exceeded while running "beforeEach" hook.
  9  |     loginPage = new LoginPage(page);
  10 |     await loginPage.NavigateToLoginPage();
  11 |   });
  12 | 
  13 |  test("Verify the login functionality",async({page})=>{
  14 |     await loginPage.verifyLoginPageElements();
  15 |  });
  16 | 
  17 |   test("Verify the login functionality with valid username and invalid password",async({page})=>{
  18 |     //1.valid username and invalid password
  19 |     await loginPage.fillUsername("standard_user");
  20 |     await loginPage.fillPassword("secret_sauce1");
  21 |     await loginPage.clickLoginButton();
  22 |     await expect(await loginPage.getAlertMessage()).toContain("Epic sadface: Password is required");
  23 | 
  24 |   });
  25 |   
  26 |    test("Verify the login functionality invalid username and valid password",async({page})=>{
  27 |     //2.invalid username and valid password
  28 |     await loginPage.fillUsername("standard_user1");
  29 |     await loginPage.fillPassword("secret_sauce");
  30 |     await loginPage.clickLoginButton();
  31 |     await expect(await loginPage.getAlertMessage()).toContain("Epic sadface: Username is required");
  32 |    });
  33 | 
  34 | test("Verify the login functionality invalid username and invalid password",async({page})=>{
  35 |     //3.invalid username and invalid password
  36 |     await loginPage.fillUsername("standard_user1");
  37 |     await loginPage.fillPassword("secret_sauce1");
  38 |     await loginPage.clickLoginButton();
  39 |     await expect(await loginPage.getAlertMessage()).toContain("Epic sadface: Username is required");
  40 | });
  41 | 
  42 | test("Verify the login functionality empty username and empty password",async({page})=>{
  43 |     //4. Empty username and empty password
  44 |     await loginPage.fillUsername("");
  45 |     await loginPage.fillPassword("");
  46 |     await loginPage.clickLoginButton();
  47 |     await expect(page.getByRole("alert")).toBeVisible();
  48 | });
  49 | 
  50 | test("Verify the login functionality after the reload",async({page})=>{
  51 |     //5. refresh the page and verify the login functionality
  52 |     await page.reload();
  53 |     await expect(loginPage.username).toBeEnabled();
  54 |     await expect(loginPage.password).toBeEnabled();
  55 | });
  56 | 
  57 | test("Verify the login functionality with valid username and valid password",async({page})=>{
  58 |     //6.valid username and valid password
  59 |     await loginPage.fillUsername("standard_user");
  60 |     await loginPage.fillPassword("secret_sauce");
  61 |     await loginPage.clickLoginButton();
  62 |     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  63 | 
  64 | });
  65 | 
  66 | 
  67 | });
  68 | 
```