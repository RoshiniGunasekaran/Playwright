import { Page } from '@playwright/test';

export const dashboardLocators = (page: Page) => ({
  welcomeHeading: page.getByTestId('welcome-heading'),
  loginMethod: page.getByTestId('login-method'),
  userIdentity: page.getByTestId('user-identity'),
  logoutButton: page.getByRole('button', { name: 'Log out', exact: true }),
});
