import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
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
    readonly backHomeButton: Locator;

    constructor(page: Page) {
        super(page);
        this.pageTitle = page.locator('.title');
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.cancelButton = page.locator('#cancel');
        this.errorMessage = page.locator("[data-test='error']");
        this.summaryItemNames = page.locator('.inventory_item_name');
        this.itemTotalLabel = page.locator('.summary_subtotal_label');
        this.finishButton = page.locator('#finish');
        this.confirmationHeader = page.locator('.complete-header');
        this.backHomeButton = page.locator('#back-to-products');
    }

    async fillCustomerInformation(firstName: string, lastName: string, postalCode: string) {
        await this.fill(this.firstNameInput, firstName, 'first name');
        await this.fill(this.lastNameInput, lastName, 'last name');
        await this.fill(this.postalCodeInput, postalCode, 'postal code');
    }

    async clickContinue() {
        await this.click(this.continueButton, 'Continue button');
    }

    async clickFinish() {
        await this.click(this.finishButton, 'Finish button');
    }

    async clickCancel() {
        await this.click(this.cancelButton, 'Cancel button');
    }

    async clickBackHome() {
        await this.click(this.backHomeButton, 'Back Home button');
    }

    async verifyCustomerInfoPageLoaded() {
        await this.verifyUrlContains(/checkout-step-one/);
        await this.verifyText(this.pageTitle, 'Checkout: Your Information');
    }

    async verifyOverviewPageLoaded() {
        await this.verifyUrlContains(/checkout-step-two/);
        await this.verifyText(this.pageTitle, 'Checkout: Overview');
    }

    async verifyErrorMessage(expectedMessage: string) {
        await this.verifyVisible(this.errorMessage);
        await this.verifyContainsText(this.errorMessage, expectedMessage);
    }

    async verifyProductInSummary(productName: string) {
        await this.verifyVisible(this.summaryItemNames.filter({ hasText: productName }));
    }

    async verifyItemTotal(expectedTotal: number) {
        await this.verifyText(this.itemTotalLabel, `Item total: $${expectedTotal}`);
    }

    async verifyOrderComplete(thankYouMessage: string) {
        await this.verifyUrlContains(/checkout-complete/);
        await this.verifyText(this.pageTitle, 'Checkout: Complete!');
        await this.verifyText(this.confirmationHeader, thankYouMessage);
    }
}
