// =====================================================================
// src/pages/BasePage.ts
// PURPOSE : Behaviour shared by every page AFTER login (go to the cart).
//           Selectors live in the page's locator class (src/locators/),
//           which is passed in and exposed as `this.locators`.
//
// Generic <L> lets each page keep full type-safety for its own locators:
//   class CartPage extends BasePage<CartPageLocators>
// =====================================================================
import { Page } from '@playwright/test';
import { BasePageLocators } from '../locators';

export abstract class BasePage<L extends BasePageLocators = BasePageLocators> {
  constructor(
    readonly page: Page,
    readonly locators: L
  ) {}

  async goToCart(): Promise<void> {
    await this.locators.cartLink.click();
  }
}
