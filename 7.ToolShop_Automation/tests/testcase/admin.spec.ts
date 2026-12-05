import { test, expect } from '@base/customfixture';
import { UserData } from '@testdata/userdata';
import { AdminData } from '@testdata/adminData';

test.describe('Admin management', () => {
  test('ADM-001 Admin login with valid credentials', { annotation: { type: 'pending-validation', description: 'admin pages and admin login are not captured; admin credentials are placeholders until entered in adminData.ts' } }, async ({ OpenApp }) => {
    const admin = OpenApp.adminPage();
        await admin.loginAsAdmin();
  });

  test('ADM-002 Admin login with invalid credentials', { annotation: { type: 'pending-validation', description: 'admin pages and admin login are not captured; admin credentials are placeholders until entered in adminData.ts' } }, async ({ OpenApp }) => {
    const admin = OpenApp.adminPage();
        await admin.signInWith(AdminData.adminEmail, UserData.invalidPassword);
        await admin.expectLoginRejected();
  });

  test('ADM-003 Verify admin dashboard', { annotation: { type: 'pending-validation', description: 'admin pages and admin login are not captured; admin credentials are placeholders until entered in adminData.ts' } }, async ({ OpenApp }) => {
    const admin = OpenApp.adminPage();
        await admin.loginAsAdmin();
        await admin.expectAdminDashboard();
  });

  test('ADM-004 Verify product management', { annotation: { type: 'pending-validation', description: 'admin pages and admin login are not captured; admin credentials are placeholders until entered in adminData.ts' } }, async ({ OpenApp }) => {
    const admin = OpenApp.adminPage();
        await admin.loginAsAdmin();
        await admin.openProducts();
        await admin.expectProductRecords();
  });

  test('ADM-005 Create a product', { annotation: { type: 'pending-validation', description: 'admin pages and admin login are not captured; admin credentials are placeholders until entered in adminData.ts' } }, async ({ OpenApp }) => {
    const admin = OpenApp.adminPage();
        const name = AdminData.newProductName();
        await admin.loginAsAdmin();
        try {
          await admin.createProduct(name);
          await admin.expectProductListed(name);
        } finally {
          await admin.deleteProduct(name);
        }
  });

  test('ADM-006 Update a product', { annotation: { type: 'pending-validation', description: 'admin pages and admin login are not captured; admin credentials are placeholders until entered in adminData.ts' } }, async ({ OpenApp }) => {
    const admin = OpenApp.adminPage();
        const name = AdminData.newProductName();
        const updated = `${name}-updated`;
        await admin.loginAsAdmin();
        try {
          await admin.createProduct(name);
          await admin.updateProduct(name, updated);
          await admin.expectProductListed(updated);
        } finally {
          await admin.deleteProduct(updated);
        }
  });

  test('ADM-007 Delete a test product', { annotation: { type: 'pending-validation', description: 'admin pages and admin login are not captured; admin credentials are placeholders until entered in adminData.ts' } }, async ({ OpenApp }) => {
    const admin = OpenApp.adminPage();
        const name = AdminData.newProductName();
        await admin.loginAsAdmin();
        await admin.createProduct(name);
        await admin.deleteProduct(name);
        await admin.expectProductNotListed(name);
  });

  test('ADM-008 Verify category and brand management', { annotation: { type: 'pending-validation', description: 'admin pages and admin login are not captured; admin credentials are placeholders until entered in adminData.ts' } }, async ({ OpenApp }) => {
    const admin = OpenApp.adminPage();
        await admin.loginAsAdmin();
        await admin.openCategoriesAndBrands();
        await admin.expectCategoryAndBrandRecords();
  });

  test('ADM-009 Verify customer access restriction', { annotation: { type: 'pending-validation', description: 'the admin route for a customer is not captured; the test checks the admin dashboard is not shown' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        const admin = OpenApp.adminPage();
        await login.signInAsCustomer();
        await admin.expectAdminAccessDenied();
  });
});
