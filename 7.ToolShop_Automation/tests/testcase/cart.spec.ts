import { test, expect } from '@base/customfixture';
import testData from '@testdata/testdata.json';

test.describe('Shopping cart', () => {
  test('CART-001 Add product to cart', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.expectCartBadge(testData.cart.defaultQuantity);
  });

  test('CART-002 Add multiple products', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.addProductAtToCart(1);
        await cart.openCart();
        await cart.expectLineCount(testData.cart.multipleProducts);
  });

  test('CART-003 View shopping cart', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.expectLineCount(testData.cart.defaultQuantity);
  });

  test('CART-004 Verify product details in cart', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        const item = await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.expectLineContains(0, item.name);
        await cart.expectLineQuantity(0, testData.cart.defaultQuantity);
  });

  test('CART-005 Update product quantity', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.setLineQuantity(0, testData.cart.updatedQuantity);
        await cart.expectLineQuantity(0, testData.cart.updatedQuantity);
  });

  test('CART-006 Remove product from cart', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.removeLine(0);
        await cart.expectLineCount(0);
  });

  test('CART-007 Verify empty cart', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.addProductAtToCart(1);
        await cart.openCart();
        await cart.removeLine(0);
        await cart.removeLine(0);
        await cart.expectLineCount(0);
  });

  test('CART-008 Verify cart subtotal', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        const first = await cart.addProductAtToCart(0);
        const second = await cart.addProductAtToCart(1);
        await cart.openCart();
        await cart.expectTotalEquals(first.price + second.price);
  });

  test('CART-009 Verify cart total', { annotation: { type: 'pending-validation', description: 'applicable charges (shipping, tax) are not captured; test checks the total is not below the item subtotal' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        const first = await cart.addProductAtToCart(0);
        const second = await cart.addProductAtToCart(1);
        await cart.openCart();
        await cart.expectTotalAtLeast(first.price + second.price);
  });

  test('CART-010 Verify cart after refresh', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.reload('cart page');
        await cart.expectLineCount(testData.cart.defaultQuantity);
  });

  test('CART-011 Verify cart after re-login', { annotation: { type: 'pending-validation', description: 'cart persistence across sign-in is not captured; expected behaviour follows the application' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const login = OpenApp.loginPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await login.signInAsCustomer();
        await cart.openCart();
        await cart.expectLineCount(testData.cart.defaultQuantity);
  });

  test('CART-012 Add product beyond available stock', { annotation: { type: 'pending-validation', description: 'stock limit and its message are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.setLineQuantity(0, 999);
        await cart.expectLineQuantityLimited(0, 999);
  });
});
