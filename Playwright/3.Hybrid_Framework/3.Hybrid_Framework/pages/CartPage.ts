import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
    readonly pageTitle: Locator;
    readonly cartItems: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        super(page);
        this.pageTitle = page.locator('.title');
        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    }

    async verifyCartPageLoaded() {
        await this.verifyUrlContains(/cart/);
        await this.verifyText(this.pageTitle, 'Your Cart');
    }

    async verifyCartItemCount(expectedCount: number) {
        await expect(this.cartItems).toHaveCount(expectedCount);
    }

    async verifyProductInCart(productName: string) {
        await this.verifyVisible(this.cartItems.filter({ hasText: productName }));
    }

    async verifyProductNotInCart(productName: string) {
        await expect(this.cartItems.filter({ hasText: productName })).toHaveCount(0);
    }

    async removeProduct(productName: string) {
        await this.click(this.cartItems.filter({ hasText: productName }).getByRole('button', { name: 'Remove' }), `Remove (${productName})`);
    }

    async clickContinueShopping() {
        await this.click(this.continueShoppingButton, 'Continue Shopping button');
    }

    async clickCheckout() {
        await this.click(this.checkoutButton, 'Checkout button');
    }
}
