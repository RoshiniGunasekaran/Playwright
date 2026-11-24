import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    readonly logo: Locator;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page); // calls the BasePage constructor
        this.logo = page.locator('.login_logo');
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator("[data-test='error']");
    }

    async goToLoginPage() {
        await this.open('/');
    }

    async login(username: string, password: string) {
        await this.fill(this.username, username, 'username');
        await this.fill(this.password, password, 'password');
        await this.click(this.loginButton, 'Login button');
    }

    async verifyLoginPageElements() {
        await this.verifyVisible(this.logo);
        await this.verifyVisible(this.username);
        await this.verifyVisible(this.password);
        await expect(this.loginButton).toBeEnabled();
    }

    async verifyErrorMessage(expectedMessage: string) {
        await this.verifyVisible(this.errorMessage);
        await this.verifyContainsText(this.errorMessage, expectedMessage);
    }
}
