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
    return this.locate(locators.cartBadge);
  }

  errorMessageLocator(): Locator {
    return this.locate(locators.errorMessage);
  }

  /** Removes one product from the cart. Works on the cart and inventory pages, which share the same remove button. */
  async removeItemFromCart(itemName: string): Promise<void> {
    await this.click(locators.removeButton(this.toSlug(itemName)), `remove ${itemName} from cart`);
  }

  async openCart(): Promise<void> {
    await this.click(locators.cartLink, 'shopping cart link');
    await this.waitForPath(routes.cart);
  }

  protected async openMenu(): Promise<void> {
    await this.click(locators.menuButton, 'menu button');
  }

  async resetAppState(): Promise<void> {
    await this.openMenu();
    await this.click(locators.resetAppStateLink, 'reset app state link');
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.click(locators.logoutLink, 'logout link');
    await this.waitForPath(routes.login);
  }
}