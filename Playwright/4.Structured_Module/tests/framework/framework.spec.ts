import { test, expect } from '../../fixtures/baseTest';
import * as fs from 'fs';
import { users } from '../../utils/application/appData';

// Framework validation: do our own building blocks (BasePage, locators, fixtures) work?
test.describe('Framework validation', () => {
  test('TC_FW_013: BasePage.takeScreenshot saves a real image file', async ({ pages }) => {
    await pages.loginPage.open();

    const filePath = await pages.loginPage.takeScreenshot('TC_FW_013 check');

    expect(fs.existsSync(filePath)).toBe(true);
    expect(fs.statSync(filePath).size).toBeGreaterThan(1000); // an empty file would be a failed screenshot
    expect(filePath).toMatch(/TC-FW-013-check_\d{4}-\d{2}-\d{2}_.*\.png$/);
    fs.unlinkSync(filePath); // clean up our own check file
  });

  test('TC_FW_014: every locator of the login page finds exactly one element', async ({ pages }) => {
    await pages.loginPage.open();
    for (const [name, locator] of Object.entries(pages.loginPage.locators)) {
      await expect(locator, `login locator "${name}"`).toHaveCount(1);
    }
  });

  test('TC_FW_015: every locator of the OTP page finds exactly one element', async ({ pages, verify, otpPhone }) => {
    await pages.otpLoginPage.open();
    // getByRole ignores hidden elements, and the OTP step is hidden until an OTP is sent.
    // So we request an OTP first, then all locators of the page can be found.
    await pages.otpLoginPage.requestOtp(otpPhone);
    await verify.otp.expectOtpStepShown(otpPhone);
    for (const [name, locator] of Object.entries(pages.otpLoginPage.locators)) {
      await expect(locator, `OTP locator "${name}"`).toHaveCount(1);
    }
  });

  test('TC_FW_016: every locator of the dashboard page finds exactly one element', async ({ pages }) => {
    await pages.loginPage.open();
    await pages.loginPage.login(users.validUser.username, users.validUser.password);
    await expect(pages.dashboardPage.locators.welcomeHeading).toContainText(users.validUser.fullName);

    for (const [name, locator] of Object.entries(pages.dashboardPage.locators)) {
      await expect(locator, `dashboard locator "${name}"`).toHaveCount(1);
    }
  });

  test('TC_FW_017: the otpPhone fixture gives a valid 10-digit phone number', async ({ otpPhone }) => {
    expect(otpPhone).toMatch(/^[6-9]\d{9}$/);
  });
});
