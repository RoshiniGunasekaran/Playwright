// src/pages/InventoryPage.ts - actions on the "Products" page.
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { InventoryPageLocators } from '../locators';

export class InventoryPage extends BasePage<InventoryPageLocators> {
  constructor(page: Page) {
    super(page, new InventoryPageLocators(page));
  }

  async open(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  async addToCart(productName: string): Promise<void> {
    await this.locators.addToCartButton(productName).click();
  }

  async removeFromCart(productName: string): Promise<void> {
    await this.locators.removeButton(productName).click();
  }

  // Click the product NAME to open its details page.
  async openProductDetails(productName: string): Promise<void> {
    await this.locators.productNameLink(productName).click();
  }

  // value is one of: 'az', 'za', 'lohi', 'hilo'
  async sortBy(value: string): Promise<void> {
    await this.locators.sortDropdown.selectOption(value);
  }
}
