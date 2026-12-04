// =====================================================================
// src/locators/BasePageLocators.ts
// PURPOSE : Locators for elements shown on EVERY page after login
//           (title, header logo, cart icon + badge, footer).
//           Page-specific locator classes extend this one.
// RULE    : this folder contains selectors ONLY - no clicks, no waits,
//           no assertions. Actions live in src/pages/.
// =====================================================================
import { Page, Locator } from '@playwright/test';

export class BasePageLocators {
  readonly pageTitle: Locator; // e.g. "Products", "Your Cart"
  readonly appLogo: Locator; // "Swag Labs" in the header
  readonly cartLink: Locator; // the cart icon
  readonly cartBadge: Locator; // the small number on the cart icon
  readonly footerText: Locator;
  readonly socialLinks: Locator;

  constructor(protected readonly page: Page) {
    this.pageTitle = page.getByTestId('title');
    this.appLogo = page.locator('.app_logo');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.footerText = page.locator('.footer_copy');
    this.socialLinks = page.locator('.social a');
  }
}
