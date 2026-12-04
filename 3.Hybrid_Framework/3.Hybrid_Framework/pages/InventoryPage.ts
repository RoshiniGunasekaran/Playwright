import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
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
        super(page);
        this.pageTitle = page.locator('.title');
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.shoppingCart = page.locator('#shopping_cart_container');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.productSort = page.locator('.product_sort_container');
        this.productItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
    }

    async goToInventoryPage() {
        await this.open('/inventory.html');
    }

    // Finds one product box using its name. We use this in many methods below.
    private getProduct(productName: string): Locator {
        return this.productItems.filter({ hasText: productName });
    }

    async addProductToCart(productName: string) {
        await this.click(this.getProduct(productName).getByRole('button', { name: 'Add to cart' }), `Add to cart (${productName})`);
    }

    async removeProductFromCart(productName: string) {
        await this.click(this.getProduct(productName).getByRole('button', { name: 'Remove' }), `Remove (${productName})`);
    }

    async openCart() {
        await this.click(this.shoppingCart, 'cart icon');
    }

    async logout() {
        await this.click(this.menuButton, 'menu button');
        await this.click(this.logoutLink, 'logout link');
    }

    async sortProducts(option: string) {
        await this.selectOption(this.productSort, option, 'sort dropdown');
    }

    async getProductNames(): Promise<string[]> {
        return await this.getAllTexts(this.productNames);
    }

    async getProductPrices(): Promise<number[]> {
        const priceTexts = await this.getAllTexts(this.productPrices);
        return priceTexts.map(price => Number(price.replace('$', '')));
    }

    async getPriceOfProduct(productName: string): Promise<number> {
        const priceText = await this.getProduct(productName).locator('.inventory_item_price').innerText();
        return Number(priceText.replace('$', ''));
    }

    async verifyInventoryPageLoaded() {
        await this.verifyUrlContains(/inventory/);
        await this.verifyText(this.pageTitle, 'Products');
    }

    async verifyCartBadgeCount(expectedCount: number) {
        await this.verifyText(this.cartBadge, String(expectedCount));
    }

    async verifyCartBadgeNotVisible() {
        await this.verifyHidden(this.cartBadge);
    }

    async verifyProductCount(expectedCount: number) {
        await expect(this.productItems).toHaveCount(expectedCount);
    }
}
