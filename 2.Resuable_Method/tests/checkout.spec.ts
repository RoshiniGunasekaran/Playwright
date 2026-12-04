import { test } from '../fixtures/test-fixtures';
import { customer, checkoutMessages, products } from '../test-data/checkout-data';

test.describe('Checkout', () => {
    test.beforeEach(async ({ loggedInInventoryPage, cartPage, checkoutPage }) => {
        await loggedInInventoryPage.addProductToCart(products.backpack.name);
        await loggedInInventoryPage.openCart();
        await cartPage.clickCheckout();
        await checkoutPage.verifyCustomerInfoPageLoaded();
    });

    test('complete order with valid information', async ({ checkoutPage }) => {
        await checkoutPage.fillCustomerInformation(customer.valid.firstName, customer.valid.lastName, customer.valid.postalCode);
        await checkoutPage.clickContinue();
        await checkoutPage.verifyOverviewPageLoaded();
        await checkoutPage.verifyProductInSummary(products.backpack.name);
        await checkoutPage.verifyItemTotal(products.backpack.price);
        await checkoutPage.clickFinish();
        await checkoutPage.verifyOrderComplete();
    });

    test('first name is required', async ({ checkoutPage }) => {
        await checkoutPage.fillCustomerInformation(customer.noFirstName.firstName, customer.noFirstName.lastName, customer.noFirstName.postalCode);
        await checkoutPage.clickContinue();
        await checkoutPage.verifyErrorMessage(checkoutMessages.firstNameRequired);
    });

    test('last name is required', async ({ checkoutPage }) => {
        await checkoutPage.fillCustomerInformation(customer.noLastName.firstName, customer.noLastName.lastName, customer.noLastName.postalCode);
        await checkoutPage.clickContinue();
        await checkoutPage.verifyErrorMessage(checkoutMessages.lastNameRequired);
    });

    test('postal code is required', async ({ checkoutPage }) => {
        await checkoutPage.fillCustomerInformation(customer.noPostalCode.firstName, customer.noPostalCode.lastName, customer.noPostalCode.postalCode);
        await checkoutPage.clickContinue();
        await checkoutPage.verifyErrorMessage(checkoutMessages.postalCodeRequired);
    });

    test('cancel on information page returns to cart', async ({ checkoutPage, cartPage }) => {
        await checkoutPage.clickCancel();
        await cartPage.verifyCartPageLoaded();
    });
});