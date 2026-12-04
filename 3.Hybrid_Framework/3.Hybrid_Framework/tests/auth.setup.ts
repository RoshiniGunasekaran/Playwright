import { test as setup } from '../fixtures/test-fixtures';
import { readJson } from '../utils/dataReader';
import { LoginData } from '../utils/types';
import { authFile } from '../config/environment';

const loginData = readJson<LoginData>('login-data.json');

// This "test" is not a real test. It runs ONE time before all the other tests.
// It logs in and saves the session in a file. Then every test starts already logged in.
setup('login one time and save the session', async ({ openedLoginPage, inventoryPage, page }) => {
    await openedLoginPage.login(loginData.validUser.username, loginData.validUser.password);
    await inventoryPage.verifyInventoryPageLoaded();

    // Save cookies to playwright/.auth/user.json
    await page.context().storageState({ path: authFile });
});
