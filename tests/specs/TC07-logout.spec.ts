import { test, expect } from '../../fixtures/testFixtures';

test('[TC07] logs out and returns to the login page', async ({
  authenticatedPage,
  dashboardPage,
  loginPage,
  page,
}) => {
  await dashboardPage.logout();

  await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login/);
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
});
