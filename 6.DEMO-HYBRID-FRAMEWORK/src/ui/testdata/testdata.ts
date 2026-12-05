export class testData {
  public static readonly login = {
    invalidPassword: 'wrong_password',
    emptyUsername: '',
    emptyPassword: '',
  } as const;

  public static readonly inventory = {
    items: {
      backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
      bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
    },
    catalog: [
      { name: 'Sauce Labs Backpack', price: 29.99 },
      { name: 'Sauce Labs Bike Light', price: 9.99 },
      { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
      { name: 'Sauce Labs Fleece Jacket', price: 49.99 },
      { name: 'Sauce Labs Onesie', price: 7.99 },
      { name: 'Test.allTheThings() T-Shirt (Red)', price: 15.99 },
    ],
  } as const;

  public static readonly checkout = {
    backpackTotals: { itemTotal: 29.99, tax: 2.4, total: 32.39 },
  } as const;
}

// use the format for the json
