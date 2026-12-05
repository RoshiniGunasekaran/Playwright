import { expect } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { createLogger } from '@ui/utils/logger';
import { Locators } from '@locators/locators';
import testData from '@testdata/testdata.json';

const log = createLogger('AccountPage');

export class AccountPage extends ApplicationUtils {
  private originalPhone = '';

  async openProfile(): Promise<void> {
    log.info('Opening profile');
    await this.page.waitForLoadState('domcontentloaded');
    const profileLink = this.page.locator(Locators.profile);
    await expect(profileLink).toBeVisible({ timeout: 30_000 });
    await profileLink.click();
  }

  async expectProfileFieldsVisible(): Promise<void> {
    await this.assertVisible(Locators.firstName, 'first name');
    await this.assertVisible(Locators.lastName, 'last name');
    await this.assertVisible(Locators.phone, 'phone');
  }

  async getPhone(): Promise<string> {
    return this.getInputValue(Locators.phone, 'phone');
  }

  async captureOriginalPhone(): Promise<void> {
    this.originalPhone = await this.getPhone();
  }

  async updatePhone(phone: string): Promise<void> {
    log.info('Updating phone number');
    await this.fill(Locators.phone, phone, 'phone');
  }

  async changePhoneToTestValue(): Promise<void> {
    await this.updatePhone(testData.profile.updatedPhone);
    await this.saveProfile();
    await this.expectSavedMessage();
  }

  async enterInvalidPhone(): Promise<void> {
    await this.updatePhone(testData.invalidRegister.phone);
    await this.saveProfile();
  }

  async restoreOriginalPhone(): Promise<void> {
    if (!this.originalPhone) {
      return;
    }
    await this.updatePhone(this.originalPhone);
    await this.saveProfile();
  }

  async clearPhone(): Promise<void> {
    await this.clear(Locators.phone, 'phone');
  }

  async saveProfile(): Promise<void> {
    await this.click(Locators.saveProfile, 'save profile button');
  }

  async expectSavedMessage(): Promise<void> {
    await this.assertVisible(Locators.successMessage, 'save confirmation');
  }

  async expectPhone(phone: string): Promise<void> {
    await this.assertValue(Locators.phone, phone, 'phone');
  }

  async expectPhoneIsTestValue(): Promise<void> {
    await this.expectPhone(testData.profile.updatedPhone);
  }

  async expectValidationError(): Promise<void> {
    await this.assertCountGreaterThan(Locators.fieldError, 0, 'profile validation error');
  }

  async reloadPage(): Promise<void> {
    await this.reload('profile page');
  }
}