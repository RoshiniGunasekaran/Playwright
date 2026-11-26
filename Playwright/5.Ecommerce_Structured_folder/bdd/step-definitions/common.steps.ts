// =====================================================================
// step-definitions/common.steps.ts
// PURPOSE : Steps used by MORE THAN ONE feature file.
//           (Steps used by only one feature live in that feature's file.)
//
// QUICK GUIDE
//   Given = set the starting point      When = do something
//   Then  = check the result (uses expect)
//   {string} = catches text in "double quotes" from the feature file
// =====================================================================
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { ENV } from '../../src/config/env';

// ---------------------------------------------------------------------
// GIVEN - starting points
// ---------------------------------------------------------------------

// Feature sentence:  Given I am on the login page
Given('I am on the login page', async function (this: CustomWorld) {
  await this.loginPage.open();
});

// Feature sentence:  Given I am logged in as the standard user
// Does the whole login so the scenario can start on the Products page.
Given('I am logged in as the standard user', async function (this: CustomWorld) {
  await this.loginPage.open();
  await this.loginPage.login(ENV.users.standard, ENV.password);
  await expect(this.inventoryPage.locators.pageTitle).toHaveText('Products');
});

// ---------------------------------------------------------------------
// WHEN - actions
// ---------------------------------------------------------------------

// Feature sentence:  When I log out from the menu
When('I log out from the menu', async function (this: CustomWorld) {
  await this.menu.logout();
});

// Feature sentence:  When I refresh the page
When('I refresh the page', async function (this: CustomWorld) {
  await this.page.reload();
});

// Feature sentence:  When I open "/cart.html" without logging in
// "path" receives the text in quotes, for example /cart.html
When('I open {string} without logging in', async function (this: CustomWorld, path: string) {
  await this.page.goto(path);
});

// ---------------------------------------------------------------------
// THEN - checks
// ---------------------------------------------------------------------

// Feature sentence:  Then I should be on the "Products" page
// Every page after login has a title at the top, so we compare that text.
Then('I should be on the {string} page', async function (this: CustomWorld, title: string) {
  await expect(this.inventoryPage.locators.pageTitle).toHaveText(title);
});

// Feature sentence:  Then I should be on the login page
Then('I should be on the login page', async function (this: CustomWorld) {
  await expect(this.loginPage.locators.loginButton).toBeVisible();
});

// Feature sentence:  Then I should see the error message "..."
// The login page and the checkout form show errors in the same kind of box.
Then('I should see the error message {string}', async function (this: CustomWorld, message: string) {
  await expect(this.loginPage.locators.errorMessage).toHaveText(message);
});

// Feature sentence:  Then I should see a message that I must log in first
Then('I should see a message that I must log in first', async function (this: CustomWorld) {
  await expect(this.loginPage.locators.errorMessage).toContainText('when you are logged in');
  await expect(this.loginPage.locators.loginButton).toBeVisible();
});
