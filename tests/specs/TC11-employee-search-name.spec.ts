import { test, expect } from '../../fixtures/testFixtures';

test('[TC11] searches for an employee by name', async ({
  authenticatedPage,
  navigation,
  employeeListPage,
}) => {
  await navigation.openEmployeeList();
  const employeeName = await employeeListPage.searchByName('Chris');

  await expect(employeeListPage.employeeRow(employeeName)).toBeVisible();
});
