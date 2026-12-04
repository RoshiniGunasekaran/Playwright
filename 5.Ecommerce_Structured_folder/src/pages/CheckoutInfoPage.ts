// src/pages/CheckoutInfoPage.ts - actions on checkout STEP 1 (your information).
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CheckoutInfoPageLocators } from '../locators';
import { Customer } from '../test-data/checkout-data';

export class CheckoutInfoPage extends BasePage<CheckoutInfoPageLocators> {
  constructor(page: Page) {
    super(page, new CheckoutInfoPageLocators(page));
  }

  // Types the customer details into the three fields.
  async fillInformation(customer: Customer): Promise<void> {
    await this.locators.firstNameInput.fill(customer.firstName);
    await this.locators.lastNameInput.fill(customer.lastName);
    await this.locators.postalCodeInput.fill(customer.postalCode);
  }

  async continue(): Promise<void> {
    await this.locators.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.locators.cancelButton.click();
  }
}
