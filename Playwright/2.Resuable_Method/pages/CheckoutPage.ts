import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator;
    readonly errorMessage: Locator;
    readonly summaryItemNames: Locator;
    readonly itemTotalLabel: Locator;
    readonly finishButton: Locator;
    readonly confirmationHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator(".title");
        this.firstNameInput = page.locator("#first-name");
        this.lastNameInput = page.locator("#last-name");
        this.postalCodeInput = page.locator("#postal-code");
        this.continueButton = page.locator("#continue");
        this.cancelButton = page.locator("#cancel");
        this.errorMessage = page.locator("[data-test='error']");
        this.summaryItemNames = page.locator(".inventory_item_name");
        this.itemTotalLabel = page.locator(".summary_subtotal_label");
        this.finishButton = page.locator("#finish");
        this.confirmationHeader = page.locator(".complete-header");
    }

    async fillCustomerInformation(firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async clickContinue() {
        await this.continueButton.click();
    }

    async clickFinish() {
        await this.finishButton.click();
    }

    async clickCancel() {
        await this.cancelButton.click();
    }

    async verifyCustomerInfoPageLoaded() {
        await expect(this.page).toHaveURL(/checkout-step-one/);
        await expect(this.pageTitle).toHaveText('Checkout: Your Information');
    }

    async verifyOverviewPageLoaded() {
        await expect(this.page).toHaveURL(/checkout-step-two/);
        await expect(this.pageTitle).toHaveText('Checkout: Overview');
    }

    async verifyErrorMessage(expectedMessage: string) {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(expectedMessage);
    }

    async verifyProductInSummary(productName: string) {
        await expect(this.summaryItemNames.filter({ hasText: productName })).toBeVisible();
    }

    async verifyItemTotal(expectedTotal: string) {
        await expect(this.itemTotalLabel).toHaveText(`Item total: $${expectedTotal}`);
    }

    async verifyOrderComplete() {
        await expect(this.page).toHaveURL(/checkout-complete/);
        await expect(this.pageTitle).toHaveText('Checkout: Complete!');
        await expect(this.confirmationHeader).toHaveText('Thank you for your order!');
    }
}