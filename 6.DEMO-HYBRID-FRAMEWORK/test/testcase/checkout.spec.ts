import { test, expect } from '@base/customfixture';
import type { PageObjectFactory } from '@ui/pages/PageObjectFactory';


async function reachCheckoutStepOne(app: PageObjectFactory): Promise<void> {
  await app.loginPage().loginAsStandardUser();
  await app.inventoryPage().waitUntilLoaded();
  await app.inventoryPage().addBackpackToCart();
  await app.inventoryPage().openCart();
  await app.cartPage().waitUntilLoaded();
  await app.cartPage().proceedToCheckout();
  await app.checkoutPage().waitUntilStepOne();
}

async function reachOverview(app: PageObjectFactory, fill: () => Promise<void>): Promise<void> {
  await reachCheckoutStepOne(app);
  await fill();
  await app.checkoutPage().continueToOverview();
  await app.checkoutPage().waitUntilStepTwo();
}

test.describe('SauceDemo - Checkout', () => {
  test('TC_CHK_001: valid details reach the overview', async ({ OpenApp }) => {
    await reachCheckoutStepOne(OpenApp);
    await OpenApp.checkoutPage().fillValidCustomer();
    await OpenApp.checkoutPage().continueToOverview();
    await OpenApp.checkoutPage().waitUntilStepTwo();
  });

  test('TC_CHK_002: missing first name shows an error', async ({ OpenApp }) => {
    await reachCheckoutStepOne(OpenApp);
    await OpenApp.checkoutPage().fillCustomerMissingFirstName();
    await OpenApp.checkoutPage().continueToOverview();
    await expect(OpenApp.checkoutPage().errorMessageLocator()).toContainText(
      OpenApp.checkoutPage().firstNameRequiredMessage(),
    );
  });

  test('TC_CHK_003: missing last name shows an error', async ({ OpenApp }) => {
    await reachCheckoutStepOne(OpenApp);
    await OpenApp.checkoutPage().fillCustomerMissingLastName();
    await OpenApp.checkoutPage().continueToOverview();
    await expect(OpenApp.checkoutPage().errorMessageLocator()).toContainText(
      OpenApp.checkoutPage().lastNameRequiredMessage(),
    );
  });

  test('TC_CHK_004: missing postal code shows an error', async ({ OpenApp }) => {
    await reachCheckoutStepOne(OpenApp);
    await OpenApp.checkoutPage().fillCustomerMissingPostalCode();
    await OpenApp.checkoutPage().continueToOverview();
    await expect(OpenApp.checkoutPage().errorMessageLocator()).toContainText(
      OpenApp.checkoutPage().postalCodeRequiredMessage(),
    );
  });

  test('TC_CHK_005: Cancel on step one returns to the cart', async ({ OpenApp }) => {
    await reachCheckoutStepOne(OpenApp);
    await OpenApp.checkoutPage().cancel();
    await OpenApp.cartPage().waitUntilLoaded();
  });

  test('TC_CHK_006: overview lists the selected item', async ({ OpenApp }) => {
    await reachOverview(OpenApp, () => OpenApp.checkoutPage().fillValidCustomer());
    await expect(OpenApp.checkoutPage().overviewItemNamesLocator()).toHaveText([
      OpenApp.cartPage().backpackName(),
    ]);
  });

  test('TC_CHK_007: item total, tax and total are correct', async ({ OpenApp }) => {
    await reachOverview(OpenApp, () => OpenApp.checkoutPage().fillValidCustomer());
    await expect(OpenApp.checkoutPage().subtotalLocator()).toContainText(
      OpenApp.checkoutPage().backpackItemTotalText(),
    );
    await expect(OpenApp.checkoutPage().taxLocator()).toContainText(
      OpenApp.checkoutPage().backpackTaxText(),
    );
    await expect(OpenApp.checkoutPage().totalLocator()).toContainText(
      OpenApp.checkoutPage().backpackTotalText(),
    );
  });

  test('TC_CHK_008: Cancel on the overview returns to the product list', async ({ OpenApp }) => {
    await reachOverview(OpenApp, () => OpenApp.checkoutPage().fillValidCustomer());
    await OpenApp.checkoutPage().cancel();
    await OpenApp.inventoryPage().waitUntilLoaded();
  });

  test('TC_CHK_009: finishing the order shows the confirmation', async ({ OpenApp }) => {
    await reachOverview(OpenApp, () => OpenApp.checkoutPage().fillValidCustomer());
    await OpenApp.checkoutPage().finish();
    await OpenApp.checkoutPage().waitUntilConfirmationLoaded();
    await expect(OpenApp.checkoutPage().confirmationHeaderLocator()).toContainText(
      OpenApp.checkoutPage().orderCompleteMessage(),
    );
    await expect(OpenApp.inventoryPage().cartBadgeLocator()).toBeHidden();
  });

  test('TC_CHK_010: Back Home returns to the product list', async ({ OpenApp }) => {
    await reachOverview(OpenApp, () => OpenApp.checkoutPage().fillValidCustomer());
    await OpenApp.checkoutPage().finish();
    await OpenApp.checkoutPage().waitUntilConfirmationLoaded();
    await OpenApp.checkoutPage().backHome();
    await OpenApp.inventoryPage().waitUntilLoaded();
  });
});