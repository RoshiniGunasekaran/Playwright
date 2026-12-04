import { Locator } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { locators } from '@locators/locators';
import { routes } from '@constants/routes';
import { sortOptions } from '@constants/sortoptions';
import { formatPrice } from '@ui/utils/formatters';
import { testData } from '@testdata/testdata';

export class InventoryPage extends ApplicationUtils {
  async waitUntilLoaded(): Promise<void> {
    await this.waitForPath(routes.inventory);
    await this.waitForVisible(locators.title, 'page title');
  }

  async addBackpackToCart(): Promise<void> {
    await this.addToCart(testData.inventory.items.backpack.name);
  }

  async addBikeLightToCart(): Promise<void> {
    await this.addToCart(testData.inventory.items.bikeLight.name);
  }

  async removeBackpackFromCart(): Promise<void> {
    await this.removeFromCart(testData.inventory.items.backpack.name);
  }

  async sortNameAZ(): Promise<void> {
    await this.sortBy(sortOptions.nameAZ);
  }

  async sortNameZA(): Promise<void> {
    await this.sortBy(sortOptions.nameZA);
  }

  async sortPriceLowToHigh(): Promise<void> {
    await this.sortBy(sortOptions.priceLowToHigh);
  }

  async sortPriceHighToLow(): Promise<void> {
    await this.sortBy(sortOptions.priceHighToLow);
  }

  async openBackpackDetails(): Promise<void> {
    await this.click(
      `${locators.itemName}:has-text("${testData.inventory.items.backpack.name}")`,
      'backpack details',
    );
  }

  async waitUntilProductDetailsLoaded(): Promise<void> {
    await this.waitForPath(routes.productDetails);
  }

  async resetAppState(): Promise<void> {
    await this.click(locators.menuButton, 'menu button');
    await this.click(locators.resetAppStateLink, 'reset app state link');
  }

  async logout(): Promise<void> {
    await this.click(locators.menuButton, 'menu button');
    await this.click(locators.logoutLink, 'logout link');
  }

  cartBadgeLocator(): Locator {
    return this.locate(locators.cartBadge);
  }

  sortDropdownLocator(): Locator {
    return this.locate(locators.sortDropdown);
  }

  productNamesLocator(): Locator {
    return this.locate(locators.itemName);
  }

  productPricesLocator(): Locator {
    return this.locate(locators.itemPrice);
  }

  productDetailsNameLocator(): Locator {
    return this.locate(locators.itemName);
  }

  catalogCount(): number {
    return testData.inventory.catalog.length;
  }

  expectedNamesAZ(): string[] {
    return testData.inventory.catalog.map((item) => item.name).sort();
  }

  expectedNamesZA(): string[] {
    return this.expectedNamesAZ().reverse();
  }

  expectedPricesLowToHigh(): string[] {
    return testData.inventory.catalog
      .map((item) => item.price)
      .sort((a, b) => a - b)
      .map(formatPrice);
  }

  expectedPricesHighToLow(): string[] {
    return testData.inventory.catalog
      .map((item) => item.price)
      .sort((a, b) => b - a)
      .map(formatPrice);
  }

  sortValueNameAZ(): string {
    return sortOptions.nameAZ;
  }

  sortValueNameZA(): string {
    return sortOptions.nameZA;
  }

  sortValuePriceLowToHigh(): string {
    return sortOptions.priceLowToHigh;
  }

  sortValuePriceHighToLow(): string {
    return sortOptions.priceHighToLow;
  }

  private async addToCart(itemName: string): Promise<void> {
    await this.click(locators.addToCartButton(this.toSlug(itemName)), `add ${itemName} to cart`);
  }

  private async removeFromCart(itemName: string): Promise<void> {
    await this.click(locators.removeButton(this.toSlug(itemName)), `remove ${itemName}`);
  }
  private async sortBy(optionValue: string): Promise<void> {
  await this.selectByValue(locators.sortDropdown, optionValue, 'sort dropdown');
}
backpackName(): string {
  return testData.inventory.items.backpack.name;
}
}