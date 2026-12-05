import { Page } from '@playwright/test';
import { LoginPage } from './login.page';
import { RegisterPage } from './register.page';
import { HomePage } from './home.page';
import { ProductDetailPage } from './product-detail.page';
import { CartPage } from './cart.page';
import { CheckoutPage } from './checkout.page';
import { ContactPage } from './contact.page';
import { OrdersPage } from './orders.page';
import { AccountPage } from './account.page';
import { AdminPage } from './admin.page';

export class PageObjectFactory {
  private readonly page: Page;
  private loginPageObj?: LoginPage;
  private registerPageObj?: RegisterPage;
  private homePageObj?: HomePage;
  private productDetailPageObj?: ProductDetailPage;
  private cartPageObj?: CartPage;
  private checkoutPageObj?: CheckoutPage;
  private contactPageObj?: ContactPage;
  private ordersPageObj?: OrdersPage;
  private accountPageObj?: AccountPage;
  private adminPageObj?: AdminPage;

  constructor(page: Page) {
    this.page = page;
  }

  public loginPage(): LoginPage {
    if (!this.loginPageObj) {
      this.loginPageObj = new LoginPage(this.page);
    }
    return this.loginPageObj;
  }

  public registerPage(): RegisterPage {
    if (!this.registerPageObj) {
      this.registerPageObj = new RegisterPage(this.page);
    }
    return this.registerPageObj;
  }

  public homePage(): HomePage {
    if (!this.homePageObj) {
      this.homePageObj = new HomePage(this.page);
    }
    return this.homePageObj;
  }

  public productDetailPage(): ProductDetailPage {
    if (!this.productDetailPageObj) {
      this.productDetailPageObj = new ProductDetailPage(this.page);
    }
    return this.productDetailPageObj;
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

  public contactPage(): ContactPage {
    if (!this.contactPageObj) {
      this.contactPageObj = new ContactPage(this.page);
    }
    return this.contactPageObj;
  }

  public ordersPage(): OrdersPage {
    if (!this.ordersPageObj) {
      this.ordersPageObj = new OrdersPage(this.page);
    }
    return this.ordersPageObj;
  }

  public accountPage(): AccountPage {
    if (!this.accountPageObj) {
      this.accountPageObj = new AccountPage(this.page);
    }
    return this.accountPageObj;
  }

  public adminPage(): AdminPage {
    if (!this.adminPageObj) {
      this.adminPageObj = new AdminPage(this.page);
    }
    return this.adminPageObj;
  }
}
