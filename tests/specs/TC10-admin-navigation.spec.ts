import { test, expect } from '../../fixtures/testFixtures';

test('[TC10] displays the primary Admin navigation sections', async ({
  authenticatedPage,
  navigation,
  adminPage,
}) => {
  await navigation.openAdmin();

  for (const section of [
    'User Management',
    'Job',
    'Organization',
    'Qualifications',
  ]) {
    await expect(adminPage.section(section)).toBeVisible();
  }
});
