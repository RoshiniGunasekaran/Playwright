// =====================================================================
// src/test-data/messages.ts
// PURPOSE : Every expected message text in one place.
//
// If the website changes a message, you fix it HERE once instead of
// searching through many tests.
// =====================================================================

export const loginErrors = {
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  noMatch: 'Epic sadface: Username and password do not match any user in this service',
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
};

export const checkoutErrors = {
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
};

export const pageTitles = {
  products: 'Products',
  cart: 'Your Cart',
  checkoutInfo: 'Checkout: Your Information',
  checkoutOverview: 'Checkout: Overview',
  checkoutComplete: 'Checkout: Complete!',
};

export const orderComplete = {
  header: 'Thank you for your order!',
  // We only check the start of the long sentence to keep the test simple.
  textStart: /Your order has been dispatched/,
};

export const checkoutOverviewInfo = {
  payment: 'SauceCard #31337',
  shipping: 'Free Pony Express Delivery!',
};
