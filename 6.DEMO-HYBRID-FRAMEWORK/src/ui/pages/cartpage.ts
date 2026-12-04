import { Locator } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { locators } from '@locators/locators';
import { routes } from '@constants/routes';
import { formatPrice } from '@ui/utils/formatters';
import { testData } from '@testdata/testdata';

export class CartPage extends ApplicationUtils {
  async waitUntilLoaded(): Promise<void> {
    await this.waitForPath(routes.cart);
    await this.waitForVisible(locators.title, 'page title');
  }

  async continueShopping(): Promise<void> {
    await this.click(locators.continueShoppingButton, 'continue shopping button');
  }

  async proceedToCheckout(): Promise<void> {
    await this.click(locators.checkoutButton, 'checkout button');
  }

  async removeBackpack(): Promise<void> {
    await this.click(
      locators.removeButton(this.toSlug(testData.inventory.items.backpack.name)),
      'remove backpack',
    );
  }

  async removeBackpackFromCart(): Promise<void> {
    await this.removeBackpack();
  }

  backpackName(): string {
    return testData.inventory.items.backpack.name;
  }

  bikeLightName(): string {
    return testData.inventory.items.bikeLight.name;
  }

  backpackQuantity(): string {
    return '1';
  }

  backpackPrice(): string {
    return formatPrice(testData.inventory.items.backpack.price);
  }

  cartItemNamesLocator(): Locator {
    return this.locate(locators.itemName);
  }

  cartItemPricesLocator(): Locator {
    return this.locate(locators.itemPrice);
  }

  cartItemQuantitiesLocator(): Locator {
    return this.locate(locators.itemQuantity);
  }
}