import { expect } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { createLogger } from '@ui/utils/logger';
import { Locators } from '@locators/locators';
import testData from '@testdata/testdata.json';

const log = createLogger('ProductDetailPage');

export class ProductDetailPage extends ApplicationUtils {
  /** TC-PRD-001 */
  async expectDetailsVisible(): Promise<void> {
    log.info('Verifying product details are visible');
    await this.assertVisible(Locators.productName, 'product name');
    await this.assertVisible(Locators.productPrice, 'product price');
    await this.assertVisible(Locators.productDescription, 'product description');
    await this.assertVisible(Locators.productImage, 'product image');
    await this.assertVisible(Locators.addToCart, 'add to cart button');
  }

  /** TC-PRD-002: quantity goes up to the updated value, then back down to the default. */
  async verifyQuantityIncreaseAndDecrease(): Promise<void> {
    log.info('Increasing and decreasing product quantity');
    await this.click(Locators.increaseQuantity, 'quantity plus');
    await this.assertValue(Locators.quantity, String(testData.cart.updatedQuantity), 'quantity after plus');
    await this.click(Locators.decreaseQuantity, 'quantity minus');
    await this.assertValue(Locators.quantity, String(testData.cart.defaultQuantity), 'quantity after minus');
  }

  /** TC-PRD-003 */
  async expectAddToCartVisible(): Promise<void> {
    log.info('Verifying quantity input and Add to cart button are ready');
    await this.assertVisible(Locators.quantity, 'quantity input');
    await this.assertVisible(Locators.addToCart, 'add to cart button');
  }

  async addToCart(): Promise<void> {
    log.info('Adding product to cart');
    await this.click(Locators.addToCart, 'add to cart button');
  }

  /** TC-CRT-002 */
  async expectCartBadgeShowsAddedItem(): Promise<void> {
    log.info('Verifying cart badge shows the added item');
    await this.expectCartBadge(testData.cart.defaultQuantity);
  }

  async expectNameVisible(name: string): Promise<void> {
    log.info(`Verifying product name "${name}"`);
    await this.assertText(Locators.productName, name, 'product name');
  }

  async expectPriceFormatted(): Promise<void> {
    await this.assertContainsText(Locators.productPrice, '$', 'product price');
  }

  async expectDescriptionNotEmpty(): Promise<void> {
    await this.assertNotEmpty(Locators.productDescription, 'product description');
  }

  async expectImageVisible(): Promise<void> {
    await this.assertVisible(Locators.productImage, 'product image');
  }

  async setQuantity(quantity: number): Promise<void> {
    log.info(`Setting quantity to ${quantity}`);
    await this.fill(Locators.quantity, String(quantity), 'quantity');
    await this.press(Locators.quantity, 'Tab', 'leave quantity field');
  }

  async expectQuantity(quantity: number): Promise<void> {
    await this.assertValue(Locators.quantity, String(quantity), 'quantity');
  }

  /** Zero or invalid input must be corrected to at least 1, or an error must be shown. */
  async expectQuantityRejectedOrCorrected(): Promise<void> {
    const value = Number(await this.getInputValue(Locators.quantity, 'quantity'));
    const errorShown = await this.isVisible(Locators.fieldError, 'quantity error');
    expect(value >= 1 || errorShown, 'quantity corrected to at least 1 or an error shown').toBe(true);
  }

  async toggleFavourite(): Promise<void> {
    log.info('Toggling favourite on product');
    await this.click(Locators.favouriteButton, 'favourite button');
  }

  async getProductName(): Promise<string> {
    return this.getTextByLocator(Locators.productName, 'product name');
  }

  async openFavourites(): Promise<void> {
    log.info('Opening favourites');
    await this.click(Locators.favourites, 'favourites link');
  }

  async expectInFavourites(name: string): Promise<void> {
    await this.assertVisible(Locators.nth(Locators.rowByName(name), 0), `favourite ${name}`);
  }

  async expectNotInFavourites(name: string): Promise<void> {
    await this.assertNotVisible(Locators.nth(Locators.rowByName(name), 0), `favourite ${name}`);
  }

  async removeFavourite(name: string): Promise<void> {
    log.info(`Removing favourite ${name}`);
    await this.click(Locators.rowAction(name, Locators.removeFavouriteButton), `remove favourite ${name}`);
  }
}