import { test, expect } from '../../fixtures/testFixtures';

test('[TC26] shows the available profile menu options, including Logout', async ({
  authenticatedPage,
  dashboardPage,
  page,
}) => {
  await dashboardPage.openProfileMenu();

  const profileMenu = page.getByRole('menu');
  await expect(profileMenu.getByRole('menuitem', { name: 'About' })).toBeVisible();
  await expect(
    profileMenu.getByRole('menuitem', { name: 'Support' }),
  ).toBeVisible();
  await expect(
    profileMenu.getByRole('menuitem', { name: 'Change Password' }),
  ).toBeVisible();
  await expect(
    profileMenu.getByRole('menuitem', { name: 'Logout' }),
  ).toBeVisible();
});
