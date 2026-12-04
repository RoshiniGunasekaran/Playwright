# SauceDemo Playwright Automation (Reusable Methods)

I am learning Playwright with TypeScript. Before this I only practised single actions like click, fill, checkbox, dropdown and so on. In this project I tried to write the code in a reusable and organised way for the first time.

I am still a beginner, so this README just explains how I built it, what I learned and where I got stuck.

## What I automated

I used the practice site https://www.saucedemo.com and wrote tests for these:

- Login (valid user, wrong password, wrong username, empty fields, locked out user, logout)
- Inventory (6 products, names, prices, sorting)
- Cart (add product, remove product, continue shopping)
- Checkout (valid order, missing first name, last name or postal code, cancel)

## Tools

- Playwright Test
- TypeScript
- Node.js
- VS Code

## Folder structure

```
2.Resuable_Method/
  fixtures/
    test-fixtures.ts
  pages/
    LoginPage.ts
    InventoryPage.ts
    CartPage.ts
    CheckoutPage.ts
  test-data/
    users.ts
    checkout-data.ts
  tests/
    login.spec.ts
    inventory.spec.ts
    cart.spec.ts
    checkout.spec.ts
  playwright.config.ts
  package.json
  README.md
```

- tests: the test cases
- pages: locators and methods for each page
- test-data: usernames, error messages, product names
- fixtures: setup that the tests can use directly
- playwright.config.ts: settings like screenshot and trace

## How I built it

I did not make everything at once. I did it step by step.

**1. First I created only login.spec.ts.**
I wrote all the login tests in this one file. The locators and actions were all inside the tests. It worked, but I was writing the same locators again and again.

**2. Then I made LoginPage.ts.**
I moved the login locators and actions into a class. I wrote methods like fillUsername, fillPassword and clickLoginButton, and later one method called login(username, password). After this my tests became much shorter.

**3. Then I created the other 3 pages.**
InventoryPage, CartPage and CheckoutPage, in the same way as LoginPage. Here I understood that a method can take a value. For example addProductToCart('Sauce Labs Backpack') works for any product, I just change the name.

**4. Then I added fixtures.**
I was writing new LoginPage(page) in every test file. With fixtures I can just ask for it in the test, like ({ loginPage, cartPage }). I also made a fixture that logs in before the test, so I don't repeat the login steps.

**5. Then I added test data.**
Usernames, passwords, error messages and product names were typed in many places. I moved them to users.ts and checkout-data.ts. Now if something changes I only change it in one file.

## What I learned

- A class keeps the related locators and methods together in one place, so it is easy to find and change them.
- If a locator changes, I fix it in one page file and not in every test.
- await and Promise are different things. Promise says what the function gives back later, and await waits and takes the value out.
- A function I call myself. A fixture is prepared by Playwright and given to my test by its name.
- expect with a locator, like expect(locator).toHaveText(), keeps retrying until it passes. So it is better than reading the text first and then checking it.
- Every test should work on its own and not depend on another test.
- Tests should say what to check, and the data files should keep the values.

## Problems I faced

- I guessed some locators and they were wrong. I wrote #app-logo and #menu_button but the real ones were .app_logo and #react-burger-menu-btn. Now I check in the browser first.
- In one beforeEach I filled the username and password but forgot to click the Login button, so all tests failed.
- I thought a wrong password shows "Password is required". Actually it shows "Username and password do not match any user in this service". The "required" message comes only when the field is empty. I should try it manually before writing the expected message.
- I was confused about Promise and await for a long time.
- I was also confused between a function and a fixture.


