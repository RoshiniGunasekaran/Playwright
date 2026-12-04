import { test, expect } from '@playwright/test';
import { z } from 'zod';
import { env } from '../../config/env';
import { randomPhoneNumber } from '../../utils/common/randomData';
import { getLatestOtp, generateWrongOtp } from '../../utils/application/otpUtils';
import { users } from '../../utils/application/appData';

// API layer: the same business rules as the UI tests, checked WITHOUT a browser.
// WHY: an API test takes ~20 ms, a UI test ~1 s. Rules (3 attempts, expiry, one-time use)
// belong here; the UI tests then only prove the screen shows the result of the rule.
// No browser is used, so this file also runs in the pipeline long before the slow UI tests.

// ---- Contracts. If the backend renames a field, the schema fails with a precise message. ----
// .strict() = an UNEXPECTED extra field also fails (it could leak data such as the OTP itself).
const okSchema = z.object({ ok: z.literal(true) }).strict();
const errorSchema = z.object({ ok: z.literal(false), message: z.string().min(1) }).strict();
const otpSentSchema = z.object({
  ok: z.literal(true),
  message: z.string(),
  expiresInSeconds: z.number().int().positive(),
}).strict();
const meSchema = z.object({
  ok: z.literal(true),
  name: z.string(),
  identity: z.string(),
  method: z.enum(['Password', 'OTP']),
}).strict();

test.describe('Auth API contract and rules', () => {
  test('TC_API_001: password login returns the success contract and a session', { tag: '@smoke' }, async ({ request }) => {
    const response = await request.post('/api/login', {
      data: { username: users.validUser.username, password: users.validUser.password },
    });
    expect(response.status()).toBe(200);
    okSchema.parse(await response.json());

    // The session cookie set by the login must now identify the user.
    const me = await request.get('/api/me');
    expect(me.status()).toBe(200);
    const body = meSchema.parse(await me.json());
    expect(body).toMatchObject({ identity: users.validUser.username, method: 'Password' });
  });

  // Data-driven negative tests: one row = one test, the status code is part of the contract.
  const rejected = [
    { id: 'TC_API_002', name: 'wrong password', body: { username: 'student', password: 'nope' }, status: 401 },
    { id: 'TC_API_003', name: 'missing username', body: { username: '', password: 'Password123' }, status: 400 },
    { id: 'TC_API_004', name: 'locked account', body: { username: 'locked_user', password: 'Password123' }, status: 403 },
    { id: 'TC_API_005', name: 'no body at all', body: {}, status: 400 },
  ];
  for (const row of rejected) {
    test(`${row.id}: login rejected - ${row.name} -> ${row.status}`, async ({ request }) => {
      const response = await request.post('/api/login', { data: row.body });
      expect(response.status()).toBe(row.status);
      errorSchema.parse(await response.json());
      // A rejected login must NOT create a session.
      expect((await request.get('/api/me')).status()).toBe(401);
    });
  }

  test('TC_API_006: OTP send returns the contract and never exposes the code in the response', async ({ request }) => {
    const response = await request.post('/api/otp/send', { data: { phone: randomPhoneNumber() } });
    expect(response.status()).toBe(200);
    const raw = await response.text();
    otpSentSchema.parse(JSON.parse(raw)); // .strict() already rejects an extra "otp" field
    expect(raw).not.toMatch(/\d{6}/);     // belt and braces: no 6-digit code anywhere in the body
  });

  test('TC_API_007: OTP send rejects an invalid phone number', async ({ request }) => {
    const response = await request.post('/api/otp/send', { data: { phone: '12345' } });
    expect(response.status()).toBe(400);
    errorSchema.parse(await response.json());
  });

  test('TC_API_008: full OTP flow by API - correct code logs in, same code cannot be reused', { tag: '@smoke' }, async ({ request }) => {
    const phone = randomPhoneNumber();
    await request.post('/api/otp/send', { data: { phone } });
    const otp = await getLatestOtp(request, phone);

    const verify = await request.post('/api/otp/verify', { data: { phone, otp } });
    expect(verify.status()).toBe(200);
    okSchema.parse(await verify.json());

    // One-time use: a second verify with the same code must fail (fresh client, so no session confuses the result).
    const second = await request.post('/api/otp/verify', { data: { phone, otp } });
    expect(second.status()).toBe(400);
    expect(errorSchema.parse(await second.json()).message).toContain('request an OTP');
  });

  test('TC_API_009: three wrong OTPs lock the code (429), even the correct one is refused', async ({ request }) => {
    const phone = randomPhoneNumber();
    await request.post('/api/otp/send', { data: { phone } });
    const otp = await getLatestOtp(request, phone);

    const statuses: number[] = [];
    for (let i = 0; i < 3; i++) {
      const r = await request.post('/api/otp/verify', { data: { phone, otp: generateWrongOtp(otp) } });
      statuses.push(r.status());
    }
    expect(statuses).toEqual([401, 401, 429]); // 2 x "Attempts left", then locked

    const correct = await request.post('/api/otp/verify', { data: { phone, otp } });
    expect(correct.status()).toBe(429);
  });

  test('TC_API_010: protected test endpoints refuse a missing or wrong API key', async ({ request }) => {
    const phone = randomPhoneNumber();
    const noKey = await request.get('/api/test/sms-inbox', { params: { phone } });
    expect(noKey.status()).toBe(401);
    const wrongKey = await request.get('/api/test/sms-inbox', {
      params: { phone }, headers: { 'x-test-api-key': env.testApiKey + 'x' },
    });
    expect(wrongKey.status()).toBe(401);
  });

  test('TC_API_011: a protected page redirects an anonymous user to the login page', async ({ request }) => {
    const response = await request.get('/dashboard', { maxRedirects: 0 });
    expect(response.status()).toBe(302);
    expect(response.headers()['location']).toContain('/login');
    expect(response.headers()['cache-control']).toContain('no-store'); // Back button must not show a cached copy
  });
});
