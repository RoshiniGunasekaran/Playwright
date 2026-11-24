import { Page } from '@playwright/test';

export const otpLoginLocators = (page: Page) => ({
  heading: page.getByRole('heading', { name: 'Log in with OTP' }),
  phoneInput: page.getByLabel('Phone number'),
  // exact: true is needed here: "Send OTP" is also a part of the name "Resend OTP"
  sendOtpButton: page.getByRole('button', { name: 'Send OTP', exact: true }),
  otpSection: page.locator('#otp-section'), // hidden until the first OTP is sent
  otpInput: page.getByLabel('OTP', { exact: true }),
  verifyOtpButton: page.getByRole('button', { name: 'Verify OTP', exact: true }),
  resendOtpButton: page.getByRole('button', { name: 'Resend OTP', exact: true }),
  phoneShownText: page.getByTestId('otp-phone'),
  statusMessage: page.getByTestId('otp-status'),
  errorMessage: page.getByTestId('otp-error'),
  passwordLoginLink: page.getByRole('link', { name: 'Log in with password' }),
});
