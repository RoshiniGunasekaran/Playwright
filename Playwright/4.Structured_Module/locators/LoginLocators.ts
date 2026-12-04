import { Page } from '@playwright/test';

// Only "where is the element" lives here. No clicks, no expect().
// Each function receives the page and returns all locators of the login page.
export const loginLocators = (page: Page) => ({
  heading: page.getByRole('heading', { name: 'Log in', exact: true }),
  usernameInput: page.getByLabel('Username'),
  // exact: true -> only the label "Password", not the button "Show password"
  passwordInput: page.getByLabel('Password', { exact: true }),
  togglePasswordButton: page.locator('#toggle-password'), // its name changes Show <-> Hide
  rememberMeCheckbox: page.getByRole('checkbox', { name: 'Remember me' }),
  loginButton: page.getByRole('button', { name: 'Log in', exact: true }),
  errorMessage: page.getByTestId('login-error'),
  pageMessage: page.getByTestId('page-message'), // "Please log in..." / "You have been logged out"
  otpLoginLink: page.getByRole('link', { name: 'Log in with phone OTP' }),
});
