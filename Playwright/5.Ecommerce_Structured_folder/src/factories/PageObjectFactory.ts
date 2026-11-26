// =====================================================================
// src/factories/PageObjectFactory.ts
// PURPOSE : The ONE place that knows how to create page objects.
//           Tests and step definitions ask the factory instead of
//           calling `new XxxPage(page)` themselves.
//
// BEHAVIOUR
//   - Lazy   : a page object is built the first time it is requested.
//   - Cached : later requests return the SAME instance (per factory),
//              so one test / one scenario shares one object per page.
//   - Scoped : a factory wraps ONE Playwright `Page`. A new test or
//              scenario gets a new factory, so nothing leaks between them.
//
// ADDING A NEW PAGE: create <Name>PageLocators + <Name>Page, then add one
//   getter below (and one fixture line in src/fixtures/base-test.ts).
// =====================================================================
import { Page } from '@playwright/test';
import {
  LoginPage,
  InventoryPage,
  ProductDetailsPage,
  CartPage,
  CheckoutInfoPage,
  CheckoutOverviewPage,
  CheckoutCompletePage,
  MenuComponent,
} from '../pages';

type Constructor<T> = new (page: Page) => T;

export class PageObjectFactory {
  private readonly cache = new Map<Constructor<unknown>, unknown>();

  constructor(private readonly page: Page) {}

  // Generic accessor: factory.get(CartPage)
  get<T>(PageClass: Constructor<T>): T {
    if (!this.cache.has(PageClass)) {
      this.cache.set(PageClass, new PageClass(this.page));
    }
    return this.cache.get(PageClass) as T;
  }

  // Named accessors: factory.cartPage  (readable and autocomplete-friendly)
  get loginPage(): LoginPage {
    return this.get(LoginPage);
  }
  get inventoryPage(): InventoryPage {
    return this.get(InventoryPage);
  }
  get productDetailsPage(): ProductDetailsPage {
    return this.get(ProductDetailsPage);
  }
  get cartPage(): CartPage {
    return this.get(CartPage);
  }
  get checkoutInfoPage(): CheckoutInfoPage {
    return this.get(CheckoutInfoPage);
  }
  get checkoutOverviewPage(): CheckoutOverviewPage {
    return this.get(CheckoutOverviewPage);
  }
  get checkoutCompletePage(): CheckoutCompletePage {
    return this.get(CheckoutCompletePage);
  }
  get menu(): MenuComponent {
    return this.get(MenuComponent);
  }
}
