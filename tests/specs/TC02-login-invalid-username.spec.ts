import { test, expect } from '../../fixtures/testFixtures';
import { adminUser } from '../../test-data/users';

test('[TC02] rejects an invalid username', async ({ loginPage, page }) => {
  await loginPage.open();
  await loginPage.login('InvalidUser', adminUser.password);

  await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login/);
  await expect(loginPage.authenticationError).toContainText(
    'Invalid credentials',
  );
    await page.waitForTimeout(5000);

});
