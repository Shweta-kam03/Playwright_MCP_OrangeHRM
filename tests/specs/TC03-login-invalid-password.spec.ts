import { test, expect } from '../../fixtures/testFixtures';
import { adminUser } from '../../test-data/users';

test('[TC03] rejects an invalid password', async ({ loginPage, page }) => {
  await loginPage.open();
  await loginPage.login(adminUser.username, 'invalidPassword123');

  await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login/);
  await expect(loginPage.authenticationError).toContainText(
    'Invalid credentials',
  );
    await page.waitForTimeout(5000);

});
