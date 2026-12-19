import { test, expect } from '../../fixtures/testFixtures';

test('[TC25] displays employee details in the Directory', async ({
  authenticatedPage,
  navigation,
  directoryPage,
}) => {
  await navigation.openDirectory();
  await expect(directoryPage.heading).toBeVisible();

  const employeeName = await directoryPage.searchByName('Chris');

  await expect(directoryPage.employeeCard(employeeName)).toBeVisible();
  await expect(directoryPage.employeeCard('Software Engineer')).toBeVisible();
});
