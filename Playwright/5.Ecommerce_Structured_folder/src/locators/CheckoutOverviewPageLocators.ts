// src/locators/CheckoutOverviewPageLocators.ts - selectors for checkout step 2.
import { Page, Locator } from '@playwright/test';
import { BasePageLocators } from './BasePageLocators';

export class CheckoutOverviewPageLocators extends BasePageLocators {
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly paymentInfo: Locator;
  readonly shippingInfo: Locator;
  readonly subtotalLabel: Locator; // "Item total: $39.98"
  readonly taxLabel: Locator; // "Tax: $3.20"
  readonly totalLabel: Locator; // "Total: $43.18"
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.paymentInfo = page.getByTestId('payment-info-value');
    this.shippingInfo = page.getByTestId('shipping-info-value');
    this.subtotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
    this.finishButton = page.getByTestId('finish');
    this.cancelButton = page.getByTestId('cancel');
  }
}
