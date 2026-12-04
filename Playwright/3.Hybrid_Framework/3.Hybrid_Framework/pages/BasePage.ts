import { Page, Locator, expect, test } from '@playwright/test';

// BasePage has the common actions that every page needs.
// LoginPage, InventoryPage, CartPage and CheckoutPage all "extend" this class,
// so we write click / fill / verify code only one time here.
// test.step() makes every action show as a step in the HTML report.
export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // ---------- Actions ----------

    async open(path: string = '/') {
        await test.step(`Open page: ${path}`, async () => {
            await this.page.goto(path);
        });
    }

    async click(locator: Locator, elementName: string) {
        await test.step(`Click on ${elementName}`, async () => {
            await locator.click();
        });
    }

    async fill(locator: Locator, value: string, elementName: string) {
        await test.step(`Fill ${elementName} with "${value}"`, async () => {
            await locator.fill(value);
        });
    }

    async selectOption(locator: Locator, value: string, elementName: string) {
        await test.step(`Select "${value}" in ${elementName}`, async () => {
            await locator.selectOption(value);
        });
    }

    // ---------- Get values ----------

    async getAllTexts(locator: Locator): Promise<string[]> {
        return await locator.allTextContents();
    }

    // ---------- Verifications ----------

    async verifyUrlContains(text: RegExp) {
        await expect(this.page).toHaveURL(text);
    }

    async verifyVisible(locator: Locator) {
        await expect(locator).toBeVisible();
    }

    async verifyHidden(locator: Locator) {
        await expect(locator).toBeHidden();
    }

    async verifyText(locator: Locator, expectedText: string) {
        await expect(locator).toHaveText(expectedText);
    }

    async verifyContainsText(locator: Locator, expectedText: string) {
        await expect(locator).toContainText(expectedText);
    }
}
