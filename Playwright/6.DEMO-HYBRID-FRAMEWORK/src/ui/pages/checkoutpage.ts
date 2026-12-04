import { Locator } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { locators } from '@locators/locators';
import { routes } from '@constants/routes';
import { testData } from '@testdata/testdata.loader';

type Customer = typeof testData.checkout.validCustomer;

export class CheckoutPage extends ApplicationUtils {
  async waitUntilStepOne(): Promise<void> {
    await this.waitForPath(routes.checkoutStepOne);
  }

  async waitUntilStepTwo(): Promise<void> {
    await this.waitForPath(routes.checkoutStepTwo);
  }

  async fillCustomerDetails(customer: Customer): Promise<void> {
    await this.fill(locators.checkout.firstNameInput, customer.firstName);
    await this.fill(locators.checkout.lastNameInput, customer.lastName);
    await this.fill(locators.checkout.postalCodeInput, customer.postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.click(locators.checkout.continueButton);
  }

  /** Cancel works on both checkout steps; the spec checks where the user lands. */
  async cancel(): Promise<void> {
    await this.click(locators.checkout.cancelButton);
  }

  async finish(): Promise<void> {
    await this.click(locators.checkout.finishButton);
  }

  firstNameLocator(): Locator {
    return this.locate(locators.checkout.firstNameInput);
  }

  overviewItemNamesLocator(): Locator {
    return this.locate(locators.common.itemName);
  }

  subtotalLocator(): Locator {
    return this.locate(locators.checkout.subtotalLabel);
  }

  taxLocator(): Locator {
    return this.locate(locators.checkout.taxLabel);
  }

  totalLocator(): Locator {
    return this.locate(locators.checkout.totalLabel);
  }
}
