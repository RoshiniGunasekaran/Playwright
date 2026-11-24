import { test } from '../fixtures/test-fixtures';
import { readJson } from '../utils/dataReader';
import { ProductData } from '../utils/types';

const productData = readJson<ProductData>('products.json');

test.describe('Shopping Cart', () => {
    test('cart badge is hidden when cart is empty', { tag: '@regression' }, async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.verifyCartBadgeNotVisible();
    });

    test('add one product to cart', { tag: '@smoke' }, async ({ loggedInInventoryPage, cartPage }) => {
        await loggedInInventoryPage.addProductToCart(productData.backpack.name);
        await loggedInInventoryPage.verifyCartBadgeCount(1);
        await loggedInInventoryPage.openCart();
        await cartPage.verifyCartPageLoaded();
        await cartPage.verifyProductInCart(productData.backpack.name);
    });

    test('add multiple products to cart', { tag: '@regression' }, async ({ loggedInInventoryPage, cartPage }) => {
        await loggedInInventoryPage.addProductToCart(productData.backpack.name);
        await loggedInInventoryPage.addProductToCart(productData.bikeLight.name);
        await loggedInInventoryPage.verifyCartBadgeCount(2);
        await loggedInInventoryPage.openCart();
        await cartPage.verifyCartItemCount(2);
        await cartPage.verifyProductInCart(productData.backpack.name);
        await cartPage.verifyProductInCart(productData.bikeLight.name);
    });

    test('remove product from inventory page', { tag: '@regression' }, async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.addProductToCart(productData.backpack.name);
        await loggedInInventoryPage.removeProductFromCart(productData.backpack.name);
        await loggedInInventoryPage.verifyCartBadgeNotVisible();
    });

    test('remove product from cart page', { tag: '@regression' }, async ({ loggedInInventoryPage, cartPage }) => {
        await loggedInInventoryPage.addProductToCart(productData.backpack.name);
        await loggedInInventoryPage.addProductToCart(productData.bikeLight.name);
        await loggedInInventoryPage.openCart();
        await cartPage.removeProduct(productData.backpack.name);
        await cartPage.verifyProductNotInCart(productData.backpack.name);
        await cartPage.verifyProductInCart(productData.bikeLight.name);
    });

    test('continue shopping returns to inventory page', { tag: '@regression' }, async ({ loggedInInventoryPage, cartPage }) => {
        await loggedInInventoryPage.openCart();
        await cartPage.clickContinueShopping();
        await loggedInInventoryPage.verifyInventoryPageLoaded();
    });
});
