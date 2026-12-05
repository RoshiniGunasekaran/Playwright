import { test, expect } from '@base/customfixture';
import testData from '@testdata/testdata.json';

test.describe('Checkout', () => {
  test('CART-013 Proceed to checkout', { annotation: { type: 'pending-validation', description: 'checkout steps are not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.proceedToCheckout();
        await checkout.expectOnCheckoutPage();
  });

  test('CART-014 Checkout without login', { annotation: { type: 'pending-validation', description: 'checkout steps are not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.proceedToCheckout();
        await checkout.expectGuestSignInFormVisible();
  });

  test('CART-015 Verify address form', { annotation: { type: 'pending-validation', description: 'checkout steps are not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.proceedToCheckout();
        await checkout.expectAddressFormVisible();
  });

  test('CART-016 Submit checkout with missing address', { annotation: { type: 'pending-validation', description: 'checkout steps are not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.proceedToCheckout();
        await checkout.clearAddress();
        await checkout.clickNext();
        await checkout.expectRequiredFieldErrors();
  });

  test('CART-017 Submit checkout with valid address', { annotation: { type: 'pending-validation', description: 'checkout steps are not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.proceedToCheckout();
        await checkout.fillAddress();
        await checkout.clickNext();
        await checkout.expectPaymentStep();
  });

  test('CART-018 Verify payment options', { annotation: { type: 'pending-validation', description: 'checkout steps are not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.proceedToCheckout();
        await checkout.fillAddress();
        await checkout.clickNext();
        await checkout.expectPaymentStep();
        await checkout.selectPaymentMethod();
  });

  test('CART-019 Complete checkout with valid payment', { annotation: { type: 'pending-validation', description: 'places a demo order with Cash on Delivery (approved for isolated test data); confirmation text not captured' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.proceedToCheckout();
        await checkout.completeOrder();
        await checkout.expectOrderConfirmed();
  });

  test('CART-020 Handle payment failure or cancellation', { annotation: { type: 'pending-validation', description: 'the payment-failure flow is not captured; the test checks that cancelling leaves the cart intact' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.proceedToCheckout();
        await checkout.fillAddress();
        await checkout.clickNext();
        await checkout.goBackToPreviousStep();
        await cart.openCart();
        await cart.expectLineCount(testData.cart.defaultQuantity);
  });

  test('CART-021 Prevent duplicate order submission', { annotation: { type: 'pending-validation', description: 'places demo orders (approved for isolated test data); double-submit behaviour is pending validation' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        const orders = OpenApp.ordersPage();
        await orders.openInvoices();
        const before = await orders.getInvoiceCount();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.proceedToCheckout();
        await checkout.fillAddress();
        await checkout.clickNext();
        await checkout.selectPaymentMethod();
        await checkout.placeOrder();
        await checkout.placeOrder();
        await orders.openInvoices();
        expect(await orders.getInvoiceCount()).toBe(before + 1);
  });

  test('CART-022 Verify order total at checkout', { annotation: { type: 'pending-validation', description: 'checkout steps are not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        const total = await cart.getCartTotal();
        await cart.proceedToCheckout();
        await checkout.fillAddress();
        await checkout.clickNext();
        await checkout.expectTotalMatches(total);
  });
});