// src/locators/MenuComponentLocators.ts - selectors for the side (burger) menu.
import { Page, Locator } from '@playwright/test';

export class MenuComponentLocators {
  readonly openButton: Locator;
  readonly closeButton: Locator;
  readonly menuPanel: Locator; // sliding panel (its aria-hidden changes when opened)
  readonly allItemsLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetAppStateLink: Locator;

  constructor(protected readonly page: Page) {
    // These elements have long-standing ids, so we use them here.
    this.openButton = page.locator('#react-burger-menu-btn');
    this.closeButton = page.locator('#react-burger-cross-btn');
    this.menuPanel = page.locator('.bm-menu-wrap');
    this.allItemsLink = page.locator('#inventory_sidebar_link');
    this.aboutLink = page.locator('#about_sidebar_link');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.resetAppStateLink = page.locator('#reset_sidebar_link');
  }
}
