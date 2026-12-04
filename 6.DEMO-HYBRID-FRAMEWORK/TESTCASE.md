Login: login.spec.ts

TC_LOGIN_001: standard user can log in

Precondition: logged out, on the login page.
Steps: enter user and password, click Login.
Data: standard_user
Expected: URL is /inventory.html, page title is "Products".

TC_LOGIN_002: problem user can log in

Same steps. Data: problem_user. Expected: reaches Products.

TC_LOGIN_003: performance glitch user can log in

Same steps. Data: performance_glitch_user. Expected: reaches Products (may be slower).

TC_LOGIN_004: error user can log in

Same steps. Data: error_user. Expected: reaches Products.

TC_LOGIN_005: visual user can log in

Same steps. Data: visual_user. Expected: reaches Products.

TC_LOGIN_006: locked out user is blocked

Steps: log in with the locked-out user.
Data: locked_out_user
Expected: error "Epic sadface: Sorry, this user has been locked out."

TC_LOGIN_007: wrong password shows an error

Steps: log in with a valid user and a wrong password.
Data: standard_user / wrong_password
Expected: "Epic sadface: Username and password do not match any user in this service."

TC_LOGIN_008: empty username shows an error

Data: empty username, secret_sauce
Expected: "Epic sadface: Username is required."

TC_LOGIN_009: empty password shows an error

Data: standard_user, empty password
Expected: "Epic sadface: Password is required." (unverified wording)

TC_LOGIN_010: password is masked by default

Steps: type a password, then inspect the password field.
Expected: the field's type attribute is password, so characters are hidden.

TC_LOGIN_011: user can log out

Precondition: logged in as standard_user.
Steps: open the menu, click Logout.
Expected: back on the login page, with the Login button visible.

TC_LOGIN_012: protected page redirects when logged out

Precondition: logged out, no session.
Steps: go directly to /inventory.html.
Expected: redirected to the login page (/).
Inventory: inventory.spec.ts

Precondition for all: logged in as standard_user, on the Products page, cart empty.

TC_INV_001: six products are listed

Expected: six product items are visible.

TC_INV_002: adding one product sets the badge to 1

Steps: click Add to cart on Backpack.
Expected: cart badge shows 1.

TC_INV_003: adding two products sets the badge to 2

Steps: add Backpack and Bike Light.
Expected: badge shows 2.

TC_INV_004: removing a product clears the badge

Steps: add Backpack, then click Remove.
Expected: badge is gone (0), and the button reads "Add to cart" again.

TC_INV_005: sort A to Z

Steps: select "Name (A to Z)".
Expected: the selected option is az, and product names are in ascending order.

TC_INV_006: sort Z to A

Steps: select "Name (Z to A)".
Expected: option za is selected, and names are in descending order. (za verified from a public code example.)

TC_INV_007: sort price low to high

Steps: select "Price (low to high)".
Expected: option lohi is selected, and prices are ascending.

TC_INV_008: sort price high to low

Steps: select "Price (high to low)".
Expected: option hilo is selected, and prices are descending.

TC_INV_009: product name opens its details page

Steps: click "Sauce Labs Backpack".
Expected: URL contains inventory-item.html, and the details title is "Sauce Labs Backpack".

TC_INV_010: Reset App State clears the cart

Precondition: Backpack in cart.
Steps: open the menu, click "Reset App State".
Expected: cart badge is cleared.
Cart: cart.spec.ts (new file)

Precondition for all: logged in as standard_user.

TC_CART_001: added items appear in the cart

Precondition: Backpack added.
Steps: open the cart.
Expected: one item named Backpack, quantity 1, price $29.99.

TC_CART_002: removing an item from the cart

Precondition: Backpack and Bike Light in cart.
Steps: click Remove on Backpack.
Expected: only Bike Light remains.

TC_CART_003: Continue Shopping returns to the product list

Precondition: on the cart page.
Steps: click Continue Shopping.
Expected: back on /inventory.html.

TC_CART_004: Checkout opens step one

Precondition: Backpack in cart.
Steps: click Checkout.
Expected: on /checkout-step-one.html, with the first-name field visible.
Checkout: checkout.spec.ts

Precondition for all: logged in, Backpack in cart, cart opened, Checkout clicked.

TC_CHK_001: valid details reach the overview

Data: Priya / Sharma / 600001
Steps: fill the form, click Continue.
Expected: on /checkout-step-two.html.

TC_CHK_002: missing first name shows an error

Data: first name empty.
Expected: "Error: First Name is required."

TC_CHK_003: missing last name shows an error

Data: last name empty (new test data entry).
Expected: "Error: Last Name is required." (unverified wording)

TC_CHK_004: missing postal code shows an error

Data: postal code empty.
Expected: "Error: Postal Code is required."

TC_CHK_005: Cancel on step one returns to the cart

Steps: click Cancel on the information step.
Expected: back on /cart.html.

TC_CHK_006: overview lists the selected item

Steps: complete step one, reach the overview.
Expected: Backpack, quantity 1, $29.99.

TC_CHK_007: totals are correct

Expected: item total $29.99, tax $2.40, total $32.39. Item total + tax equals total.
Values verified from public examples.

TC_CHK_008: Cancel on the overview returns to the product list

Steps: click Cancel on the overview.
Expected: back on /inventory.html.

TC_CHK_009: finishing the order shows confirmation

Steps: click Finish.
Expected: "Thank you for your order!", URL /checkout-complete.html, cart badge cleared.

TC_CHK_010: Back Home returns to the product list

Precondition: order complete.
Steps: click Back Home.
Expected: on /inventory.html.