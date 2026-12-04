// =====================================================================
// cucumber.js
// PURPOSE : The "control panel" for Cucumber (like playwright.config.ts
//           is for Playwright).
//
//   paths         -> where the .feature files (plain-English scenarios) are
//   requireModule -> "tsx" lets Cucumber run TypeScript files directly
//   require       -> the code Cucumber loads: support (world, hooks) + steps
//   format        -> how results are shown: terminal + HTML + JSON reports
// =====================================================================
module.exports = {
  default: {
    paths: ['bdd/features/**/*.feature'],
    requireModule: ['tsx/cjs'],
    require: ['bdd/support/**/*.ts', 'bdd/step-definitions/**/*.ts'],
    format: [
      'progress',
      'html:reports/cucumber/cucumber-report.html',
      'json:reports/cucumber/cucumber-report.json',
    ],
    publishQuiet: true,
  },
};
