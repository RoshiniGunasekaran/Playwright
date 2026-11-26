// =====================================================================
// bdd/support/world.ts
// PURPOSE : The "World" is a box that Cucumber creates fresh for EVERY
//           scenario. It carries the browser page and the page objects
//           from one step to the next, so steps can share them.
//
// Page objects come from the PageObjectFactory - the SAME factory and the
// SAME page classes the Playwright tests use. No locator is written twice.
// =====================================================================
import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { BrowserContext, Page } from '@playwright/test';
import { PageObjectFactory } from '../../src/factories/PageObjectFactory';
import {
  LoginPage,
  InventoryPage,
  ProductDetailsPage,
  CartPage,
  CheckoutInfoPage,
  CheckoutOverviewPage,
  CheckoutCompletePage,
  MenuComponent,
} from '../../src/pages';

export class CustomWorld extends World {
  // These are filled in by hooks.ts before each scenario starts.
  context!: BrowserContext;
  page!: Page;
  pages!: PageObjectFactory;

  // Remember which products this scenario added (used to check totals).
  addedProductNames: string[] = [];

  constructor(options: IWorldOptions) {
    super(options);
  }

  // Shortcuts so step definitions can keep writing `this.cartPage`.
  get loginPage(): LoginPage {
    return this.pages.loginPage;
  }
  get inventoryPage(): InventoryPage {
    return this.pages.inventoryPage;
  }
  get productDetailsPage(): ProductDetailsPage {
    return this.pages.productDetailsPage;
  }
  get cartPage(): CartPage {
    return this.pages.cartPage;
  }
  get checkoutInfoPage(): CheckoutInfoPage {
    return this.pages.checkoutInfoPage;
  }
  get checkoutOverviewPage(): CheckoutOverviewPage {
    return this.pages.checkoutOverviewPage;
  }
  get checkoutCompletePage(): CheckoutCompletePage {
    return this.pages.checkoutCompletePage;
  }
  get menu(): MenuComponent {
    return this.pages.menu;
  }

  // Called by hooks.ts: store the page and build a factory around it.
  createPageObjects(page: Page): void {
    this.page = page;
    this.pages = new PageObjectFactory(page);
  }
}

setWorldConstructor(CustomWorld);
