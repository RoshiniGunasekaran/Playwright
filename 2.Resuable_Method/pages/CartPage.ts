import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly cartItems: Locator;
    readonly itemNames: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator(".title");
        this.cartItems = page.locator(".cart_item");
        this.itemNames = page.locator(".inventory_item_name");
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    }

    async verifyCartPageLoaded() {
        await expect(this.page).toHaveURL(/cart/);
        await expect(this.pageTitle).toHaveText('Your Cart');
    }

    async getCartItemCount(): Promise<number> {
        return await this.cartItems.count();
    }

    async verifyProductInCart(productName: string) {
        await expect(this.cartItems.filter({ hasText: productName })).toBeVisible();
    }

    async verifyProductNotInCart(productName: string) {
        await expect(this.cartItems.filter({ hasText: productName })).toHaveCount(0);
    }

    async removeProduct(productName: string) {
        await this.cartItems.filter({ hasText: productName }).getByRole('button', { name: 'Remove' }).click();
    }

    async clickContinueShopping() {
        await this.continueShoppingButton.click();
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }
}