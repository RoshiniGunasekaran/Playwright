import { Page, expect } from '@playwright/test';
import { otpLoginLocators } from '../locators/OtpLoginLocators';
import { loginData } from '../utils/application/appData';

export class OtpLoginAssertions {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = otpLoginLocators(page);
  }

  async expectOnOtpLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${loginData.paths.otpLogin}$`));
    await expect(this.page).toHaveTitle(loginData.titles.otpLogin);
    await expect(this.locators.heading).toBeVisible();
  }

  // Before any OTP is sent: only the phone number step is shown.
  async expectPhoneStepOnly(): Promise<void> {
    await expect(this.locators.phoneInput).toBeVisible();
    await expect(this.locators.phoneInput).toBeEditable();
    await expect(this.locators.sendOtpButton).toBeEnabled();
    await expect(this.locators.otpSection).toBeHidden();
    await expect(this.locators.errorMessage).toBeHidden();
  }

  // After "Send OTP" worked: the OTP step is shown and the phone number is locked.
  async expectOtpStepShown(phone: string): Promise<void> {
    await expect(this.locators.otpSection).toBeVisible();
    await expect(this.locators.phoneShownText).toHaveText(phone);
    await expect(this.locators.phoneInput).toBeEditable({ editable: false });
    await expect(this.locators.otpInput).toBeEnabled();
    await expect(this.locators.verifyOtpButton).toBeEnabled();
    await expect(this.locators.resendOtpButton).toBeEnabled();
  }

  async expectStatusMessage(message: string): Promise<void> {
    await expect(this.locators.statusMessage).toBeVisible();
    await expect(this.locators.statusMessage).toHaveText(message);
  }

  // The error text may contain extra words (like "Request a new OTP"), so we check "contains".
  async expectErrorContains(message: string): Promise<void> {
    await expect(this.locators.errorMessage).toBeVisible();
    await expect(this.locators.errorMessage).toContainText(message);
  }

  async expectErrorMessage(message: string): Promise<void> {
    await expect(this.locators.errorMessage).toBeVisible();
    await expect(this.locators.errorMessage).toHaveText(message);
  }

  async expectOtpSectionHidden(): Promise<void> {
    await expect(this.locators.otpSection).toBeHidden();
  }
}
