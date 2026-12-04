import { APIRequestContext } from '@playwright/test';
import { test, expect } from '../../fixtures/baseTest';
import { PageFactory } from '../../pages/PageFactory';
import { Assertions } from '../../assertions/Assertions';
import { otpData, loginData } from '../../utils/application/appData';
import { getLatestOtp, expireOtp, generateWrongOtp } from '../../utils/application/otpUtils';

// ---------- Small helpers used by several tests in this file ----------
// WHY they wait for the status message: when the page receives the answer of "Send OTP" it clears the
// OTP box. If a test typed the OTP before that moment, the page would wipe it (a race condition).
// Waiting for the status message means "the page has finished processing the answer".

async function sendOtpAndReadIt(pages: PageFactory, verify: Assertions, request: APIRequestContext, phone: string) {
  await pages.otpLoginPage.requestOtp(phone);
  await verify.otp.expectStatusMessage(otpData.messages.otpSent);
  return getLatestOtp(request, phone, 1);
}

async function resendAndReadOtp(pages: PageFactory, verify: Assertions, request: APIRequestContext, phone: string, smsCount: number) {
  await pages.otpLoginPage.clickResendOtp();
  await verify.otp.expectStatusMessage(otpData.messages.otpResent);
  return getLatestOtp(request, phone, smsCount);
}

// Enters wrong OTPs until the OTP is locked. After each try it waits for the exact message, so the
// next try never starts before the answer of the previous one has arrived.
async function lockOtpWithWrongAttempts(pages: PageFactory, verify: Assertions, realOtp: string) {
  for (let attempt = 1; attempt <= otpData.maxAttempts; attempt++) {
    await pages.otpLoginPage.submitOtp(generateWrongOtp(realOtp));
    const isLastAttempt = attempt === otpData.maxAttempts;
    await verify.otp.expectErrorContains(
      isLastAttempt ? otpData.messages.locked : `Attempts left: ${otpData.maxAttempts - attempt}`
    );
  }
}

// OTP login flow. The OTP is read from the sample app's test SMS inbox (see otpUtils.ts).
// Nothing is hardcoded: every test uses a new random phone number (otpPhone fixture).
test.describe('OTP login', () => {
  test.beforeEach(async ({ pages }) => {
    await pages.otpLoginPage.open();
  });

  test('TC_OTP_001: OTP page loads and shows only the phone number step', async ({ verify }) => {
    await verify.otp.expectOnOtpLoginPage();
    await verify.otp.expectPhoneStepOnly();
  });

  test('TC_OTP_002: valid phone + valid OTP logs the user in', { tag: '@smoke' }, async ({ pages, verify, request, otpPhone }) => {
    await pages.otpLoginPage.requestOtp(otpPhone);
    await verify.otp.expectStatusMessage(otpData.messages.otpSent);
    await verify.otp.expectOtpStepShown(otpPhone);

    const otp = await getLatestOtp(request, otpPhone);
    await pages.otpLoginPage.submitOtp(otp);

    await verify.dashboard.expectLoggedIn(otpData.dashboardName, loginData.dashboard.methodOtp, otpPhone);
    await pages.dashboardPage.takeScreenshot('TC_OTP_002 dashboard after OTP login');
  });

  test('TC_OTP_003: Resend OTP sends a new OTP and the new OTP logs the user in', async ({ pages, verify, request, otpPhone }) => {
    await sendOtpAndReadIt(pages, verify, request, otpPhone);
    await verify.otp.expectOtpStepShown(otpPhone);

    const newOtp = await resendAndReadOtp(pages, verify, request, otpPhone, 2); // waits for the 2nd SMS
    await pages.otpLoginPage.submitOtp(newOtp);

    await verify.dashboard.expectLoggedIn(otpData.dashboardName, loginData.dashboard.methodOtp, otpPhone);
  });

  test('TC_OTP_017: wrong OTP with a valid format is rejected with attempts left', async ({ pages, verify, request, otpPhone }) => {
    const realOtp = await sendOtpAndReadIt(pages, verify, request, otpPhone);

    await pages.otpLoginPage.submitOtp(generateWrongOtp(realOtp));

    await verify.otp.expectErrorMessage(otpData.messages.attemptsLeft);
    await verify.otp.expectOnOtpLoginPage(); // not logged in
  });

  test('TC_OTP_018: after the maximum wrong attempts the OTP is locked, even the correct code fails', async ({ pages, verify, request, otpPhone }) => {
    const realOtp = await sendOtpAndReadIt(pages, verify, request, otpPhone);
    await lockOtpWithWrongAttempts(pages, verify, realOtp);

    await pages.otpLoginPage.submitOtp(realOtp); // the correct code must NOT work now
    await verify.otp.expectErrorContains(otpData.messages.locked);
    await verify.otp.expectOnOtpLoginPage();
  });

  test('TC_OTP_019: after a lock, Resend OTP gives a new working OTP', async ({ pages, verify, request, otpPhone }) => {
    const realOtp = await sendOtpAndReadIt(pages, verify, request, otpPhone);
    await lockOtpWithWrongAttempts(pages, verify, realOtp);

    const newOtp = await resendAndReadOtp(pages, verify, request, otpPhone, 2);
    await pages.otpLoginPage.submitOtp(newOtp);

    await verify.dashboard.expectLoggedIn(otpData.dashboardName, loginData.dashboard.methodOtp, otpPhone);
  });

  test('TC_OTP_020: expired OTP is rejected with the expired message', async ({ pages, verify, request, otpPhone }) => {
    const otp = await sendOtpAndReadIt(pages, verify, request, otpPhone);
    await expireOtp(request, otpPhone); // test helper of the sample app: no 60 second wait

    await pages.otpLoginPage.submitOtp(otp);

    await verify.otp.expectErrorContains(otpData.messages.expired);
    await verify.otp.expectOnOtpLoginPage();
  });

  test('TC_OTP_021: an OTP can be used only once', async ({ pages, verify, request, otpPhone }) => {
    const otp = await sendOtpAndReadIt(pages, verify, request, otpPhone);
    await pages.otpLoginPage.submitOtp(otp);
    await verify.dashboard.expectLoggedIn(otpData.dashboardName, loginData.dashboard.methodOtp, otpPhone);

    // The UI cannot show this step again, so we call the same API the page uses.
    const secondUse = await request.post('/api/otp/verify', { data: { phone: otpPhone, otp } });
    expect(secondUse.ok()).toBe(false);
    expect((await secondUse.json()).message).toBe(otpData.messages.notRequested);
  });

  test('TC_OTP_022: user logs out after an OTP login and the session ends', async ({ pages, verify, request, otpPhone }) => {
    const otp = await sendOtpAndReadIt(pages, verify, request, otpPhone);
    await pages.otpLoginPage.submitOtp(otp);
    await verify.dashboard.expectLoggedIn(otpData.dashboardName, loginData.dashboard.methodOtp, otpPhone);

    await pages.dashboardPage.logout();
    await verify.login.expectOnLoginPage();
    await verify.login.expectPageMessage(loginData.messages.loggedOut);

    await pages.dashboardPage.open();
    await verify.login.expectPageMessage(loginData.messages.sessionRequired);
  });
});
