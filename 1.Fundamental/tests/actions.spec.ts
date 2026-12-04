import { test, expect } from '@playwright/test';

test('Playwright basic actions practice', async ({ page, context }) => {

    // Navigation
    await page.goto('https://www.saucedemo.com/');
    console.log(await page.title());
    console.log(page.url());

    await page.reload();

    // Locators
    const username = page.getByLabel('Username');
    const password = page.getByLabel('Password');

    // Text input actions
    await username.fill('standard_user');
    await password.fill('secret_sauce');

    await username.clear();
    await username.fill('standard_user');
    await username.press('End');

    // Click the login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Check the products page
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products')).toBeVisible();

    // Find products using different locators
    console.log(await page.getByText('Products').textContent());
    console.log(await page.locator('.inventory_item_name').allInnerTexts());

    const firstProduct = page.locator('.inventory_item').first();
    const firstProductName = firstProduct.locator('.inventory_item_name');

    console.log(await firstProductName.textContent());
    console.log(await firstProductName.innerText());
    console.log(await firstProductName.getAttribute('class'));

    // Element state
    console.log(await firstProductName.isVisible());
    console.log(await firstProductName.isHidden());

    const addButton = firstProduct.getByRole('button', { name: 'Add to cart' });
    console.log(await addButton.isEnabled());
    console.log(await addButton.isDisabled());

    // Mouse actions
    await firstProduct.hover();
    await page.mouse.move(300, 300);
    await page.mouse.wheel(0, 300);

    // Dropdown actions
    await page.locator('.product_sort_container').selectOption('az');
    await page.locator('.product_sort_container').selectOption({ label: 'Price (low to high)' });

    // Open a product and go back
    await page.locator('.inventory_item_name').first().click();
    await page.goBack();
    await expect(page).toHaveURL(/inventory.html/);

    // Add a product to the cart
    const product = page.locator('.inventory_item').first();
    await product.getByRole('button', { name: 'Add to cart' }).click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Remove the product and add it again
    await product.getByRole('button', { name: 'Remove' }).click();
    await product.getByRole('button', { name: 'Add to cart' }).click();

    // Open the cart
    await page.getByRole('link', { name: 'Shopping Cart' }).click();

    console.log(await page.locator('.cart_item').innerText());

    // Checkout
    await page.getByRole('button', { name: 'Checkout' }).click();

    await page.getByLabel('First Name').fill('Test');
    await page.getByLabel('Last Name').fill('User');
    await page.getByLabel('Zip/Postal Code').fill('600001');

    await page.getByRole('button', { name: 'Continue' }).click();

    // Check order details
    console.log(await page.locator('.summary_info').innerText());

    await page.getByRole('button', { name: 'Finish' }).click();

    // Order confirmation
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

    // Screenshots
    await page.screenshot({ path: 'order-page.png', fullPage: true });
    await page.locator('.complete-header').screenshot({ path: 'order-message.png' });

    // Return to the products page
    await page.getByRole('button', { name: 'Back Home' }).click();

    // Open and close the menu
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#react-burger-cross-btn').click();

    // Log out
    await page.locator('#react-burger-menu-btn').click();
    await page.getByRole('link', { name: 'Logout' }).click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');

    // Tabs and windows
    const secondPage = await context.newPage();
    await secondPage.goto('https://www.saucedemo.com/');

    console.log(context.pages().length);

    await secondPage.close();

    // Other basic action examples
    // page.getByPlaceholder('Enter your name');
    // page.getByTestId('submit-button');
    // page.getByRole('checkbox', { name: 'Remember me' }).check();
    // page.getByRole('checkbox', { name: 'Remember me' }).uncheck();
    // page.getByRole('checkbox', { name: 'Remember me' }).setChecked(true);
    // page.getByRole('button', { name: 'Example' }).dblclick();
    // page.keyboard.press('Enter');
    // page.keyboard.type('Hello');
    // page.mouse.click(200, 300);
    // page.mouse.down();
    // page.mouse.up();
    // page.locator('#example').waitFor();
    // page.waitForURL('**/dashboard');

});