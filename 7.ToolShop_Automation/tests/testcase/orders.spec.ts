import { test, expect } from '@base/customfixture';

test.describe('Orders and invoices', () => {
  test('ORD-001 View order history', { annotation: { type: 'pending-validation', description: 'orders and invoices pages are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        const orders = OpenApp.ordersPage();
        const placed = await cart.placeOrderForFirstProduct();
        await checkout.completeOrder();
        await orders.openInvoices();
        await orders.expectInvoiceListed();
  });

  test('ORD-002 View order details', { annotation: { type: 'pending-validation', description: 'orders and invoices pages are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        const orders = OpenApp.ordersPage();
        const placed = await cart.placeOrderForFirstProduct();
        await checkout.completeOrder();
        await orders.openInvoices();
        await orders.openFirstInvoice();
        await orders.expectInvoiceDetailsVisible();
  });

  test('ORD-003 Verify order status', { annotation: { type: 'pending-validation', description: 'orders and invoices pages are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        const orders = OpenApp.ordersPage();
        const placed = await cart.placeOrderForFirstProduct();
        await checkout.completeOrder();
        await orders.openInvoices();
        await orders.openFirstInvoice();
        await orders.expectInvoiceContains(/status/i);
  });

  test('ORD-004 Verify order items', { annotation: { type: 'pending-validation', description: 'orders and invoices pages are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        const orders = OpenApp.ordersPage();
        const placed = await cart.placeOrderForFirstProduct();
        await checkout.completeOrder();
        await orders.openInvoices();
        await orders.openFirstInvoice();
        await orders.expectInvoiceContains(placed.name);
  });

  test('ORD-005 Verify order total', { annotation: { type: 'pending-validation', description: 'orders and invoices pages are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        const orders = OpenApp.ordersPage();
        const placed = await cart.placeOrderForFirstProduct();
        await checkout.completeOrder();
        await orders.openInvoices();
        await orders.openFirstInvoice();
        await orders.expectInvoiceContains(placed.total.toFixed(2));
  });

  test('ORD-006 View invoice', { annotation: { type: 'pending-validation', description: 'orders and invoices pages are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        const orders = OpenApp.ordersPage();
        const placed = await cart.placeOrderForFirstProduct();
        await checkout.completeOrder();
        await orders.openInvoices();
        await orders.openFirstInvoice();
        await orders.expectInvoiceDetailsVisible();
  });

  test('ORD-007 Download invoice', { annotation: { type: 'pending-validation', description: 'orders and invoices pages are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const cart = OpenApp.cartPage();
        const checkout = OpenApp.checkoutPage();
        const orders = OpenApp.ordersPage();
        const placed = await cart.placeOrderForFirstProduct();
        await checkout.completeOrder();
        await orders.openInvoices();
        await orders.openFirstInvoice();
        await orders.downloadFirstInvoice(test.info().outputPath('invoice.pdf'));
  });

  test('ORD-008 Prevent unauthorized order access', { annotation: { type: 'pending-validation', description: 'session behaviour (expiry, refresh, protected routes) is not captured in the screenshots' } }, async ({ OpenApp }) => {
    const orders = OpenApp.ordersPage();
        await orders.expectInvoicesNavHidden();
  });
});
