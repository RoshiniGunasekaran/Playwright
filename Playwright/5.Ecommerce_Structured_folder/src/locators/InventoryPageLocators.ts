// src/locators/InventoryPageLocators.ts - selectors for the Products page.
import { Page, Locator } from '@playwright/test';
import { BasePageLocators } from './BasePageLocators';

export class InventoryPageLocators extends BasePageLocators {
  readonly inventoryItems: Locator; // one box per product
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly itemImages: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryItems = page.locator('.inventory_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.itemImages = page.locator('.inventory_item img');
    this.sortDropdown = page.getByTestId('product-sort-container');
  }

  // Dynamic locator: the product box that contains the given name.
  productCard(productName: string): Locator {
    return this.inventoryItems.filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }

  addToCartButton(productName: string): Locator {
    return this.productCard(productName).getByRole('button', { name: 'Add to cart' });
  }

  removeButton(productName: string): Locator {
    return this.productCard(productName).getByRole('button', { name: 'Remove' });
  }

  productNameLink(productName: string): Locator {
    return this.productCard(productName).locator('.inventory_item_name');
  }
}
