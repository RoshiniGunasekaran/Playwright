import { Locator } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { locators } from '@locators/locators';
import { routes } from '@constants/routes';
import { messages } from '@constants/messages';
import { formatPrice } from '@ui/utils/formatters';
import { UserData } from '@testdata/userdata';
import { testData } from '@testdata/testdata';

export class CheckoutPage extends ApplicationUtils {
  async waitUntilStepOne(): Promise<void> {
    await this.waitForPath(routes.checkoutStepOne);
  }

  async waitUntilStepTwo(): Promise<void> {
    await this.waitForPath(routes.checkoutStepTwo);
  }

  async waitUntilConfirmationLoaded(): Promise<void> {
    await this.waitForPath(routes.checkoutComplete);
  }

  async fillValidCustomer(): Promise<void> {
    await this.fillCustomer(UserData.customerFirstName, UserData.customerLastName, UserData.customerPostalCode);
  }

  async fillCustomerMissingFirstName(): Promise<void> {
    await this.fillCustomer('', UserData.customerLastName, UserData.customerPostalCode);
  }

  async fillCustomerMissingLastName(): Promise<void> {
    await this.fillCustomer(UserData.customerFirstName, '', UserData.customerPostalCode);
  }

  async fillCustomerMissingPostalCode(): Promise<void> {
    await this.fillCustomer(UserData.customerFirstName, UserData.customerLastName, '');
  }

  async continueToOverview(): Promise<void> {
    await this.click(locators.continueButton, 'continue button');
  }

  /** Cancel works on both checkout steps; the spec checks where the user lands. */
  async cancel(): Promise<void> {
    await this.click(locators.cancelButton, 'cancel button');
  }

  async finish(): Promise<void> {
    await this.click(locators.finishButton, 'finish button');
  }

  async backHome(): Promise<void> {
    await this.click(locators.backHomeButton, 'back home button');
  }

  firstNameLocator(): Locator {
    return this.locate(locators.firstNameInput);
  }

  errorMessageLocator(): Locator {
    return this.locate(locators.errorMessage);
  }

  overviewItemNamesLocator(): Locator {
    return this.locate(locators.itemName);
  }

  subtotalLocator(): Locator {
    return this.locate(locators.subtotalLabel);
  }

  taxLocator(): Locator {
    return this.locate(locators.taxLabel);
  }

  totalLocator(): Locator {
    return this.locate(locators.totalLabel);
  }

  confirmationHeaderLocator(): Locator {
    return this.locate(locators.completeHeader);
  }

  firstNameRequiredMessage(): string {
    return messages.checkout.firstNameRequired;
  }

  lastNameRequiredMessage(): string {
    return messages.checkout.lastNameRequired;
  }

  postalCodeRequiredMessage(): string {
    return messages.checkout.postalCodeRequired;
  }

  orderCompleteMessage(): string {
    return messages.checkout.orderComplete;
  }

  backpackItemTotalText(): string {
    return formatPrice(testData.checkout.backpackTotals.itemTotal);
  }

  backpackTaxText(): string {
    return formatPrice(testData.checkout.backpackTotals.tax);
  }

  backpackTotalText(): string {
    return formatPrice(testData.checkout.backpackTotals.total);
  }

  private async fillCustomer(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fill(locators.firstNameInput, firstName, 'first name');
    await this.fill(locators.lastNameInput, lastName, 'last name');
    await this.fill(locators.postalCodeInput, postalCode, 'postal code');
  }
}