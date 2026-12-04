import { test, expect } from '../fixtures/test-fixtures';
import { products } from '../test-data/checkout-data';

test.describe('Shopping Cart', () => {
    test('cart badge is hidden when cart is empty', async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.verifyCartBadgeNotVisible();
    });

    test('add one product to cart', async ({ loggedInInventoryPage, cartPage }) => {
        await loggedInInventoryPage.addProductToCart(products.backpack.name);
        await loggedInInventoryPage.verifyCartBadgeCount(1);
        await loggedInInventoryPage.openCart();
        await cartPage.verifyCartPageLoaded();
        await cartPage.verifyProductInCart(products.backpack.name);
    });

    test('add multiple products to cart', async ({ loggedInInventoryPage, cartPage }) => {
        await loggedInInventoryPage.addProductToCart(products.backpack.name);
        await loggedInInventoryPage.addProductToCart(products.bikeLight.name);
        await loggedInInventoryPage.verifyCartBadgeCount(2);
        await loggedInInventoryPage.openCart();
        expect(await cartPage.getCartItemCount()).toBe(2);
        await cartPage.verifyProductInCart(products.backpack.name);
        await cartPage.verifyProductInCart(products.bikeLight.name);
    });

    test('remove product from inventory page', async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.addProductToCart(products.backpack.name);
        await loggedInInventoryPage.removeProductFromCart(products.backpack.name);
        await loggedInInventoryPage.verifyCartBadgeNotVisible();
    });

    test('remove product from cart page', async ({ loggedInInventoryPage, cartPage }) => {
        await loggedInInventoryPage.addProductToCart(products.backpack.name);
        await loggedInInventoryPage.addProductToCart(products.bikeLight.name);
        await loggedInInventoryPage.openCart();
        await cartPage.removeProduct(products.backpack.name);
        await cartPage.verifyProductNotInCart(products.backpack.name);
        await cartPage.verifyProductInCart(products.bikeLight.name);
    });

    test('continue shopping returns to inventory page', async ({ loggedInInventoryPage, cartPage }) => {
        await loggedInInventoryPage.openCart();
        await cartPage.clickContinueShopping();
        await loggedInInventoryPage.verifyInventoryPageLoaded();
    });
});