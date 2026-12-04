// src/locators/CheckoutCompletePageLocators.ts - selectors for "Thank you for your order!".
import { Page, Locator } from '@playwright/test';
import { BasePageLocators } from './BasePageLocators';

export class CheckoutCompletePageLocators extends BasePageLocators {
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.completeHeader = page.getByTestId('complete-header');
    this.completeText = page.getByTestId('complete-text');
    this.backHomeButton = page.getByTestId('back-to-products');
  }
}
