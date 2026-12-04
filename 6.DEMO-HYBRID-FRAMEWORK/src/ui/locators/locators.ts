
export class locators {
    public static readonly title = '[data-test="title"]';
    public static readonly errorMessage = '[data-test="error"]';
    public static readonly cartLink = '[data-test="shopping-cart-link"]';
    public static readonly cartBadge = '[data-test="shopping-cart-badge"]';
    public static readonly menuButton = '#react-burger-menu-btn';
    public static readonly logoutLink = '[data-test="logout-sidebar-link"]';
    public static readonly resetAppStateLink = '[data-test="reset-sidebar-link"]';
    public static readonly itemName = '[data-test="inventory-item-name"]';
    public static readonly itemPrice = '[data-test="inventory-item-price"]';
    public static readonly itemQuantity = '[data-test="item-quantity"]';
    public static removeButton(slug: string): string {
        return `[data-test="remove-${slug}"]`;
    }
    public static readonly usernameInput = '[data-test="username"]';
    public static readonly passwordInput = '[data-test="password"]';
    public static readonly loginButton = '[data-test="login-button"]';
    public static readonly sortDropdown = '[data-test="product-sort-container"]';
    public static addToCartButton(slug: string): string {
        return `[data-test="add-to-cart-${slug}"]`;
    }
    public static readonly checkoutButton = '[data-test="checkout"]';
    public static readonly continueShoppingButton = '[data-test="continue-shopping"]';
    public static readonly firstNameInput = '[data-test="firstName"]';
    public static readonly lastNameInput = '[data-test="lastName"]';
    public static readonly postalCodeInput = '[data-test="postalCode"]';
    public static readonly continueButton = '[data-test="continue"]';
    public static readonly cancelButton = '[data-test="cancel"]';
    public static readonly finishButton = '[data-test="finish"]';
    public static readonly subtotalLabel = '[data-test="subtotal-label"]';
    public static readonly taxLabel = '[data-test="tax-label"]';
    public static readonly totalLabel = '[data-test="total-label"]';
    public static readonly completeHeader = '[data-test="complete-header"]';
    public static readonly backHomeButton = '[data-test="back-to-products"]';
}

// use the like the userdata public static variable and use it in the test case
//page object factory uses only the private page other all public
// call the userdata only in the pages not in he scripts 
    // role based methods are used in the commonutils.ts file use the userdata there
// add the condition to the commonutils.ts file to check the role and then use the userdata in the commonutils.ts file
