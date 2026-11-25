// Sample app used as the "application under test" for the Playwright framework.
// It has two ways to log in:
//   1. Username + password (with Remember me)
//   2. Phone number + OTP (a 6 digit code sent by SMS)
// Real SMS is not sent. The "SMS" goes to a fake inbox that tests can read
// (see the "TEST ONLY" section at the bottom).

require('dotenv').config({ quiet: true });
const path = require('path');
const express = require('express');
const session = require('express-session');
const users = require('./users.json');

// ---------- Settings (can be changed in the .env file) ----------
const PORT = Number(process.env.APP_PORT) || 3000;
// FAIL-CLOSED: the test backdoor (fake SMS inbox) is OFF unless TEST_MODE is exactly "true".
// A forgotten variable must never switch a backdoor on.
const TEST_MODE = process.env.TEST_MODE === 'true';
const TEST_API_KEY = process.env.TEST_API_KEY || '';
if (TEST_MODE && !TEST_API_KEY) {
  console.error('TEST_MODE=true needs TEST_API_KEY. Refusing to start with an unprotected test API.');
  process.exit(1);
}
// New random secret on every start unless one is given: no secret is committed to git.
const SESSION_SECRET = process.env.SESSION_SECRET || require('crypto').randomBytes(32).toString('hex');
const OTP_EXPIRY_SECONDS = Number(process.env.OTP_EXPIRY_SECONDS) || 60;
const OTP_MAX_ATTEMPTS = Number(process.env.OTP_MAX_ATTEMPTS) || 3;
const REMEMBER_ME_DAYS = 7;

// ---------- Memory storage (cleared when the app restarts) ----------
const otpStore = new Map();   // phone -> { code, expiresAt, attempts, locked }
const smsInbox = new Map();   // phone -> [ { to, text, sentAt } ]

const app = express();
app.use(express.json());
app.use((req, res, next) => { req.body = req.body || {}; next(); }); // no body -> empty object
app.use(session({
  name: 'sid',
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax' },
}));
app.use(express.static(path.join(__dirname, 'public'), { index: false }));

const page = (name) => path.join(__dirname, 'public', name);
const fail = (res, status, message) => res.status(status).json({ ok: false, message });

// ---------- Pages ----------
app.get('/', (req, res) => res.redirect('/login'));
app.get('/login', (req, res) => res.sendFile(page('login.html')));
app.get('/otp-login', (req, res) => res.sendFile(page('otp-login.html')));

// The dashboard is protected. No session -> go to the login page.
// "no-store" stops the browser from showing an old copy with the Back button.
app.get('/dashboard', (req, res) => {
  res.set('Cache-Control', 'no-store');
  if (!req.session.user) return res.redirect('/login?reason=session-required');
  res.sendFile(page('dashboard.html'));
});

// ---------- Password login ----------
app.post('/api/login', (req, res) => {
  const { username = '', password = '', remember = false } = req.body;

  if (username.trim() === '') return fail(res, 400, 'Username is required');
  if (password === '') return fail(res, 400, 'Password is required');
  if (username.length > 50) return fail(res, 400, 'Username must not exceed 50 characters');

  const user = users[username];
  if (!user || user.password !== password) return fail(res, 401, 'Invalid username or password');
  if (user.locked) return fail(res, 403, 'This account is locked');

  req.session.user = { name: user.fullName, identity: username, method: 'Password' };
  // Remember me ON  -> cookie lives for 7 days (survives closing the browser)
  // Remember me OFF -> session cookie (deleted when the browser closes)
  req.session.cookie.maxAge = remember ? REMEMBER_ME_DAYS * 24 * 60 * 60 * 1000 : null;
  res.json({ ok: true });
});

// ---------- OTP login ----------
app.post('/api/otp/send', (req, res) => {
  const phone = String(req.body.phone || '').trim();

  if (phone === '') return fail(res, 400, 'Phone number is required');
  if (!/^\d{10}$/.test(phone)) return fail(res, 400, 'Enter a valid 10-digit phone number');

  // Random 6 digit code. A new request replaces the old code (old one stops working).
  const code = String(Math.floor(100000 + Math.random() * 900000));
  otpStore.set(phone, {
    code,
    expiresAt: Date.now() + OTP_EXPIRY_SECONDS * 1000,
    attempts: 0,
    locked: false,
  });

  // "Send the SMS" = put it in the fake inbox.
  const inbox = smsInbox.get(phone) || [];
  inbox.push({
    to: phone,
    text: `Your OTP is ${code}. It is valid for ${OTP_EXPIRY_SECONDS} seconds.`,
    sentAt: new Date().toISOString(),
  });
  smsInbox.set(phone, inbox);

  res.json({ ok: true, message: 'OTP sent', expiresInSeconds: OTP_EXPIRY_SECONDS });
});

app.post('/api/otp/verify', (req, res) => {
  const phone = String(req.body.phone || '').trim();
  const otp = String(req.body.otp || '').trim();

  // 1) Check the input format
  if (otp === '') return fail(res, 400, 'OTP is required');
  if (!/^\d{6}$/.test(otp)) return fail(res, 400, 'OTP must be 6 digits');

  // 2) Check the OTP state
  const record = otpStore.get(phone);
  if (!record) return fail(res, 400, 'Please request an OTP first');
  if (record.locked) return fail(res, 429, 'Too many wrong attempts. Request a new OTP');
  if (Date.now() > record.expiresAt) return fail(res, 400, 'OTP has expired. Request a new OTP');

  // 3) Compare the code
  if (otp !== record.code) {
    record.attempts += 1;
    if (record.attempts >= OTP_MAX_ATTEMPTS) {
      record.locked = true;
      return fail(res, 429, 'Too many wrong attempts. Request a new OTP');
    }
    return fail(res, 401, `Invalid OTP. Attempts left: ${OTP_MAX_ATTEMPTS - record.attempts}`);
  }

  // 4) Correct: the OTP can be used only once, then the user is logged in
  otpStore.delete(phone);
  req.session.user = { name: 'Phone User', identity: phone, method: 'OTP' };
  req.session.cookie.maxAge = null;
  res.json({ ok: true });
});

// ---------- Logout and session info ----------
app.post('/api/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('sid');
    res.json({ ok: true });
  });
});

app.get('/api/me', (req, res) => {
  if (!req.session.user) return fail(res, 401, 'Not logged in');
  res.json({ ok: true, ...req.session.user });
});

// ---------- TEST ONLY: fake SMS inbox and helpers ----------
// A real app would never have these. They only exist when TEST_MODE is on,
// and they need the secret key from the .env file.
function testOnly(req, res, next) {
  if (!TEST_MODE) return res.status(404).json({ ok: false, message: 'Not found' });
  if (req.get('x-test-api-key') !== TEST_API_KEY) return fail(res, 401, 'Invalid test API key');
  next();
}

// Read the SMS messages sent to a phone number
app.get('/api/test/sms-inbox', testOnly, (req, res) => {
  const phone = String(req.query.phone || '');
  res.json({ ok: true, phone, messages: smsInbox.get(phone) || [] });
});

// Make the current OTP of a phone number expired right now (no waiting needed)
app.post('/api/test/expire-otp', testOnly, (req, res) => {
  const record = otpStore.get(String(req.body.phone || ''));
  if (!record) return fail(res, 404, 'No OTP found for this phone');
  record.expiresAt = Date.now() - 1000;
  res.json({ ok: true });
});

// ---------- Not found ----------
app.use((req, res) => res.status(404).send('Page not found'));

app.listen(PORT, () => {
  console.log(`Sample app running at http://localhost:${PORT} (test mode: ${TEST_MODE})`);
});
