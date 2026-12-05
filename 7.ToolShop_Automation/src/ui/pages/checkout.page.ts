import { expect } from '@playwright/test';
import testData from '@testdata/testdata.json';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { createLogger } from '@ui/utils/logger';
import { Locators } from '@locators/locators';
import { routes } from '@constants/routes';

const log = createLogger('CheckoutPage');

export class CheckoutPage extends ApplicationUtils {
  /** TC-CHK-002 */
  async expectOnCheckoutPage(): Promise<void> {
    log.info('Verifying checkout page is open');
    await this.waitForUrlContains(routes.checkout, 'checkout page');
  }

  /** TC-CHK-003: guests see the sign-in form at checkout step 1. */
  async expectGuestSignInFormVisible(): Promise<void> {
    log.info('Verifying guest sign-in form is shown');
    await this.assertVisible(Locators.loginEmail, 'login email');
    await this.assertVisible(Locators.loginPassword, 'login password');
    await this.assertVisible(Locators.loginSubmit, 'login button');
  }

  async fillAddress(): Promise<void> {
    log.info('Filling checkout address');
    const address = testData.checkout;
    await this.fill(Locators.street, address.street, 'street');
    await this.fill(Locators.city, address.city, 'city');
    await this.fill(Locators.state, address.state, 'state');
    await this.fill(Locators.postcode, address.postcode, 'postcode');
    await this.selectByLabel(Locators.country, address.country, 'country');
    await this.fill(Locators.phone, address.phone, 'phone');
  }

  async clearAddress(): Promise<void> {
    log.info('Clearing required address fields');
    await this.clear(Locators.street, 'street');
    await this.clear(Locators.city, 'city');
    await this.clear(Locators.postcode, 'postcode');
  }

  async clickNext(): Promise<void> {
    await this.click(Locators.checkoutNext, 'next step button');
  }

  async expectAddressFormVisible(): Promise<void> {
    await this.assertVisible(Locators.street, 'street');
    await this.assertVisible(Locators.city, 'city');
    await this.assertVisible(Locators.postcode, 'postcode');
  }

  async expectRequiredFieldErrors(): Promise<void> {
    await this.assertCountGreaterThan(Locators.fieldError, 0, 'required field errors');
  }

  async expectPaymentStep(): Promise<void> {
    log.info('Verifying payment step is shown');
    await this.assertVisible(Locators.paymentMethod, 'payment method');
  }

  async selectPaymentMethod(): Promise<void> {
    log.info(`Selecting payment method ${testData.payment.method}`);
    await this.selectByLabel(Locators.paymentMethod, testData.payment.method, 'payment method');
  }

  async placeOrder(): Promise<void> {
    log.info('Placing order');
    await this.click(Locators.confirmOrder, 'place order button');
  }

  async expectOrderConfirmed(): Promise<void> {
    await this.assertVisible(Locators.orderConfirmation, 'order confirmation');
  }

  /** Completes address, payment and order placement for a signed-in customer. */
  async completeOrder(): Promise<void> {
    await this.fillAddress();
    await this.clickNext();
    await this.selectPaymentMethod();
    await this.placeOrder();
  }

  async goBackToPreviousStep(): Promise<void> {
    log.info('Going back to the previous checkout step');
    await this.goBack('previous checkout step');
  }

  async expectTotalMatches(total: number): Promise<void> {
    const text = await this.getTextByLocator(Locators.cartTotal, 'checkout total');
    expect(Number(text.replace(/[^0-9.]/g, ''))).toBeCloseTo(total, 2);
  }
}
