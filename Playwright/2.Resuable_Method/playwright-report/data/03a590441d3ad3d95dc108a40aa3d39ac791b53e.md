# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> Login Functionality >> Verify the login functionality invalid username and invalid password
- Location: tests\login.spec.ts:34:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('Username')
    - locator resolved to <input value="" type="text" id="user-name" name="user-name" autocorrect="off" data-test="username" aria-label="Username" autocapitalize="none" placeholder="Username" class="input_error form_input"/>
    - fill("standard_user1")
  - attempting fill action
    - waiting for element to be visible, enabled and editable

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
  1  | import {Page, Locator,expect} from '@playwright/test';
  2  | 
  3  | export class LoginPage {
  4  |     readonly page: Page;
  5  |     readonly username :Locator;
  6  |     readonly password :Locator;
  7  |     readonly loginButton :Locator;
  8  |     
  9  | 
  10 |     constructor(page: Page) {
  11 |         this.page = page;
  12 |         this.username = page.getByPlaceholder("Username");
  13 |         this.password = page.getByPlaceholder("Password");
  14 |         this.loginButton = page.locator("#login-button");
  15 |     }
  16 | 
  17 |     async NavigateToLoginPage() {
  18 |         await this.page.goto("https://www.saucedemo.com/",{
  19 |             waitUntil: 'domcontentloaded'
  20 |         });
  21 |     }   
  22 | 
  23 |     async verifyLoginPageElements() {
  24 |         await expect(this.username).toBeEnabled();
  25 |         await expect(this.password).toBeEnabled();
  26 |         await expect(this.loginButton).toBeEnabled();
  27 |     }
  28 | 
  29 |     async fillUsername(username: string) {
> 30 |         await this.username.fill(username);
     |                             ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  31 |     }
  32 | 
  33 |     async fillPassword(password:string){
  34 |         await this.password.fill(password);
  35 |     }
  36 | 
  37 |     async clickLoginButton() {
  38 |         await this.loginButton.click();
  39 |     }   
  40 | 
  41 |     async getAlertMessage() {
  42 |         return await this.page.getByRole("alert").textContent();
  43 |     }
  44 | 
  45 | 
  46 |      
  47 | }
  48 | 
  49 | 
```