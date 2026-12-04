import { APIRequestContext, expect } from '@playwright/test';
import { env } from '../../config/env';
import { otpData } from './appData';
import { randomDigits } from '../common/randomData';

// These helpers know how OUR sample app delivers an OTP: it puts the "SMS" into a
// fake inbox that tests can read. The secret key comes from the .env file.
const apiHeaders = { 'x-test-api-key': env.testApiKey };

type SmsMessage = { to: string; text: string; sentAt: string };

// Reads all SMS messages that were sent to one phone number.
async function readInbox(request: APIRequestContext, phone: string): Promise<SmsMessage[]> {
  const response = await request.get('/api/test/sms-inbox', {
    params: { phone },
    headers: apiHeaders,
  });
  if (!response.ok()) {
    throw new Error(
      `Could not read the SMS inbox (status ${response.status()}). ` +
        'Check TEST_MODE and TEST_API_KEY in the .env file.'
    );
  }
  const body = await response.json();
  return body.messages as SmsMessage[];
}

// Returns the OTP from the newest SMS sent to this phone number.
// expectedMessageCount: wait until the inbox has at least this many messages.
//   Use 1 after the first "Send OTP", and 2 after one "Resend OTP", and so on.
//   Without this, a test could read the OLD message before the new one arrives.
export async function getLatestOtp(
  request: APIRequestContext,
  phone: string,
  expectedMessageCount: number = 1,
  timeoutMs: number = 5000
): Promise<string> {
  // expect.poll asks again and again until the number is big enough, or the time is over.
  await expect
    .poll(async () => (await readInbox(request, phone)).length, {
      message: `No OTP SMS arrived for phone ${phone}`,
      timeout: timeoutMs,
    })
    .toBeGreaterThanOrEqual(expectedMessageCount);

  const messages = await readInbox(request, phone);
  const newestMessage = messages[messages.length - 1];

  // The SMS text is like "Your OTP is 482913. It is valid for 60 seconds."
  // The pattern (from otp-data.json) has brackets around the 6 digits, so match[1] is the OTP.
  const match = newestMessage.text.match(new RegExp(otpData.smsOtpPattern));
  if (!match) {
    throw new Error(`Could not find an OTP in the SMS text: "${newestMessage.text}"`);
  }
  return match[1];
}

// Makes the current OTP of a phone number expired immediately (no waiting for 60 seconds).
export async function expireOtp(request: APIRequestContext, phone: string): Promise<void> {
  const response = await request.post('/api/test/expire-otp', {
    data: { phone },
    headers: apiHeaders,
  });
  if (!response.ok()) {
    throw new Error(`Could not expire the OTP for ${phone} (status ${response.status()}).`);
  }
}

// Gives a 6-digit OTP that is different from the real one.
// It has the correct format, so the app checks it and says "Invalid OTP".
export function generateWrongOtp(realOtp: string): string {
  let wrongOtp = randomDigits(otpData.otpLength);
  while (wrongOtp === realOtp) {
    wrongOtp = randomDigits(otpData.otpLength);
  }
  return wrongOtp;
}
