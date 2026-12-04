import { Locator } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { locators } from '@locators/locators';
import { routes } from '@constants/routes';

export class InventoryPage extends ApplicationUtils {
  async waitUntilLoaded(): Promise<void> {
    await this.waitForPath(routes.inventory);
    await this.waitForVisible(locators.common.title);
  }

  async addProductToCart(itemName: string): Promise<void> {
    await this.click(locators.inventory.addToCartButton(this.toSlug(itemName)));
  }

  async removeProductFromCart(itemName: string): Promise<void> {
    await this.click(locators.common.removeButton(this.toSlug(itemName)));
  }

  /** Pass a value from sortOptions, for example sortOptions.nameAZ. */
  async sortBy(optionValue: string): Promise<void> {
    await this.selectOption(locators.inventory.sortDropdown, optionValue);
  }

  async openProduct(itemName: string): Promise<void> {
    await this.locate(locators.common.itemName).filter({ hasText: itemName }).click();
  }

  sortDropdownLocator(): Locator {
    return this.locate(locators.inventory.sortDropdown);
  }

  productNamesLocator(): Locator {
    return this.locate(locators.common.itemName);
  }

  productPricesLocator(): Locator {
    return this.locate(locators.common.itemPrice);
  }
}
