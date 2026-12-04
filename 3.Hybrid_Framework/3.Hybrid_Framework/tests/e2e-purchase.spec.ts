import { test } from '../fixtures/test-fixtures';
import { readJson } from '../utils/dataReader';
import { sumPrices, randomName, randomPostalCode } from '../utils/helpers';
import { CheckoutData, ProductData } from '../utils/types';

const productData = readJson<ProductData>('products.json');
const checkoutData = readJson<CheckoutData>('checkout-data.json');

// One full journey: products -> cart -> checkout -> order complete -> back home.
// test.step() groups the lines in the HTML report, so it is easy to see where it failed.
test.describe('End to End Purchase', () => {
    test('buy 3 products with random customer details', { tag: '@e2e' }, async ({ loggedInInventoryPage, cartPage, checkoutPage }) => {
        const productsToBuy = [productData.backpack, productData.bikeLight, productData.boltTShirt];

        await test.step('Add 3 products to the cart', async () => {
            for (const product of productsToBuy) {
                await loggedInInventoryPage.addProductToCart(product.name);
            }
            await loggedInInventoryPage.verifyCartBadgeCount(productsToBuy.length);
        });

        await test.step('Check the cart page', async () => {
            await loggedInInventoryPage.openCart();
            await cartPage.verifyCartPageLoaded();
            await cartPage.verifyCartItemCount(productsToBuy.length);
        });

        await test.step('Fill customer details (random data)', async () => {
            await cartPage.clickCheckout();
            await checkoutPage.verifyCustomerInfoPageLoaded();
            await checkoutPage.fillCustomerInformation(randomName('Test'), randomName('User'), randomPostalCode());
            await checkoutPage.clickContinue();
        });

        await test.step('Check the overview page and the total price', async () => {
            await checkoutPage.verifyOverviewPageLoaded();
            for (const product of productsToBuy) {
                await checkoutPage.verifyProductInSummary(product.name);
            }
            const expectedTotal = sumPrices(productsToBuy.map(product => product.price));
            await checkoutPage.verifyItemTotal(expectedTotal);
        });

        await test.step('Finish the order', async () => {
            await checkoutPage.clickFinish();
            await checkoutPage.verifyOrderComplete(checkoutData.messages.thankYou);
            await checkoutPage.clickBackHome();
            await loggedInInventoryPage.verifyInventoryPageLoaded();
            await loggedInInventoryPage.verifyCartBadgeNotVisible();
        });
    });
});
