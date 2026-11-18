import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly inventoryTitle: Locator;
    readonly pageTitle: Locator;
    readonly menuButton: Locator;
    readonly logoutLink: Locator;
    readonly shoppingCart: Locator;
    readonly cartBadge: Locator;
    readonly productSort: Locator;
    readonly productItems: Locator;
    readonly productNames: Locator;
    readonly productPrices: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryTitle = page.locator(".app_logo");
        this.pageTitle = page.locator(".title");
        this.menuButton = page.locator("#react-burger-menu-btn");
        this.logoutLink = page.locator("#logout_sidebar_link");
        this.shoppingCart = page.locator("#shopping_cart_container");
        this.cartBadge = page.locator(".shopping_cart_badge");
        this.productSort = page.locator(".product_sort_container");
        this.productItems = page.locator(".inventory_item");
        this.productNames = page.locator(".inventory_item_name");
        this.productPrices = page.locator(".inventory_item_price");
    }

    async addProductToCart(productName: string) {
        await this.productItems.filter({ hasText: productName }).getByRole('button', { name: 'Add to cart' }).click();
    }

    async removeProductFromCart(productName: string) {
        await this.productItems.filter({ hasText: productName }).getByRole('button', { name: 'Remove' }).click();
    }

    async openCart() {
        await this.shoppingCart.click();
    }

    async logout() {
        await this.menuButton.click();
        await this.logoutLink.click();
    }

    async sortProducts(option: string) {
        await this.productSort.selectOption(option);
    }

    async getProductNames(): Promise<string[]> {
        return await this.productNames.allTextContents();
    }

    async getProductPrices(): Promise<number[]> {
        const priceTexts = await this.productPrices.allTextContents();
        return priceTexts.map(price => Number(price.replace('$', '')));
    }

    async verifyInventoryPageLoaded() {
        await expect(this.page).toHaveURL(/inventory/);
        await expect(this.pageTitle).toHaveText('Products');
    }

    async verifyCartBadgeCount(expectedCount: number) {
        await expect(this.cartBadge).toHaveText(String(expectedCount));
    }

    async verifyCartBadgeNotVisible() {
        await expect(this.cartBadge).toBeHidden();
    }
}