// Builds docs/TEST_CASES.md from the REAL results of the last test run.
//   1) npx playwright test            (writes reports/results.json)
//   2) npm run cases                  (writes docs/TEST_CASES.md)
// "Actual result" and "Status" come from the run. Nothing is typed by hand.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const resultsFile = path.join(root, 'reports', 'results.json');
if (!fs.existsSync(resultsFile)) {
  console.error('reports/results.json not found. Run "npx playwright test" first.');
  process.exit(1);
}
const results = JSON.parse(fs.readFileSync(resultsFile, 'utf-8'));
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'docs', 'test-case-catalog.json'), 'utf-8'));
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, 'data', file), 'utf-8'));
const loginData = read('test-data/login-data.json');
const otpData = read('test-data/otp-data.json');
const users = read('users/users.json');

// Rows that come from the data files become test cases too.
const L = 'The login page (/login) is open.';
const O = 'The OTP login page (/otp-login) is open.';
const O2 = 'OTP page is open and an OTP was requested for a new random phone number.';
for (const r of loginData.invalidLogins) {
  catalog.push({ id: r.id, scenario: `Login with ${r.name}`, preconditions: L,
    steps: [`Enter username "${r.username}" and password "${r.password}"`, 'Click Log in'],
    expected: `Error "${r.expectedMessage}"; user stays on /login` });
}
for (const r of loginData.usernameBoundaries) {
  catalog.push({ id: r.id, scenario: `Boundary: ${r.name}`, preconditions: L,
    steps: [`Enter a username of ${r.length} characters and the valid password`, 'Click Log in'],
    expected: `Error "${r.expectedMessage}"; user stays on /login` });
}
for (const r of otpData.invalidPhones) {
  catalog.push({ id: r.id, scenario: `Send OTP with ${r.name}`, preconditions: O,
    steps: [`Enter phone "${r.phone}"`, 'Click Send OTP'],
    expected: `Error "${r.expectedMessage}"; OTP step stays hidden` });
}
for (const r of otpData.invalidOtps) {
  catalog.push({ id: r.id, scenario: `Verify with ${r.name}`, preconditions: O2,
    steps: [`Enter OTP "${r.otp}"`, 'Click Verify OTP'],
    expected: `Error "${r.expectedMessage}"; user stays on OTP page` });
}

// Collect the result of every test, per browser, from the JSON report.
const byId = {}; // id -> { chromium: {status, error}, ... }
function walk(suite) {
  for (const spec of suite.specs || []) {
    const id = (spec.title.match(/^(TC_[A-Z]+_\d+)/) || [])[1];
    if (!id) continue;
    for (const t of spec.tests) {
      const last = t.results[t.results.length - 1] || {};
      const message = last.error && last.error.message ? last.error.message.replace(/\u001b\[[0-9;]*m/g, '').split('\n')[0] : '';
      (byId[id] = byId[id] || {})[t.projectName] = { status: t.status, message };
    }
  }
  (suite.suites || []).forEach(walk);
}
results.suites.forEach(walk);

const browsers = ['chromium', 'firefox', 'webkit'];
const cell = (r) => (!r ? 'Not run' : r.status === 'expected' ? 'Pass' : r.status === 'skipped' ? 'Skipped' : 'FAIL');
const actual = (r) => (!r ? '-' : r.status === 'expected' ? 'As expected' : `Failed: ${r.message}`);
const esc = (text) => String(text).replace(/\|/g, '\\|').replace(/\n/g, ' ');

catalog.sort((a, b) => a.id.localeCompare(b.id));
const run = browsers.filter((b) => catalog.some((c) => byId[c.id] && byId[c.id][b]));
const lines = [];
lines.push('# Test cases and execution results', '');
lines.push(`Generated from the last run (${results.stats.startTime}). Browsers in this run: ${run.join(', ') || 'none'}.`);
lines.push('Browsers that were not in the run show "Not run". They are never reported as passed.', '');
lines.push('| ID | Scenario | Preconditions | Steps | Expected result | Actual result | ' + browsers.join(' | ') + ' |');
lines.push('|---|---|---|---|---|---|' + browsers.map(() => '---').join('|') + '|');
let total = 0, pass = 0, fail = 0;
for (const c of catalog) {
  const r = byId[c.id] || {};
  const first = r[run[0]];
  const allActual = run.every((b) => (r[b] || {}).status === 'expected') ? 'As expected' :
    run.map((b) => `${b}: ${actual(r[b])}`).join('; ');
  lines.push(`| ${c.id} | ${esc(c.scenario)} | ${esc(c.preconditions)} | ${esc(c.steps.map((s, i) => `${i + 1}. ${s}`).join(' '))} | ${esc(c.expected)} | ${esc(first ? allActual : '-')} | ${browsers.map((b) => cell(r[b])).join(' | ')} |`);
  for (const b of run) { total++; (r[b] || {}).status === 'expected' ? pass++ : fail++; }
}
lines.push('', `Summary: ${pass} passed, ${fail} failed or missing, out of ${total} executions (${catalog.length} test cases x ${run.length} browser(s)).`);
const missing = Object.keys(byId).filter((id) => !catalog.find((c) => c.id === id));
if (missing.length) lines.push('', `Warning: executed but not in the catalog: ${missing.join(', ')}`);
fs.writeFileSync(path.join(root, 'docs', 'TEST_CASES.md'), lines.join('\n') + '\n');
console.log(`docs/TEST_CASES.md written: ${pass} passed, ${fail} failed/missing (${run.join(', ')})`);
