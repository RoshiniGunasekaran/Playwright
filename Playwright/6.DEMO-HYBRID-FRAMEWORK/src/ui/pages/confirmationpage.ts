import { Locator } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { locators } from '@locators/locators';
import { routes } from '@constants/routes';

export class ConfirmationPage extends ApplicationUtils {
  async waitUntilLoaded(): Promise<void> {
    await this.waitForPath(routes.checkoutComplete);
  }

  async backHome(): Promise<void> {
    await this.click(locators.confirmation.backHomeButton);
  }

  headerLocator(): Locator {
    return this.locate(locators.confirmation.completeHeader);
  }
}
