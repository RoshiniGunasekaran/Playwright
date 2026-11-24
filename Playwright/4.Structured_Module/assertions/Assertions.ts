import { Page } from '@playwright/test';
import { LoginAssertions } from './LoginAssertions';
import { OtpLoginAssertions } from './OtpLoginAssertions';
import { DashboardAssertions } from './DashboardAssertions';

// Same idea as PageFactory, but for assertions: one object that gives the assertion class of every page.
// In a test:  await verify.login.expectErrorMessage('...');
export class Assertions {
  readonly login: LoginAssertions;
  readonly otp: OtpLoginAssertions;
  readonly dashboard: DashboardAssertions;

  constructor(page: Page) {
    this.login = new LoginAssertions(page);
    this.otp = new OtpLoginAssertions(page);
    this.dashboard = new DashboardAssertions(page);
  }
}
