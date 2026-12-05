import { test, expect } from '@base/customfixture';
import testData from '@testdata/testdata.json';

test.describe('Product details and favourites', () => {
  test('PRD-001 Open product details', { annotation: { type: 'pending-validation', description: 'product detail page is not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const product = OpenApp.productDetailPage();
        await home.openHome();
        await home.openProductAt(0);
        await product.expectDetailsVisible();
  });

  test('PRD-002 Verify product name', { annotation: { type: 'pending-validation', description: 'product detail page is not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const product = OpenApp.productDetailPage();
        await home.openHome();
        const [name] = await home.getProductNames();
        await home.openProductAt(0);
        await product.expectNameVisible(name);
  });

  test('PRD-003 Verify product price', { annotation: { type: 'pending-validation', description: 'product detail page is not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const product = OpenApp.productDetailPage();
        await home.openHome();
        await home.openProductAt(0);
        await product.expectPriceFormatted();
  });

  test('PRD-004 Verify product description', { annotation: { type: 'pending-validation', description: 'product detail page is not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const product = OpenApp.productDetailPage();
        await home.openHome();
        await home.openProductAt(0);
        await product.expectDescriptionNotEmpty();
  });

  test('PRD-005 Verify product image', { annotation: { type: 'pending-validation', description: 'product detail page is not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const product = OpenApp.productDetailPage();
        await home.openHome();
        await home.openProductAt(0);
        await product.expectImageVisible();
  });

  test('PRD-006 Verify product availability', async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.searchFor(testData.stock.outOfStockProduct);
        await home.expectProductOutOfStock();
  });

  test('PRD-007 Add product to favourites', { annotation: { type: 'pending-validation', description: 'favourite control is an unlabelled icon and the favourites page is not captured' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const product = OpenApp.productDetailPage();
        await home.openHome();
        await home.openProductAt(0);
        const name = await product.getProductName();
        await product.toggleFavourite();
        await product.openFavourites();
        await product.expectInFavourites(name);
  });

  test('PRD-008 Remove product from favourites', { annotation: { type: 'pending-validation', description: 'favourite control is an unlabelled icon and the favourites page is not captured' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const product = OpenApp.productDetailPage();
        await home.openHome();
        await home.openProductAt(0);
        const name = await product.getProductName();
        await product.toggleFavourite();
        await product.openFavourites();
        await product.removeFavourite(name);
        await product.expectNotInFavourites(name);
  });

  test('PRD-009 View favourites', { annotation: { type: 'pending-validation', description: 'favourite control is an unlabelled icon and the favourites page is not captured' } }, async ({ OpenApp }) => {
    const login = OpenApp.loginPage();
        await login.signInAsCustomer();
        const home = OpenApp.homePage();
        const product = OpenApp.productDetailPage();
        await home.openHome();
        await home.openProductAt(0);
        const name = await product.getProductName();
        await product.toggleFavourite();
        await product.openFavourites();
        await product.expectInFavourites(name);
  });

  test('PRD-010 Access favourites without login', { annotation: { type: 'pending-validation', description: 'favourite control is an unlabelled icon and the favourites page is not captured' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.expectFavouritesLinkHidden();
  });

  test('PRD-011 Change product quantity', { annotation: { type: 'pending-validation', description: 'product detail page is not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const product = OpenApp.productDetailPage();
        await home.openHome();
        await home.openProductAt(0);
        await product.setQuantity(testData.cart.updatedQuantity);
        await product.expectQuantity(testData.cart.updatedQuantity);
  });

  test('PRD-012 Enter invalid product quantity', { annotation: { type: 'pending-validation', description: 'product detail page is not captured in the screenshots; locators from the existing framework' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        const product = OpenApp.productDetailPage();
        await home.openHome();
        await home.openProductAt(0);
        await product.setQuantity(0);
        await product.expectQuantityRejectedOrCorrected();
  });
});
