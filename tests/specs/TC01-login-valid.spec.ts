import { test, expect } from '../../fixtures/testFixtures';
import { adminUser } from '../../test-data/users';

test('[TC01] logs in with valid credentials', async ({
  loginPage,
  dashboardPage,
  page,
}) => {
  await loginPage.open();
  await loginPage.login(adminUser.username, adminUser.password);

  await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);
  await expect(dashboardPage.heading).toBeVisible();
  await expect(dashboardPage.sideNavigation).toBeVisible();
  await page.waitForTimeout(5000);
});
