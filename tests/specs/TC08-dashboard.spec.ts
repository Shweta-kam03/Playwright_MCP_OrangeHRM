import { test, expect } from '../../fixtures/testFixtures';

test('[TC08] displays the dashboard heading, navigation, profile, and widgets', async ({
  authenticatedPage,
  dashboardPage,
  navigation,
}) => {
  await expect(dashboardPage.heading).toBeVisible();
  await expect(navigation.sidePanel).toBeVisible();
  await expect(dashboardPage.profileMenuTrigger).toBeVisible();
  await expect(dashboardPage.timeAtWorkWidget).toBeVisible();
  await expect(dashboardPage.quickLaunchWidget).toBeVisible();
});
