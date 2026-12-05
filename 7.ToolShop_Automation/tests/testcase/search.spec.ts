import { test, expect } from '@base/customfixture';
import testData from '@testdata/testdata.json';

test.describe('Search, sort and filter', () => {
  test('CAT-004 Search by product name', async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.searchFor(testData.search.validTerm);
        await home.expectProductNamesContain(testData.search.validTerm);
  });

  test('CAT-005 Search using partial product name', async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.searchFor(testData.search.partialTerm);
        await home.expectProductNamesContain(testData.search.partialTerm);
  });

  test('CAT-006 Search unavailable product', async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.searchFor(testData.search.noResultsTerm);
        await home.expectNoProducts();
  });

  test('CAT-007 Search with empty input', { annotation: { type: 'pending-validation', description: 'expected handling of an empty search is not specified; test checks that no error alert appears' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.searchFor('');
        await home.expectNoErrorAlert();
        await home.expectSearchBoxVisible();
  });

  test('CAT-008 Search using special characters', { annotation: { type: 'pending-validation', description: 'expected outcome for special characters is not specified; test checks that no error alert appears' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.searchFor(testData.search.specialCharacterTerm);
        await home.expectNoErrorAlert();
        await home.expectSearchBoxVisible();
  });

  test('CAT-009 Sort by price ascending', { annotation: { type: 'pending-validation', description: 'sort dropdown options are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.selectSortOptionMatching(/^(price\s*)?low.*high/i);
        await home.expectPricesAscending();
  });

  test('CAT-010 Sort by price descending', { annotation: { type: 'pending-validation', description: 'sort dropdown options are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.selectSortOptionMatching(/high.*low/i);
        await home.expectPricesDescending();
  });

  test('CAT-011 Sort by product name', { annotation: { type: 'pending-validation', description: 'sort dropdown options are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.selectSortOptionMatching(/a.*z/i);
        await home.expectNamesAlphabetical();
  });

  test('CAT-012 Filter by category', async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.filterByCategory();
        await home.expectProductNamesContain(testData.category.name);
  });

  test('CAT-013 Filter by brand', { annotation: { type: 'pending-validation', description: 'product cards show no brand, so only a non-empty filtered result is asserted; brand membership is pending validation' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.tickBrand(testData.filters.brand);
        await home.expectProductCountAbove(0);
  });

  test('CAT-014 Filter by price range', { annotation: { type: 'pending-validation', description: 'price slider step size and filtered results are pending validation' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.moveMinPriceHandle(testData.filters.minPrice);
        await home.moveMaxPriceHandle(200 - testData.filters.maxPrice);
        await home.expectPricesWithin(testData.filters.minPrice, testData.filters.maxPrice);
  });

  test('CAT-015 Apply multiple filters', { annotation: { type: 'pending-validation', description: 'combined filter result is only checked for non-empty output; brand membership is pending validation' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.tickCategory(testData.filters.category);
        await home.tickBrand(testData.filters.brand);
        await home.expectProductCountAbove(0);
  });

  test('CAT-016 Clear applied filters', { annotation: { type: 'pending-validation', description: 'clear control is not captured in the screenshots' } }, async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        const before = await home.getProductCount();
        await home.tickCategory(testData.filters.category);
        await home.clearFilters();
        expect(await home.getProductCount()).toBe(before);
  });
});
