// =====================================================================
// src/pages/components/MenuComponent.ts
// PURPOSE : The side (burger) menu. A COMPONENT, not a page: it appears
//           on every page after login, so it has its own class.
// =====================================================================
import { Page } from '@playwright/test';
import { MenuComponentLocators } from '../../locators';

export class MenuComponent {
  readonly locators: MenuComponentLocators;

  constructor(readonly page: Page) {
    this.locators = new MenuComponentLocators(page);
  }

  async open(): Promise<void> {
    await this.locators.openButton.click();
  }

  async close(): Promise<void> {
    await this.locators.closeButton.click();
  }

  // Open the menu and click Logout.
  async logout(): Promise<void> {
    await this.open();
    await this.locators.logoutLink.click();
  }

  async goToAllItems(): Promise<void> {
    await this.open();
    await this.locators.allItemsLink.click();
  }

  async resetAppState(): Promise<void> {
    await this.open();
    await this.locators.resetAppStateLink.click();
  }
}
