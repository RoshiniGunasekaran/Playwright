import { CommonUtils } from '@ui/utils/commonutils';
import { Locators } from '@locators/locators';
import { routes } from '@constants/routes';

/**
 * Toolshop-specific helpers shared by the page classes.
 * Used by more than one page: opening the cart and checking the cart badge.
 */
export class ApplicationUtils extends CommonUtils {
  async openCart(): Promise<void> {
    await this.click(Locators.cartLink, 'cart link');
    await this.waitForUrlContains(routes.cart, 'cart page');
  }

  async expectCartBadge(count: number): Promise<void> {
    await this.assertText(Locators.cartBadge, String(count), 'cart badge');
  }
}