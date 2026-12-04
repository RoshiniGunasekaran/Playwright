import { Page } from '@playwright/test';
import { LoginPage } from '@pages/loginpage';
import { InventoryPage } from '@pages/inventorypage';
import { ProductDetailsPage } from '@pages/productdetailspage';
import { CartPage } from '@pages/cartpage';
import { CheckoutPage } from '@pages/checkoutpage';
import { ConfirmationPage } from '@pages/confirmationpage';

/** Every page object the tests can use. */
export interface Pages {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  productDetailsPage: ProductDetailsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  confirmationPage: ConfirmationPage;
}

/** Creates all page objects for one Playwright page. */
export function createPages(page: Page): Pages {
  return {
    loginPage: new LoginPage(page),
    inventoryPage: new InventoryPage(page),
    productDetailsPage: new ProductDetailsPage(page),
    cartPage: new CartPage(page),
    checkoutPage: new CheckoutPage(page),
    confirmationPage: new ConfirmationPage(page),
  };
}
