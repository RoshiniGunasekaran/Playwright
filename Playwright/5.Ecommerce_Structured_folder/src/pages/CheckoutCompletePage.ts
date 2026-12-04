// src/pages/CheckoutCompletePage.ts - actions on the final "Thank you" page.
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CheckoutCompletePageLocators } from '../locators';

export class CheckoutCompletePage extends BasePage<CheckoutCompletePageLocators> {
  constructor(page: Page) {
    super(page, new CheckoutCompletePageLocators(page));
  }

  async backHome(): Promise<void> {
    await this.locators.backHomeButton.click();
  }
}
