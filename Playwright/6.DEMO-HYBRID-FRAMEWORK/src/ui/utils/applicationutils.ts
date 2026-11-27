import { Locator } from '@playwright/test';
import { CommonUtils } from '@ui/utils/commonutils';
import { locators } from '@locators/locators';
import { routes } from '@constants/routes';

/**
 * SauceDemo-specific helpers. Builds on the generic CommonUtils methods.
 * Every page class extends this class.
 */
export class ApplicationUtils extends CommonUtils {
  /** 'Sauce Labs Backpack' -> 'sauce-labs-backpack' (matches the data-test attributes). */
  protected toSlug(itemName: string): string {
    return itemName.toLowerCase().replace(/\s+/g, '-');
  }

  cartBadgeLocator(): Locator {
    return this.locate(locators.common.cartBadge);
  }

  errorMessageLocator(): Locator {
    return this.locate(locators.common.errorMessage);
  }

  async openCart(): Promise<void> {
    await this.click(locators.common.cartLink);
    await this.waitForPath(routes.cart);
  }

  protected async openMenu(): Promise<void> {
    await this.click(locators.common.menuButton);
  }

  async resetAppState(): Promise<void> {
    await this.openMenu();
    await this.click(locators.common.resetAppStateLink);
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.click(locators.common.logoutLink);
    await this.waitForPath(routes.login);
  }
}
