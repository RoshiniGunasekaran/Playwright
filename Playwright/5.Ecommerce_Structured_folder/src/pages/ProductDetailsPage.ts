// src/pages/ProductDetailsPage.ts - actions on the single-product page.
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProductDetailsPageLocators } from '../locators';

export class ProductDetailsPage extends BasePage<ProductDetailsPageLocators> {
  constructor(page: Page) {
    super(page, new ProductDetailsPageLocators(page));
  }

  async addToCart(): Promise<void> {
    await this.locators.addToCartButton.click();
  }

  async backToProducts(): Promise<void> {
    await this.locators.backToProductsButton.click();
  }
}
