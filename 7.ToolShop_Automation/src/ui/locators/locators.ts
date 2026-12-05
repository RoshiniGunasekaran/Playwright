export class Locators {
  // Header

  public static logo = '[data-test="nav-home"]';

  public static home = '[data-test="nav-home"]';

  public static signIn = '[data-test="nav-sign-in"]';

  public static cartLink = '[data-test="nav-cart"]';

  public static cartBadge = '[data-test="cart-quantity"]';

  public static userMenu = '[data-test="nav-menu"]';

  public static logout = '[data-test="nav-logout"]';

  public static contact = '[data-test="nav-contact"]';

  // Login

  public static loginEmail = '[data-test="email"]';

  public static loginPassword = '[data-test="password"]';

  public static loginSubmit = '[data-test="login-submit"]';

  public static loginError = '[data-test="login-error"]';

  public static googleSignIn = 'role=button[name=/google/i]';

  // Registration

  public static firstName = '[data-test="first-name"]';

  public static lastName = '[data-test="last-name"]';

  public static dob = '[data-test="dob"]';

  public static street = '[data-test="street"]';

  public static postcode = '[data-test="postcode"]';

  public static city = '[data-test="city"]';

  public static state = '[data-test="state"]';

  public static country = '[data-test="country"]';

  public static phone = '[data-test="phone"]';

  public static registerSubmit = '[data-test="register-submit"]';

  // Catalog

  public static productCard = '[data-test="product"]';

  public static productName = '[data-test="product-name"]';

  public static productPrice = '[data-test="product-price"]';

  public static searchInput = '[data-test="search-query"]';

  public static searchSubmit = '[data-test="search-submit"]';

  public static sortSelect = '[data-test="sort"]';

  public static category = '[data-test="category"]';

  public static brand = '[data-test="brand"]';

  // Product details

  public static productDescription = '[data-test="product-description"]';

  public static productImage = '[data-test="product-image"]';

  public static quantity = '[data-test="quantity"]';

  public static increaseQuantity = '[data-test="increase-quantity"]';

  public static decreaseQuantity = '[data-test="decrease-quantity"]';

  public static addToCart = '[data-test="add-to-cart"]';

  // Cart

  public static cartItem = '[data-test="cart-item"]';

  public static cartTotal = '[data-test="cart-total"]';

  public static cartQuantity = '[data-test="product-quantity"]';

  public static removeItem = '[data-test="remove-item"]';

  public static proceedCheckout = '[data-test="proceed-1"]';

  // Checkout

  public static checkoutNext = '[data-test="proceed-2"]';

  public static paymentMethod = '[data-test="payment-method"]';

  public static confirmOrder = '[data-test="finish"]';

  public static orderConfirmation = '[data-test="order-confirmation"]';

  // Orders and invoices

  public static invoices = '[data-test="nav-invoices"]';

  public static invoiceItem = '[data-test="invoice-item"]';

  public static invoiceDetails = '[data-test="invoice-details"]';

  public static downloadInvoice = '[data-test="download-invoice"]';

  // Account

  public static profile = '[data-test="nav-profile"]';

  public static saveProfile = '[data-test="save"]';

  public static favourites = '[data-test="nav-favorites"]';

  // Contact

  public static contactName = '[data-test="name"]';

  public static contactEmail = '[data-test="email"]';

  public static contactSubject = '[data-test="subject"]';

  public static contactMessage = '[data-test="message"]';

  public static contactSubmit = '[data-test="contact-submit"]';

  public static contactSuccess = '[data-test="contact-success"]';

  // Admin

  public static adminDashboard = '[data-test="admin-dashboard"]';

  public static adminOrders = '[data-test="admin-orders"]';

  public static adminProducts = '[data-test="admin-products"]';

  public static adminUsers = '[data-test="admin-users"]';

  public static adminCategories = '[data-test="admin-categories"]';

  public static adminBrands = '[data-test="admin-brands"]';

  public static adminInvoices = '[data-test="admin-invoices"]';

  public static addNew = '[data-test="add-new"]';

  public static edit = '[data-test="edit"]';

  public static delete = '[data-test="delete"]';

  // Chat

  public static chatOpen = '[data-test="chat-widget"]';

  public static chatClose = '[data-test="chat-close"]';

  // Common validation

  public static fieldError = '.invalid-feedback';

  public static alert = '[role="alert"]';

  public static successMessage = '.alert-success';

  public static errorMessage = '.alert-danger';

  public static registerEmail = '[data-test="email"]';

  public static registerPassword = '[data-test="password"]';

  public static pageTwo = '[data-test="page-2"]';

  public static confirmPasswordField = '[data-test="confirm-password"], input[name*="confirm" i]';

  // Shared locator helpers used by the page objects

  public static nth(selector: string, index: number): string {
    return `${selector} >> nth=${index}`;
  }

  public static rowByName(name: string): string {
    return `role=row[name=/${name}/i]`;
  }

  public static rowAction(name: string, action: string): string {
    return `${Locators.rowByName(name)} >> ${action}`;
  }

  public static categoryCheckbox(name: string): string {
    return `role=checkbox[name="${name}"]`;
  }

  public static sortOption = `${Locators.sortSelect} option`;

  // Password reset and forgot password

  public static forgotPasswordLink = 'role=link[name=/forgot your password/i]';

  public static resetPasswordButton = '[data-test="forgot-password-submit"]';

  // Filters and price range

  public static clearFiltersButton = 'role=button[name=/clear|reset/i]';

  public static priceMinHandle = 'role=slider >> nth=0';

  public static priceMaxHandle = 'role=slider >> nth=1';

  public static outOfStockLabel = 'text=Out of stock';

  // Favourites

  public static favouriteButton = 'role=button[name=/favou?rite|wishlist/i]';

  public static removeFavouriteButton = 'role=button[name=/remove|delete/i]';

  // Admin forms

  public static saveButton = 'role=button[name=/save|submit/i]';
}