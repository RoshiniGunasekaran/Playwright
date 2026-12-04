// =====================================================================
// src/test-data/products.ts
// PURPOSE : The six products SauceDemo sells, with their prices.
//
// IMPORTANT: this list is written in A-to-Z order, which is the
// default order the website shows. Tests rely on that.
// =====================================================================

export interface Product {
  name: string;
  price: number;
}

export const products: Product[] = [
  { name: 'Sauce Labs Backpack', price: 29.99 },
  { name: 'Sauce Labs Bike Light', price: 9.99 },
  { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
  { name: 'Sauce Labs Fleece Jacket', price: 49.99 },
  { name: 'Sauce Labs Onesie', price: 7.99 },
  { name: 'Test.allTheThings() T-Shirt (Red)', price: 15.99 },
];

// Short names so tests read nicely, e.g. products_by.backpack.name
export const backpack = products[0];
export const bikeLight = products[1];
export const boltTShirt = products[2];
export const fleeceJacket = products[3];
export const onesie = products[4];
export const redTShirt = products[5];

// The four options in the sort drop-down:
// "value" is what Playwright selects, "label" is what the user reads.
export const sortOptions = [
  { value: 'az', label: 'Name (A to Z)' },
  { value: 'za', label: 'Name (Z to A)' },
  { value: 'lohi', label: 'Price (low to high)' },
  { value: 'hilo', label: 'Price (high to low)' },
];
