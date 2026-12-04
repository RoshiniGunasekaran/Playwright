import { test, expect } from '@playwright/test';
import { readJson } from '../../utils/common/dataReader';
import { randomPhoneNumber, makeString } from '../../utils/common/randomData';
import { timestampForFileName } from '../../utils/common/dateTime';
import { getLatestOtp, expireOtp, generateWrongOtp } from '../../utils/application/otpUtils';
import { loginData, otpData, users } from '../../utils/application/appData';
import { LoginData } from '../../types/data.types';

// These tests check OUR OWN helper methods (framework validation).
// They use only the "request" fixture (calls the app API), so no browser window opens.

test.describe('Framework utilities - common utils', () => {
  test('TC_FW_001: readJson loads a data file with the expected content', async () => {
    const data = readJson<LoginData>('test-data/login-data.json');
    expect(data.paths.login).toBe('/login');
    expect(data.invalidLogins.length).toBeGreaterThan(0);
  });

  test('TC_FW_002: readJson gives a clear error for a missing file', async () => {
    expect(() => readJson('test-data/does-not-exist.json')).toThrow(
      'Could not read data file: data/test-data/does-not-exist.json'
    );
  });

  test('TC_FW_003: randomPhoneNumber always gives 10 digits starting with 6-9', async () => {
    for (let i = 0; i < 50; i++) {
      expect(randomPhoneNumber()).toMatch(/^[6-9]\d{9}$/);
    }
  });

  test('TC_FW_004: randomPhoneNumber gives a different number each time', async () => {
    const numbers = new Set<string>();
    for (let i = 0; i < 50; i++) {
      numbers.add(randomPhoneNumber());
    }
    expect(numbers.size).toBe(50);
  });

  test('TC_FW_005: makeString builds a text of the exact length', async () => {
    expect(makeString(50)).toHaveLength(50);
    expect(makeString(51)).toHaveLength(51);
    expect(makeString(3, 'x')).toBe('xxx');
  });

  test('TC_FW_006: timestampForFileName is safe to use inside a file name', async () => {
    expect(timestampForFileName(new Date(2026, 10, 24, 9, 5, 7, 42))).toBe('2026-11-24_09-05-07-042');
    expect(timestampForFileName()).toMatch(/^\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}-\d{3}$/);
  });

  test('TC_FW_007: users data file has the expected accounts', async () => {
    expect(users.validUser.username).toBe('student');
    expect(users.lockedUser.username).toBe('locked_user');
    expect(loginData.titles.login).toContain('Login');
  });
});

test.describe('Framework utilities - OTP utils (application utils)', () => {
  test('TC_FW_008: getLatestOtp returns the real OTP that the app sent', async ({ request }) => {
    const phone = randomPhoneNumber();
    await request.post('/api/otp/send', { data: { phone } });

    const otp = await getLatestOtp(request, phone);
    expect(otp).toMatch(/^\d{6}$/);

    // Proof that it is the REAL code: the app accepts it.
    const verify = await request.post('/api/otp/verify', { data: { phone, otp } });
    expect((await verify.json()).ok).toBe(true);
  });

  test('TC_FW_009: getLatestOtp returns the newest OTP after a resend', async ({ request }) => {
    const phone = randomPhoneNumber();
    await request.post('/api/otp/send', { data: { phone } });
    const firstOtp = await getLatestOtp(request, phone, 1);
    await request.post('/api/otp/send', { data: { phone } });
    const secondOtp = await getLatestOtp(request, phone, 2);

    // The newest OTP works. (If both codes are equal by chance, the check below still holds.)
    const verify = await request.post('/api/otp/verify', { data: { phone, otp: secondOtp } });
    expect((await verify.json()).ok).toBe(true);
    expect(firstOtp).toMatch(/^\d{6}$/);
  });

  test('TC_FW_010: getLatestOtp fails with a clear error when no SMS was sent', async ({ request }) => {
    const phone = randomPhoneNumber(); // nobody sent an OTP to this number
    await expect(getLatestOtp(request, phone, 1, 1000)).rejects.toThrow('No OTP SMS arrived');
  });

  test('TC_FW_011: expireOtp makes a correct OTP fail with the "expired" message', async ({ request }) => {
    const phone = randomPhoneNumber();
    await request.post('/api/otp/send', { data: { phone } });
    const otp = await getLatestOtp(request, phone);

    await expireOtp(request, phone);

    const verify = await request.post('/api/otp/verify', { data: { phone, otp } });
    const body = await verify.json();
    expect(body.ok).toBe(false);
    expect(body.message).toContain(otpData.messages.expired);
  });

  test('TC_FW_012: generateWrongOtp gives a 6-digit code that is never the real one', async () => {
    for (let i = 0; i < 100; i++) {
      const wrong = generateWrongOtp('123456');
      expect(wrong).toMatch(/^\d{6}$/);
      expect(wrong).not.toBe('123456');
    }
  });
});
