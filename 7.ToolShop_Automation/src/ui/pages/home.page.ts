import { expect } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { createLogger } from '@ui/utils/logger';
import { Locators } from '@locators/locators';
import { routes } from '@constants/routes';
import testData from '@testdata/testdata.json';

const log = createLogger('HomePage');

const toPrice = (text: string): number => Number(text.replace(/[^0-9.]/g, ''));

/** Converts a price text such as "$12.50" into a number for comparison. */
const toNumber = (text: string): number => Number(text.replace(/[^0-9.]/g, ''));

export class HomePage extends ApplicationUtils {
  async openHome(): Promise<void> {
    log.info('Opening home page');
    await this.goto(routes.home, 'home page');
    await this.waitForUrlContains(routes.home, 'home page');
  }

    /** Opens the login page from the Sign in link in the header. */
  async clickSignIn(): Promise<void> {
    log.info('Clicking Sign in link');
    await this.click(Locators.signIn, 'Sign in link');
  }

  /** TC-HOM-001 */
  async expectProductGridVisible(): Promise<void> {
    log.info('Verifying product grid shows cards with name and price');
    await this.assertCountGreaterThan(Locators.productCard, 0, 'product cards');
    await this.assertCountGreaterThan(Locators.productName, 0, 'product names');
    await this.assertCountGreaterThan(Locators.productPrice, 0, 'product prices');
  }

  /** TC-HOM-002 */
  async expectNavigationLinks(): Promise<void> {
    log.info('Verifying Home, Contact and Sign in links');
    await this.assertVisible(Locators.home, 'Home link');
    await this.assertVisible(Locators.contact, 'Contact link');
    await this.assertVisible(Locators.signIn, 'Sign in link');
  }

  /** TC-HOM-003 */
  async goToPageTwo(): Promise<void> {
    log.info('Going to page 2 of products');
    await this.click(Locators.pageTwo, 'page 2 button');
  }

  async getFirstProductName(): Promise<string> {
    const names = await this.getAllTexts(Locators.productName, 'product names');
    return names[0];
  }

  async expectFirstProductChanged(previousName: string): Promise<void> {
    log.info(`Verifying first product is not "${previousName}"`);
    expect(await this.getFirstProductName()).not.toBe(previousName);
  }

  async openFirstProduct(): Promise<void> {
    log.info('Opening first product');
    await this.locate(Locators.productCard).first().click();
  }

  /** TC-CRT-006: adds the configured number of different products, one per product page. */
  async addMultipleDifferentProductsToCart(): Promise<void> {
    log.info(`Adding ${testData.cart.multipleProducts} different products to cart`);
    for (let index = 0; index < testData.cart.multipleProducts; index++) {
      await this.openHome();
      await this.locate(Locators.productCard).nth(index).click();
      await this.click(Locators.addToCart, `add product ${index + 1} to cart`);
    }
  }

  /** TC-SRH-001 */
  async searchForValidTerm(): Promise<void> {
    await this.searchFor(testData.search.validTerm);
  }

  /** TC-SRH-002 */
  async searchForNoResultsTerm(): Promise<void> {
    await this.searchFor(testData.search.noResultsTerm);
  }

  /** Types the term in the search box and submits it. */
  async searchFor(term: string): Promise<void> {
    log.info(`Searching for "${term}"`);
    await this.fill(Locators.searchInput, term, 'search box');
    await this.click(Locators.searchSubmit, 'search button');
  }

  async expectAllProductNamesContainSearchTerm(): Promise<void> {
    log.info(`Verifying every result contains "${testData.search.validTerm}"`);
    const names = await this.getAllTexts(Locators.productName, 'product names');
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      expect(name.toLowerCase()).toContain(testData.search.validTerm.toLowerCase());
    }
  }

  async expectNoProducts(): Promise<void> {
    log.info('Verifying no products are shown');
    await this.assertCount(Locators.productName, 0, 'product names');
  }

  /** TC-SRH-003 */
  async sortByNameAZ(): Promise<void> {
    log.info('Sorting by name A-Z');
    await this.selectByValue(Locators.sortSelect, testData.sort.nameAZ, 'sort dropdown');
  }

  async expectSortedAZWithFirstProduct(): Promise<void> {
    log.info('Verifying names are A-Z and the first product is correct');
    const names = await this.getAllTexts(Locators.productName, 'product names');
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    expect(names[0]).toBe(testData.sort.firstAZ);
  }

  /** TC-SRH-004 */
  async sortByPriceLowToHigh(): Promise<void> {
    log.info('Sorting by price low to high');
    await this.selectByValue(Locators.sortSelect, testData.sort.priceLowToHigh, 'sort dropdown');
  }

  async expectPricesLowToHigh(): Promise<void> {
    log.info('Verifying prices are in ascending order');
    const texts = await this.getAllTexts(Locators.productPrice, 'product prices');
    const prices = texts.map(toNumber);
    expect(prices.length).toBeGreaterThan(1);
    for (let i = 1; i < prices.length; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
    }
  }

  /** TC-SRH-005 */
  async filterByCategory(): Promise<void> {
    log.info(`Filtering by category "${testData.category.name}"`);
    await this.locateByLabel(testData.category.name).check();
  }

  async expectFirstProductContainsCategory(): Promise<void> {
    log.info(`Verifying first product contains "${testData.category.name}"`);
    const names = await this.getAllTexts(Locators.productName, 'product names');
    expect(names[0].toLowerCase()).toContain(testData.category.name.toLowerCase());
  }

  /** Every visible product name must contain the term (case-insensitive). */
  async expectProductNamesContain(term: string): Promise<void> {
    log.info(`Verifying product names contain "${term}"`);
    await this.waitForVisible(Locators.productName, 'product names');
    const names = await this.getAllTexts(Locators.productName, 'product names');
    const mismatches = names.filter((name) => !name.toLowerCase().includes(term.toLowerCase()));
    expect(names.length, 'number of products shown').toBeGreaterThan(0);
    expect(mismatches, `products not matching "${term}"`).toEqual([]);
  }

  /** PRD-006: the stock label is shown for an out-of-stock product. */
  async expectProductOutOfStock(): Promise<void> {
    log.info('Verifying out-of-stock label');
    await this.assertVisible(Locators.outOfStockLabel, 'out of stock label');
  }

  /** Opens the product card at the given zero-based index. */
  async openProductAt(index: number): Promise<void> {
    log.info(`Opening product #${index + 1}`);
    await this.click(Locators.nth(Locators.productName, index), `product ${index + 1}`);
  }

  async getProductNames(): Promise<string[]> {
    return this.getAllTexts(Locators.productName, 'product names');
  }

  async getProductCount(): Promise<number> {
    return this.getCount(Locators.productName, 'product names');
  }

  async expectProductCountAbove(minimum: number): Promise<void> {
    log.info(`Verifying more than ${minimum} products are shown`);
    await this.assertCountGreaterThan(Locators.productName, minimum, 'product names');
  }

  async getProductPrices(): Promise<number[]> {
    const texts = await this.getAllTexts(Locators.productPrice, 'product prices');
    return texts.map((text) => toPrice(text));
  }

  /** Selects the sort option whose visible label matches the pattern. */
  async selectSortOptionMatching(pattern: RegExp): Promise<void> {
    log.info(`Selecting sort option matching ${pattern}`);
    const labels = await this.getAllTexts(Locators.sortOption, 'sort options');
    const label = labels.find((text) => pattern.test(text));
    expect(label, `no sort option matches ${pattern}`).toBeDefined();
    await this.selectByLabel(Locators.sortSelect, label as string, 'sort');
  }

  async expectPricesAscending(): Promise<void> {
    const prices = await this.getProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  }

  async expectPricesDescending(): Promise<void> {
    const prices = await this.getProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  }

  async expectNamesAlphabetical(): Promise<void> {
    const names = await this.getProductNames();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  }

  async expectPricesWithin(minimum: number, maximum: number): Promise<void> {
    const prices = await this.getProductPrices();
    expect(prices.length, 'number of prices shown').toBeGreaterThan(0);
    expect(prices.filter((p) => p < minimum || p > maximum)).toEqual([]);
  }

  async tickCategory(name: string): Promise<void> {
    log.info(`Ticking category filter "${name}"`);
    await this.check(Locators.categoryCheckbox(name), `category ${name}`);
  }

  async tickBrand(name: string): Promise<void> {
    log.info(`Ticking brand filter "${name}"`);
    await this.check(Locators.categoryCheckbox(name), `brand ${name}`);
  }

  async clearFilters(): Promise<void> {
    log.info('Clearing applied filters');
    await this.click(Locators.clearFiltersButton, 'clear filters');
  }

  /** Moves the lower price handle by one step per press. */
  async moveMinPriceHandle(steps: number): Promise<void> {
    for (let i = 0; i < steps; i++) {
      await this.press(Locators.priceMinHandle, 'ArrowRight', 'minimum price handle');
    }
  }

  /** Moves the upper price handle down by one step per press. */
  async moveMaxPriceHandle(steps: number): Promise<void> {
    for (let i = 0; i < steps; i++) {
      await this.press(Locators.priceMaxHandle, 'ArrowLeft', 'maximum price handle');
    }
  }

  async expectNoErrorAlert(): Promise<void> {
    log.info('Verifying no error alert is shown');
    await this.assertNotVisible(Locators.errorMessage, 'error alert');
  }

  async expectSearchBoxVisible(): Promise<void> {
    await this.assertVisible(Locators.searchInput, 'search box');
  }

  async expectFavouritesLinkHidden(): Promise<void> {
    log.info('Verifying favourites link is hidden while signed out');
    await this.assertNotVisible(Locators.favourites, 'favourites link');
  }
}