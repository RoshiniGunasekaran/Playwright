// src/locators/CartPageLocators.ts - selectors for the "Your Cart" page.
import { Page, Locator } from '@playwright/test';
import { BasePageLocators } from './BasePageLocators';

export class CartPageLocators extends BasePageLocators {
  readonly cartItems: Locator; // one row per product in the cart
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly itemQuantities: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.itemNames = page.locator('.inventory_item_name');
    this.itemPrices = page.locator('.inventory_item_price');
    this.itemQuantities = page.locator('.cart_quantity');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  // Dynamic locator: the cart row for one product.
  cartItem(productName: string): Locator {
    return this.cartItems.filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }

  removeButton(productName: string): Locator {
    return this.cartItem(productName).getByRole('button', { name: 'Remove' });
  }

  productNameLink(productName: string): Locator {
    return this.cartItem(productName).locator('.inventory_item_name');
  }
}
