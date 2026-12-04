import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { otpLoginLocators } from '../locators/OtpLoginLocators';
import { loginData } from '../utils/application/appData';

// OtpLoginPage = the ACTIONS on the phone + OTP login page.
// Reading the OTP from the fake SMS inbox is NOT done here (that is not a page action).
// It lives in utils/application/otpUtils.ts, and the test connects the two.
export class OtpLoginPage extends BasePage {
  readonly locators;

  constructor(page: Page) {
    super(page);
    this.locators = otpLoginLocators(page);
  }

  async open(): Promise<void> {
    await super.open(loginData.paths.otpLogin);
  }

  async enterPhone(phone: string): Promise<void> {
    await this.fillField(this.locators.phoneInput, phone);
  }

  async clickSendOtp(): Promise<void> {
    await this.clickElement(this.locators.sendOtpButton);
  }

  // Step 1 of the flow: type the phone number and ask for an OTP.
  async requestOtp(phone: string): Promise<void> {
    await this.enterPhone(phone);
    await this.clickSendOtp();
  }

  async enterOtp(otp: string): Promise<void> {
    await this.fillField(this.locators.otpInput, otp);
  }

  async clickVerifyOtp(): Promise<void> {
    await this.clickElement(this.locators.verifyOtpButton);
  }

  // Step 2 of the flow: type the OTP and verify it.
  async submitOtp(otp: string): Promise<void> {
    await this.enterOtp(otp);
    await this.clickVerifyOtp();
  }

  async clickResendOtp(): Promise<void> {
    await this.clickElement(this.locators.resendOtpButton);
  }

  async goToPasswordLogin(): Promise<void> {
    await this.clickElement(this.locators.passwordLoginLink);
  }
}
