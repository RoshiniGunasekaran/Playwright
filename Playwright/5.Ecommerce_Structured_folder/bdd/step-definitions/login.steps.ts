// =====================================================================
// step-definitions/login.steps.ts
// PURPOSE : Steps used only by features/login.feature.
//
// The password is NEVER written in a .feature file. These steps read it
// from the .env file through ENV.
// =====================================================================
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { ENV } from '../../src/config/env';

// Small helper: turns a name used in the feature file (like "standard_user")
// into the real username stored in .env.
function getUsername(name: string): string {
  if (name === 'standard_user') return ENV.users.standard;
  if (name === 'locked_out_user') return ENV.users.lockedOut;
  if (name === 'problem_user') return ENV.users.problem;
  if (name === 'performance_glitch_user') return ENV.users.performanceGlitch;
  if (name === 'error_user') return ENV.users.error;
  if (name === 'visual_user') return ENV.users.visual;
  throw new Error(`Unknown user "${name}". Check the spelling in the feature file.`);
}

// ---------------------------------------------------------------------
// WHEN - login actions
// ---------------------------------------------------------------------

// Feature sentence:  When I log in as "standard_user"
// Uses the correct password from .env.
When('I log in as {string}', async function (this: CustomWorld, name: string) {
  await this.loginPage.login(getUsername(name), ENV.password);
});

// Feature sentence:  When I log in with username "standard_user" and password "wrong_password"
// Used for WRONG details. An empty "" means "leave the field empty".
When(
  'I log in with username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await this.loginPage.login(username, password);
  }
);

// Feature sentence:  When I log in with username "not_a_real_user" and the correct password
When(
  'I log in with username {string} and the correct password',
  async function (this: CustomWorld, username: string) {
    await this.loginPage.login(username, ENV.password);
  }
);

// Feature sentence:  When I enter the standard username and password and press Enter
When('I enter the standard username and password and press Enter', async function (this: CustomWorld) {
  await this.loginPage.enterUsername(ENV.users.standard);
  await this.loginPage.enterPassword(ENV.password);
  await this.page.keyboard.press('Enter');
});

// Feature sentence:  When I close the error message
When('I close the error message', async function (this: CustomWorld) {
  await this.loginPage.locators.errorCloseButton.click();
});

// ---------------------------------------------------------------------
// THEN - login checks
// ---------------------------------------------------------------------

// Feature sentence:  Then the error message should be gone
Then('the error message should be gone', async function (this: CustomWorld) {
  // toHaveCount(0) = the element is not on the page at all.
  await expect(this.loginPage.locators.errorMessage).toHaveCount(0);
});

// Feature sentence:  Then the password field should be hidden
Then('the password field should be hidden', async function (this: CustomWorld) {
  // type="password" is what makes the browser show dots instead of letters.
  await expect(this.loginPage.locators.passwordInput).toHaveAttribute('type', 'password');
});

// Feature sentence:  And the login fields should be empty
Then('the login fields should be empty', async function (this: CustomWorld) {
  await expect(this.loginPage.locators.usernameInput).toHaveValue('');
  await expect(this.loginPage.locators.passwordInput).toHaveValue('');
});
