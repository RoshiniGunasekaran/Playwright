// src/pages/CheckoutOverviewPage.ts - actions on checkout STEP 2 (order summary).
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CheckoutOverviewPageLocators } from '../locators';
import { parsePrice } from '../utils/price-helper';

export class CheckoutOverviewPage extends BasePage<CheckoutOverviewPageLocators> {
  constructor(page: Page) {
    super(page, new CheckoutOverviewPageLocators(page));
  }

  // Read the labels and turn them into numbers so tests can do maths.
  async getSubtotal(): Promise<number> {
    return parsePrice((await this.locators.subtotalLabel.textContent()) ?? '');
  }

  async getTax(): Promise<number> {
    return parsePrice((await this.locators.taxLabel.textContent()) ?? '');
  }

  async getTotal(): Promise<number> {
    return parsePrice((await this.locators.totalLabel.textContent()) ?? '');
  }

  async finish(): Promise<void> {
    await this.locators.finishButton.click();
  }

  async cancel(): Promise<void> {
    await this.locators.cancelButton.click();
  }
}
