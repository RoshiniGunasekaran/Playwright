import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { InventoryPage } from '@pages/inventorypage';
import { CartPage } from '@pages/cartpage';
import { CheckoutPage } from '@pages/checkoutpage';

export class PageObjectFactory {
  private readonly page: Page;
  private loginPageObj?: LoginPage;
  private inventoryPageObj?: InventoryPage;
  private cartPageObj?: CartPage;
  private checkoutPageObj?: CheckoutPage;

  constructor(page: Page) {
    this.page = page;
  }

  // Changed from private to public so tests can call them
  public loginPage(): LoginPage {
    if (!this.loginPageObj) {
      this.loginPageObj = new LoginPage(this.page);
    }
    return this.loginPageObj;
  }

  public inventoryPage(): InventoryPage {
    if (!this.inventoryPageObj) {
      this.inventoryPageObj = new InventoryPage(this.page);
    }
    return this.inventoryPageObj;
  }

  public cartPage(): CartPage {
    if (!this.cartPageObj) {
      this.cartPageObj = new CartPage(this.page);
    }
    return this.cartPageObj;
  }

  public checkoutPage(): CheckoutPage {
    if (!this.checkoutPageObj) {
      this.checkoutPageObj = new CheckoutPage(this.page);
    }
    return this.checkoutPageObj;
  }
}