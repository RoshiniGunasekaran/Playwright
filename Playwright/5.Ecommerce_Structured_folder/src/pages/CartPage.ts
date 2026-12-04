// src/pages/CartPage.ts - actions on the "Your Cart" page.
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CartPageLocators } from '../locators';

export class CartPage extends BasePage<CartPageLocators> {
  constructor(page: Page) {
    super(page, new CartPageLocators(page));
  }

  async removeItem(productName: string): Promise<void> {
    await this.locators.removeButton(productName).click();
  }

  async openProductDetails(productName: string): Promise<void> {
    await this.locators.productNameLink(productName).click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.locators.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.locators.continueShoppingButton.click();
  }
}
