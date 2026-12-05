import { test, expect } from '@base/customfixture';
import testData from '@testdata/testdata.json';
import { routes } from '@constants/routes';

test.describe('End-to-end workflows', () => {
  test('E2E-001 Complete customer registration and login', { annotation: { type: 'pending-validation', description: 'post-action success state (redirect, message) is not captured in the screenshots' } }, async ({ OpenApp }) => {
    const register = OpenApp.registerPage();
        const login = OpenApp.loginPage();
        await register.openRegisterPage();
        const email = await register.registerNewUser();
        await register.expectRedirectedToLogin();
        await login.signInWith(email, register.registrationPassword());
        await login.expectLoggedIn();
  });

  test('E2E-002 Complete product search and cart workflow', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        await home.searchFor(testData.search.validTerm);
        const item = await cart.addProductAtToCart(0, false);
        await cart.openCart();
        await cart.expectLineContains(0, item.name);
  });

  test('E2E-003 Complete purchase workflow', { annotation: { type: 'pending-validation', description: 'places a demo order with Cash on Delivery (approved for isolated test data); confirmation text not captured' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        const orders = OpenApp.ordersPage();
        const placed = await cart.placeOrderForFirstProduct();
        await checkout.completeOrder();
        await checkout.expectOrderConfirmed();
  });

  test('E2E-004 Complete order and invoice workflow', { annotation: { type: 'pending-validation', description: 'orders and invoices pages are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        const orders = OpenApp.ordersPage();
        const placed = await cart.placeOrderForFirstProduct();
        await checkout.completeOrder();
        await orders.openInvoices();
        await orders.expectInvoiceListed();
        await orders.openFirstInvoice();
        await orders.expectInvoiceDetailsVisible();
  });

  test('E2E-005 Complete customer profile workflow', { annotation: { type: 'pending-validation', description: 'profile page is not captured in the screenshots' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const account = OpenApp.accountPage();
        await account.openProfile();
        const original = await account.getPhone();
        try {
          await account.updatePhone(testData.profile.updatedPhone);
          await account.saveProfile();
          await account.expectSavedMessage();
          await account.reloadPage();
          await account.expectPhone(testData.profile.updatedPhone);
        } finally {
          await account.updatePhone(original);
          await account.saveProfile();
        }
  });

  test('E2E-006 Complete logout and access-control workflow', { annotation: { type: 'pending-validation', description: 'session behaviour (expiry, refresh, protected routes) is not captured in the screenshots' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        await login.logout();
        await login.expectSignedOut();
        await login.expectLoginRequiredAt(routes.account);
  });

  test('E2E-007 Verify complete cart calculation', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        await home.openHome();
        const first = await cart.addProductAtToCart(0);
        const second = await cart.addProductAtToCart(1);
        await cart.openCart();
        await cart.setLineQuantity(0, testData.cart.updatedQuantity);
        await cart.expectTotalEquals(first.price * testData.cart.updatedQuantity + second.price);
  });

  test('E2E-008 Verify cart recovery workflow', { annotation: { type: 'pending-validation', description: 'cart behaviour is not captured in the screenshots; steps and locators from the existing framework' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        await home.openHome();
        await cart.addProductAtToCart(0);
        await cart.openCart();
        await cart.reload('cart page');
        await cart.proceedToCheckout();
        await checkout.expectOnCheckoutPage();
  });

  test('E2E-009 Verify checkout cancellation workflow', { annotation: { type: 'pending-validation', description: 'payment cancellation flow is not captured; the test checks no order is recorded' } }, async ({ OpenApp }) => {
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
        await checkout.goBackToPreviousStep();
        await orders.openInvoices();
        expect(await orders.getInvoiceCount()).toBe(before);
  });

  test('E2E-010 Verify duplicate order prevention', { annotation: { type: 'pending-validation', description: 'places demo orders (approved for isolated test data); repeat-submit behaviour is pending validation' } }, async ({ OpenApp }) => {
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

  test('E2E-011 Verify cross-browser customer workflow', { annotation: { type: 'pending-validation', description: 'runs once per browser project (Chromium, Firefox, WebKit); Firefox and WebKit need their binaries installed' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        const orders = OpenApp.ordersPage();
        const placed = await cart.placeOrderForFirstProduct();
        await checkout.completeOrder();
        await checkout.expectOrderConfirmed();
        expect(test.info().project.name).toMatch(/chromium|firefox|webkit/);
  });

  test('E2E-012 Verify responsive customer workflow', async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.setViewportSize(390, 844);
        await home.searchFor(testData.search.validTerm);
        await home.expectProductNamesContain(testData.search.validTerm);
  });
});
