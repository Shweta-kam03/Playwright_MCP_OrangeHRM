import { test, expect } from '../../fixtures/testFixtures';

test('[TC09] opens the Admin module for the Admin user', async ({
  authenticatedPage,
  navigation,
  adminPage,
  page,
}) => {
  await navigation.openAdmin();

  await expect(page).toHaveURL(/\/web\/index\.php\/admin\/viewSystemUsers/);
  await expect(adminPage.heading).toBeVisible();
  await expect(adminPage.systemUsersHeading).toBeVisible();
});
