
export class locators {
    public static  title = '[data-test="title"]';
    public static  errorMessage = '[data-test="error"]';
    public static  cartLink = '[data-test="shopping-cart-link"]';
    public static  cartBadge = '[data-test="shopping-cart-badge"]';
    public static  menuButton = '#react-burger-menu-btn';
    public static logoutLink = '[data-test="logout-sidebar-link"]';
    public static resetAppStateLink = '[data-test="reset-sidebar-link"]';
    public static itemName = '[data-test="inventory-item-name"]';
    public static itemPrice = '[data-test="inventory-item-price"]';
    public static itemQuantity = '[data-test="item-quantity"]';
    public static removeButton(slug: string): string {
        return `[data-test="remove-${slug}"]`;
    }
    public static  usernameInput = '[data-test="username"]';
    public static  passwordInput = '[data-test="password"]';
    public static  loginButton = '[data-test="login-button"]';
    public static  sortDropdown = '[data-test="product-sort-container"]';
    public static addToCartButton(slug: string): string {
        return `[data-test="add-to-cart-${slug}"]`;
    }
    public static  checkoutButton = '[data-test="checkout"]';
    public static  continueShoppingButton = '[data-test="continue-shopping"]';
    public static  firstNameInput = '[data-test="firstName"]';
    public static  lastNameInput = '[data-test="lastName"]';
    public static  postalCodeInput = '[data-test="postalCode"]';
    public static  continueButton = '[data-test="continue"]';
    public static  cancelButton = '[data-test="cancel"]';
    public static  finishButton = '[data-test="finish"]';
    public static  subtotalLabel = '[data-test="subtotal-label"]';
    public static  taxLabel = '[data-test="tax-label"]';
    public static  totalLabel = '[data-test="total-label"]';
    public static  completeHeader = '[data-test="complete-header"]';
    public static  backHomeButton = '[data-test="back-to-products"]';
}

