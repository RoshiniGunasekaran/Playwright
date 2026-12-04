import { Locator } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { locators } from '@locators/locators';

export class ProductDetailsPage extends ApplicationUtils {
  async waitUntilLoaded(): Promise<void> {
    await this.page.waitForURL(/inventory-item\.html/);
  }

  nameLocator(): Locator {
    return this.locate(locators.common.itemName);
  }
}
