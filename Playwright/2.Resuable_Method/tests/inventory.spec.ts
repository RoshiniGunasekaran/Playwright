import { test, expect } from '../fixtures/test-fixtures';
import { products } from '../test-data/checkout-data';

test.describe('Product Inventory', () => {
    test('six products are displayed', async ({ loggedInInventoryPage }) => {
        await expect(loggedInInventoryPage.productItems).toHaveCount(6);
    });

    test('known products are listed with their names', async ({ loggedInInventoryPage }) => {
        const names = await loggedInInventoryPage.getProductNames();
        expect(names).toContain(products.backpack.name);
        expect(names).toContain(products.bikeLight.name);
    });

    test('every product has a name and a price', async ({ loggedInInventoryPage }) => {
        const names = await loggedInInventoryPage.getProductNames();
        const prices = await loggedInInventoryPage.getProductPrices();
        expect(names).toHaveLength(6);
        expect(prices).toHaveLength(6);
        for (const price of prices) { expect(price).toBeGreaterThan(0); }
    });

    test('sort by name A to Z', async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.sortProducts('az');
        const names = await loggedInInventoryPage.getProductNames();
        expect(names).toEqual([...names].sort());
    });

    test('sort by name Z to A', async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.sortProducts('za');
        const names = await loggedInInventoryPage.getProductNames();
        expect(names).toEqual([...names].sort().reverse());
    });

    test('sort by price low to high', async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.sortProducts('lohi');
        const prices = await loggedInInventoryPage.getProductPrices();
        expect(prices).toEqual([...prices].sort((a, b) => a - b));
    });

    test('sort by price high to low', async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.sortProducts('hilo');
        const prices = await loggedInInventoryPage.getProductPrices();
        expect(prices).toEqual([...prices].sort((a, b) => b - a));
    });
});