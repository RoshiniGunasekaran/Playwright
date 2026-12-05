import { expect } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { createLogger } from '@ui/utils/logger';
import { Locators } from '@locators/locators';
import { routes } from '@constants/routes';
import { AdminData } from '@testdata/adminData';

const log = createLogger('AdminPage');

export class AdminPage extends ApplicationUtils {
  /** Signs in with the admin account from adminData.ts. Fails clearly while placeholders remain. */
  async loginAsAdmin(): Promise<void> {
    if (!AdminData.isConfigured()) {
      throw new Error('Admin credentials are placeholders. Set adminEmail and adminPassword in adminData.ts.');
    }
    await this.signInWith(AdminData.adminEmail, AdminData.adminPassword);
    await this.expectAdminDashboard();
  }

  async signInWith(email: string, password: string): Promise<void> {
    log.info('Signing in to admin area');
    await this.goto(routes.login, 'login page');
    await this.fill(Locators.loginEmail, email, 'admin email', { sensitive: true });
    await this.fill(Locators.loginPassword, password, 'admin password', { sensitive: true });
    await this.click(Locators.loginSubmit, 'login button');
  }

  async expectLoginRejected(): Promise<void> {
    await this.assertVisible(Locators.loginError, 'login error');
  }

  async expectAdminDashboard(): Promise<void> {
    await this.assertVisible(Locators.adminDashboard, 'admin dashboard');
  }

  async openProducts(): Promise<void> {
    await this.click(Locators.adminProducts, 'admin products');
  }

  async expectProductRecords(): Promise<void> {
    await this.assertCountGreaterThan(Locators.productName, 0, 'product records');
  }

  async createProduct(name: string): Promise<void> {
    log.info(`Creating product ${name}`);
    await this.openProducts();
    await this.click(Locators.addNew, 'add new product');
    await this.fillByLabel('Name', name, 'product name');
    await this.click(Locators.saveButton, 'save product');
  }

  async updateProduct(currentName: string, newName: string): Promise<void> {
    log.info(`Renaming product ${currentName} to ${newName}`);
    await this.openProducts();
    await this.click(Locators.rowAction(currentName, Locators.edit), 'edit product');
    await this.fillByLabel('Name', newName, 'product name');
    await this.click(Locators.saveButton, 'save product');
  }

  async deleteProduct(name: string): Promise<void> {
    log.info(`Deleting product ${name}`);
    await this.openProducts();
    await this.click(Locators.rowAction(name, Locators.delete), 'delete product');
  }

  async expectProductListed(name: string): Promise<void> {
    await this.openProducts();
    await this.assertVisible(Locators.rowByName(name), `product ${name}`);
  }

  async expectProductNotListed(name: string): Promise<void> {
    await this.openProducts();
    await this.assertNotVisible(Locators.rowByName(name), `product ${name}`);
  }

  async openCategoriesAndBrands(): Promise<void> {
    await this.click(Locators.adminCategories, 'admin categories');
    await this.click(Locators.adminBrands, 'admin brands');
  }

  async expectCategoryAndBrandRecords(): Promise<void> {
    await this.assertVisible(Locators.adminCategories, 'admin categories');
    await this.assertVisible(Locators.adminBrands, 'admin brands');
  }

  async expectAdminAccessDenied(): Promise<void> {
    await this.assertNotVisible(Locators.adminDashboard, 'admin dashboard');
  }
}