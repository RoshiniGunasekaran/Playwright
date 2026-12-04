import { test, expect } from '../fixtures/test-fixtures';
import { readJson } from '../utils/dataReader';
import { ProductData } from '../utils/types';

const productData = readJson<ProductData>('products.json');

test.describe('Product Inventory', () => {
    test('six products are displayed', { tag: '@smoke' }, async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.verifyProductCount(productData.allProducts.length);
    });

    // DATA DRIVEN: one test for each product in products.json
    for (const product of productData.allProducts) {
        test(`product "${product.name}" is listed with price ${product.price}`, { tag: '@regression' }, async ({ loggedInInventoryPage }) => {
            const names = await loggedInInventoryPage.getProductNames();
            expect(names).toContain(product.name);

            const price = await loggedInInventoryPage.getPriceOfProduct(product.name);
            expect(price).toBe(product.price);
        });
    }

    test('sort by name A to Z', { tag: '@regression' }, async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.sortProducts('az');
        const names = await loggedInInventoryPage.getProductNames();
        expect(names).toEqual([...names].sort());
    });

    test('sort by name Z to A', { tag: '@regression' }, async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.sortProducts('za');
        const names = await loggedInInventoryPage.getProductNames();
        expect(names).toEqual([...names].sort().reverse());
    });

    test('sort by price low to high', { tag: '@regression' }, async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.sortProducts('lohi');
        const prices = await loggedInInventoryPage.getProductPrices();
        expect(prices).toEqual([...prices].sort((a, b) => a - b));
    });

    test('sort by price high to low', { tag: '@regression' }, async ({ loggedInInventoryPage }) => {
        await loggedInInventoryPage.sortProducts('hilo');
        const prices = await loggedInInventoryPage.getProductPrices();
        expect(prices).toEqual([...prices].sort((a, b) => b - a));
    });
});
