import { test } from '../../fixtures/baseTest';
import { otpData, loginData } from '../../utils/application/appData';
import { getLatestOtp } from '../../utils/application/otpUtils';

// Input validation of the OTP page. Every row of otp-data.json becomes one test.
test.describe('OTP page - phone number validation', () => {
  test.beforeEach(async ({ pages }) => {
    await pages.otpLoginPage.open();
  });

  for (const row of otpData.invalidPhones) {
    test(`${row.id}: ${row.name}`, async ({ pages, verify }) => {
      await pages.otpLoginPage.requestOtp(row.phone);

      await verify.otp.expectErrorMessage(row.expectedMessage);
      await verify.otp.expectOtpSectionHidden(); // no OTP step for an invalid phone
    });
  }
});

test.describe('OTP page - OTP code validation', () => {
  // Set-up for every test: open the page and request an OTP for a new phone number.
  test.beforeEach(async ({ pages, verify, otpPhone }) => {
    await pages.otpLoginPage.open();
    await pages.otpLoginPage.requestOtp(otpPhone);
    // Wait until the page has finished processing the answer (it clears the OTP box at that moment).
    await verify.otp.expectStatusMessage(otpData.messages.otpSent);
    await verify.otp.expectOtpStepShown(otpPhone);
  });

  for (const row of otpData.invalidOtps) {
    test(`${row.id}: ${row.name}`, async ({ pages, verify }) => {
      await pages.otpLoginPage.submitOtp(row.otp);

      await verify.otp.expectErrorMessage(row.expectedMessage);
      await verify.otp.expectOnOtpLoginPage(); // still on the OTP page
    });
  }

  test('TC_OTP_023: format errors do not use up an attempt (the real OTP still works)', async ({ pages, verify, request, otpPhone }) => {
    // Use the "OTP with letters" row of the data file (bad format).
    const badFormat = otpData.invalidOtps.find((row) => row.otp === '12ab56')!;
    // maxAttempts bad-format codes, but the app rejects them BEFORE counting an attempt.
    for (let i = 0; i < otpData.maxAttempts; i++) {
      await pages.otpLoginPage.submitOtp(badFormat.otp);
    }
    await verify.otp.expectErrorMessage(badFormat.expectedMessage);

    await pages.otpLoginPage.submitOtp(await getLatestOtp(request, otpPhone));
    await verify.dashboard.expectLoggedIn(otpData.dashboardName, loginData.dashboard.methodOtp, otpPhone);
  });
});
