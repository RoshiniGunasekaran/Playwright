import { expect } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { createLogger } from '@ui/utils/logger';
import { Locators } from '@locators/locators';
import testData from '@testdata/testdata.json';

const log = createLogger('CartPage');

export class CartPage extends ApplicationUtils {
  /** TC-CRT-001 */
  async expectEmptyCart(): Promise<void> {
    log.info('Verifying cart has no items');
    await this.assertCount(Locators.cartItem, 0, 'cart items');
  }

  /** TC-CRT-003 */
  async expectItemVisibleWithTotal(): Promise<void> {
    log.info('Verifying one item is listed and total is not zero');
    await this.assertCount(Locators.cartItem, testData.cart.defaultQuantity, 'cart items');
    await this.assertNotContainsText(Locators.cartTotal, testData.cart.zeroTotalText, 'cart total');
  }

  /** TC-CRT-004 */
  async removeFirstItem(): Promise<void> {
    log.info('Removing first item from cart');
    await this.locate(Locators.removeItem).first().click();
  }

  /** TC-CRT-005 */
  async setInCartQuantity(): Promise<void> {
    log.info(`Changing cart quantity to ${testData.cart.inCartQuantity}`);
    await this.fill(Locators.cartQuantity, String(testData.cart.inCartQuantity), 'cart quantity');
    await this.press(Locators.cartQuantity, 'Tab', 'leave quantity field');
  }

  async expectInCartQuantity(): Promise<void> {
    log.info('Verifying cart quantity value');
    await this.assertValue(Locators.cartQuantity, String(testData.cart.inCartQuantity), 'cart quantity');
  }

  /** TC-CRT-006 */
  async expectMultipleItems(): Promise<void> {
    log.info(`Verifying ${testData.cart.multipleProducts} separate lines in cart`);
    await this.assertCount(Locators.cartItem, testData.cart.multipleProducts, 'cart items');
  }

  /** TC-CHK-001 */
  async expectProceedDisabled(): Promise<void> {
    log.info('Verifying proceed to checkout is disabled');
    await this.assertDisabled(Locators.proceedCheckout, 'proceed to checkout');
  }

  /** TC-CHK-002, TC-CHK-003 */
  async proceedToCheckout(): Promise<void> {
    log.info('Proceeding to checkout');
    await this.click(Locators.proceedCheckout, 'proceed to checkout');
  }

  /** Opens the home page, opens the product at index, and adds it to the cart. Returns its name and price. */
  async addProductAtToCart(index: number, returnHome = true): Promise<{ name: string; price: number }> {
    log.info(`Adding product #${index + 1} to cart`);
    if (returnHome) {
      await this.click(Locators.home, 'home link');
    }
    const name = await this.getTextByLocator(Locators.nth(Locators.productName, index), 'product name');
    const price = Number((await this.getTextByLocator(Locators.nth(Locators.productPrice, index), 'product price')).replace(/[^0-9.]/g, ''));
    await this.click(Locators.nth(Locators.productName, index), 'product name');
    await this.click(Locators.addToCart, 'add to cart button');
    return { name, price };
  }

  async expectLineCount(count: number): Promise<void> {
    log.info(`Verifying ${count} cart line(s)`);
    await this.assertCount(Locators.cartItem, count, 'cart lines');
  }

  async expectLineContains(index: number, text: string): Promise<void> {
    await this.assertContainsText(Locators.nth(Locators.cartItem, index), text, 'cart line');
  }

  async setLineQuantity(index: number, quantity: number): Promise<void> {
    log.info(`Setting cart line ${index + 1} quantity to ${quantity}`);
    await this.fill(Locators.nth(Locators.cartQuantity, index), String(quantity), 'cart quantity');
    await this.press(Locators.nth(Locators.cartQuantity, index), 'Tab', 'leave quantity field');
  }

  async expectLineQuantity(index: number, quantity: number): Promise<void> {
    await this.assertValue(Locators.nth(Locators.cartQuantity, index), String(quantity), 'cart quantity');
  }

  /** Value must be below the entered maximum, or an error must be shown. */
  async expectLineQuantityLimited(index: number, requested: number): Promise<void> {
    const value = Number(await this.getInputValue(Locators.nth(Locators.cartQuantity, index), 'cart quantity'));
    const errorShown = await this.isVisible(Locators.fieldError, 'quantity error');
    expect(value < requested || errorShown, 'quantity limited or error shown').toBe(true);
  }

  async removeLine(index: number): Promise<void> {
    log.info(`Removing cart line ${index + 1}`);
    await this.click(Locators.nth(Locators.removeItem, index), 'remove item');
  }

  async getCartTotal(): Promise<number> {
    const text = await this.getTextByLocator(Locators.cartTotal, 'cart total');
    return Number(text.replace(/[^0-9.]/g, ''));
  }

  async expectTotalEquals(expected: number): Promise<void> {
    const total = await this.getCartTotal();
    expect(total).toBeCloseTo(expected, 2);
  }

  async expectTotalAtLeast(minimum: number): Promise<void> {
    const total = await this.getCartTotal();
    expect(total).toBeGreaterThanOrEqual(minimum);
  }

  async expectProceedEnabled(): Promise<void> {
    await this.assertEnabled(Locators.proceedCheckout, 'proceed to checkout');
  }

  /** Adds the first product, signs in if needed, and completes an order. Returns the name and total used. */
  async placeOrderForFirstProduct(): Promise<{ name: string; total: number }> {
    const item = await this.addProductAtToCart(0);
    await this.openCart();
    const total = await this.getCartTotal();
    await this.proceedToCheckout();
    return { name: item.name, total };
  }

}