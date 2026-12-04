// =====================================================================
// scripts/run-all.js
// PURPOSE : The COMPLETE RUN - runs the Playwright tests AND the Cucumber
//           scenarios one after the other, then prints one summary.
//
// WHY A SCRIPT? "a && b" stops if "a" fails, and "a ; b" does not work on
// Windows. This small script runs both on any computer and always runs
// the second one, so you see every result.
//
// USAGE:
//   npm run test:full                    (Playwright: 3 browsers, Cucumber: chromium)
//   npm run test:full -- chromium        (both suites on one browser only - faster)
// =====================================================================
const { spawnSync } = require('child_process');

// Optional first argument: chromium | firefox | webkit
const browser = process.argv[2];

function run(title, command) {
  console.log(`\n==================== ${title} ====================`);
  console.log(`> ${command}\n`);
  const result = spawnSync(command, { stdio: 'inherit', shell: true });
  return result.status === 0;
}

const playwrightCommand = browser ? `npx playwright test --project=${browser}` : 'npx playwright test';
const cucumberEnv = browser ? { ...process.env, BROWSER: browser } : process.env;

const playwrightPassed = run('1/2  PLAYWRIGHT TESTS', playwrightCommand);

console.log('\n==================== 2/2  CUCUMBER SCENARIOS ====================');
console.log('> npx cucumber-js\n');
const cucumberPassed = spawnSync('npx cucumber-js', { stdio: 'inherit', shell: true, env: cucumberEnv }).status === 0;

console.log('\n==================== COMPLETE RUN SUMMARY ====================');
console.log(`Playwright : ${playwrightPassed ? 'PASSED' : 'FAILED'}   (report: npm run report)`);
console.log(`Cucumber   : ${cucumberPassed ? 'PASSED' : 'FAILED'}   (report: reports/cucumber/cucumber-report.html)`);

// Exit code 1 if anything failed, so CI marks the build red.
process.exit(playwrightPassed && cucumberPassed ? 0 : 1);
