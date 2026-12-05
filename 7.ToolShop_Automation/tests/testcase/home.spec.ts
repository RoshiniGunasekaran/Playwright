import { test, expect } from '@base/customfixture';

test.describe('Home page', () => {
  test('CAT-001 Verify home page loading', async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.expectProductGridVisible();
  });

  test('CAT-002 Verify application navigation', async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.expectNavigationLinks();
  });

  test('CAT-003 Verify product display', async ({ OpenApp }) => {
    const home = OpenApp.homePage();
        await home.openHome();
        await home.expectProductGridVisible();
        await home.expectProductCountAbove(0);
  });
});
