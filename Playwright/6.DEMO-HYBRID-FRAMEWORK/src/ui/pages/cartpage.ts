import { Locator } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { locators } from '@locators/locators';
import { routes } from '@constants/routes';

export class CartPage extends ApplicationUtils {
  async waitUntilLoaded(): Promise<void> {
    await this.waitForPath(routes.cart);
    await this.waitForVisible(locators.common.title);
  }

  async removeItem(itemName: string): Promise<void> {
    await this.click(locators.common.removeButton(this.toSlug(itemName)));
  }

  async continueShopping(): Promise<void> {
    await this.click(locators.cart.continueShoppingButton);
  }

  async proceedToCheckout(): Promise<void> {
    await this.click(locators.cart.checkoutButton);
  }

  cartItemNamesLocator(): Locator {
    return this.locate(locators.common.itemName);
  }

  cartItemPricesLocator(): Locator {
    return this.locate(locators.common.itemPrice);
  }

  cartItemQuantitiesLocator(): Locator {
    return this.locate(locators.common.itemQuantity);
  }
}
