/**
 * All SauceDemo locators in one file.
 * common: used by more than one page (header, shared item elements, error message).
 * other sections: used only by that page.
 * Selectors use data-test attributes, which are written for test automation.
 */
export const locators = {
  common: {
    title: '[data-test="title"]',
    errorMessage: '[data-test="error"]',
    cartLink: '[data-test="shopping-cart-link"]',
    cartBadge: '[data-test="shopping-cart-badge"]',
    menuButton: '#react-burger-menu-btn',
    logoutLink: '[data-test="logout-sidebar-link"]',
    resetAppStateLink: '[data-test="reset-sidebar-link"]',
    itemName: '[data-test="inventory-item-name"]',
    itemPrice: '[data-test="inventory-item-price"]',
    itemQuantity: '[data-test="item-quantity"]',
    removeButton: (slug: string) => `[data-test="remove-${slug}"]`,
  },

  login: {
    usernameInput: '[data-test="username"]',
    passwordInput: '[data-test="password"]',
    loginButton: '[data-test="login-button"]',
  },

  inventory: {
    sortDropdown: '[data-test="product-sort-container"]',
    addToCartButton: (slug: string) => `[data-test="add-to-cart-${slug}"]`,
  },

  cart: {
    checkoutButton: '[data-test="checkout"]',
    continueShoppingButton: '[data-test="continue-shopping"]',
  },

  checkout: {
    firstNameInput: '[data-test="firstName"]',
    lastNameInput: '[data-test="lastName"]',
    postalCodeInput: '[data-test="postalCode"]',
    continueButton: '[data-test="continue"]',
    cancelButton: '[data-test="cancel"]',
    finishButton: '[data-test="finish"]',
    subtotalLabel: '[data-test="subtotal-label"]',
    taxLabel: '[data-test="tax-label"]',
    totalLabel: '[data-test="total-label"]',
  },

  confirmation: {
    completeHeader: '[data-test="complete-header"]',
    backHomeButton: '[data-test="back-to-products"]',
  },
} as const;
