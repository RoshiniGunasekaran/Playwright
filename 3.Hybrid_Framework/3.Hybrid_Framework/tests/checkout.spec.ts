import { test } from '../fixtures/test-fixtures';
import { readJson } from '../utils/dataReader';
import { CheckoutData, ProductData } from '../utils/types';

const productData = readJson<ProductData>('products.json');
const checkoutData = readJson<CheckoutData>('checkout-data.json');

test.describe('Checkout', () => {
    // Runs before every test: add backpack -> open cart -> click checkout
    test.beforeEach(async ({ loggedInInventoryPage, cartPage, checkoutPage }) => {
        await loggedInInventoryPage.addProductToCart(productData.backpack.name);
        await loggedInInventoryPage.openCart();
        await cartPage.clickCheckout();
        await checkoutPage.verifyCustomerInfoPageLoaded();
    });

    test('complete order with valid information', { tag: '@smoke' }, async ({ checkoutPage }) => {
        const customer = checkoutData.validCustomer;
        await checkoutPage.fillCustomerInformation(customer.firstName, customer.lastName, customer.postalCode);
        await checkoutPage.clickContinue();
        await checkoutPage.verifyOverviewPageLoaded();
        await checkoutPage.verifyProductInSummary(productData.backpack.name);
        await checkoutPage.verifyItemTotal(productData.backpack.price);
        await checkoutPage.clickFinish();
        await checkoutPage.verifyOrderComplete(checkoutData.messages.thankYou);
    });

    // DATA DRIVEN: one test for each row in invalidCustomers (checkout-data.json)
    for (const data of checkoutData.invalidCustomers) {
        test(`checkout error: ${data.testName}`, { tag: '@regression' }, async ({ checkoutPage }) => {
            await checkoutPage.fillCustomerInformation(data.firstName, data.lastName, data.postalCode);
            await checkoutPage.clickContinue();
            await checkoutPage.verifyErrorMessage(data.expectedMessage);
        });
    }

    test('cancel on information page returns to cart', { tag: '@regression' }, async ({ checkoutPage, cartPage }) => {
        await checkoutPage.clickCancel();
        await cartPage.verifyCartPageLoaded();
    });
});
