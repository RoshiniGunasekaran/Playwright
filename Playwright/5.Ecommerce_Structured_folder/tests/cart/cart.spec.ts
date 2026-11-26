// =====================================================================
// tests/cart/cart.spec.ts
// WHAT IS TESTED : adding/removing items, the cart badge, the cart page.
// =====================================================================
import { test, expect } from '../../src/fixtures/base-test';
import { products, backpack, bikeLight, boltTShirt } from '../../src/test-data/products';
import { pageTitles } from '../../src/test-data/messages';

test.describe('Cart - adding and removing on the Products page', () => {
  test('cart starts empty (no badge)', async ({ loggedInInventoryPage: inventory }) => {
    // toHaveCount(0) means "this element is not on the page at all".
    await expect(inventory.locators.cartBadge).toHaveCount(0);
  });

  test('adding one item shows badge 1 and the button becomes Remove', { tag: '@smoke' }, async ({
    loggedInInventoryPage: inventory,
  }) => {
    await inventory.addToCart(backpack.name);

    await expect(inventory.locators.cartBadge).toHaveText('1');
    const card = inventory.locators.productCard(backpack.name);
    await expect(card.getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(card.getByRole('button', { name: 'Add to cart' })).toHaveCount(0);
  });

  test('adding three items shows badge 3', async ({ loggedInInventoryPage: inventory }) => {
    await inventory.addToCart(backpack.name);
    await inventory.addToCart(bikeLight.name);
    await inventory.addToCart(boltTShirt.name);

    await expect(inventory.locators.cartBadge).toHaveText('3');
  });

  test('adding all six items shows badge 6', async ({ loggedInInventoryPage: inventory }) => {
    for (const product of products) {
      await inventory.addToCart(product.name);
    }
    await expect(inventory.locators.cartBadge).toHaveText(String(products.length));
  });

  test('removing an item lowers the badge', async ({ loggedInInventoryPage: inventory }) => {
    await inventory.addToCart(backpack.name);
    await inventory.addToCart(bikeLight.name);
    await expect(inventory.locators.cartBadge).toHaveText('2');

    await inventory.removeFromCart(backpack.name);

    await expect(inventory.locators.cartBadge).toHaveText('1');
    await expect(
      inventory.locators.productCard(backpack.name).getByRole('button', { name: 'Add to cart' })
    ).toBeVisible();
  });

  test('removing the only item removes the badge', async ({ loggedInInventoryPage: inventory }) => {
    await inventory.addToCart(backpack.name);
    await inventory.removeFromCart(backpack.name);

    await expect(inventory.locators.cartBadge).toHaveCount(0);
  });

  test('item can be added from the product details page', async ({
    loggedInInventoryPage: inventory,
    productDetailsPage: details,
  }) => {
    await inventory.openProductDetails(backpack.name);
    await details.addToCart();

    await expect(details.locators.cartBadge).toHaveText('1');
    await expect(details.locators.removeButton).toBeVisible();
  });
});

test.describe('Cart - the cart page', () => {
  test('cart page lists the added item with name, price and quantity 1', { tag: '@smoke' }, async ({
    loggedInInventoryPage: inventory,
    cartPage,
    page,
  }) => {
    await inventory.addToCart(backpack.name);
    await inventory.goToCart();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.locators.pageTitle).toHaveText(pageTitles.cart);
    await expect(cartPage.locators.cartItems).toHaveCount(1);
    await expect(cartPage.locators.itemNames).toHaveText([backpack.name]);
    await expect(cartPage.locators.itemPrices).toHaveText([`$${backpack.price}`]);
    await expect(cartPage.locators.itemQuantities).toHaveText(['1']);
  });

  test('cart page lists every added item', async ({ loggedInInventoryPage: inventory, cartPage }) => {
    await inventory.addToCart(backpack.name);
    await inventory.addToCart(bikeLight.name);
    await inventory.goToCart();

    await expect(cartPage.locators.cartItems).toHaveCount(2);
    await expect(cartPage.locators.itemNames).toHaveText([backpack.name, bikeLight.name]);
  });

  test('empty cart page shows no items but has its buttons', async ({
    loggedInInventoryPage: inventory,
    cartPage,
  }) => {
    await inventory.goToCart();

    await expect(cartPage.locators.cartItems).toHaveCount(0);
    await expect(cartPage.locators.continueShoppingButton).toBeVisible();
    await expect(cartPage.locators.checkoutButton).toBeVisible();
  });

  test('item can be removed on the cart page', async ({ loggedInInventoryPage: inventory, cartPage }) => {
    await inventory.addToCart(backpack.name);
    await inventory.addToCart(bikeLight.name);
    await inventory.goToCart();

    await cartPage.removeItem(backpack.name);

    await expect(cartPage.locators.cartItems).toHaveCount(1);
    await expect(cartPage.locators.itemNames).toHaveText([bikeLight.name]);
    await expect(cartPage.locators.cartBadge).toHaveText('1');
  });

  test('Continue Shopping returns to the Products page', async ({
    loggedInInventoryPage: inventory,
    cartPage,
    page,
  }) => {
    await inventory.goToCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('clicking an item name in the cart opens its details', async ({
    loggedInInventoryPage: inventory,
    cartPage,
    productDetailsPage: details,
  }) => {
    await inventory.addToCart(backpack.name);
    await inventory.goToCart();
    await cartPage.openProductDetails(backpack.name);

    await expect(details.locators.productName).toHaveText(backpack.name);
  });

  test('cart keeps its items after the page is refreshed', async ({
    loggedInInventoryPage: inventory,
    cartPage,
    page,
  }) => {
    await inventory.addToCart(backpack.name);
    await inventory.goToCart();

    await page.reload();

    await expect(cartPage.locators.itemNames).toHaveText([backpack.name]);
    await expect(cartPage.locators.cartBadge).toHaveText('1');
  });

  test('cart keeps its items when moving between pages', async ({
    loggedInInventoryPage: inventory,
    cartPage,
  }) => {
    await inventory.addToCart(backpack.name);
    await inventory.goToCart();
    await cartPage.continueShopping();

    // Back on Products: badge and button still show the item.
    await expect(inventory.locators.cartBadge).toHaveText('1');
    await expect(
      inventory.locators.productCard(backpack.name).getByRole('button', { name: 'Remove' })
    ).toBeVisible();
  });
});
