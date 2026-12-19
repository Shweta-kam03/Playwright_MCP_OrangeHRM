import { test, expect } from '../../fixtures/testFixtures';

test('[TC12] searches for an employee by Employee ID', async ({
  authenticatedPage,
  navigation,
  employeeListPage,
}) => {
  await navigation.openEmployeeList();
  const employeeName = await employeeListPage.searchByName('Chris');
  const employeeId = await employeeListPage.employeeIdFor(employeeName);
  await employeeListPage.resetSearch();
  await employeeListPage.searchById(employeeId);

  const result = employeeListPage.employeeRow(employeeName);
  await expect(result).toBeVisible();
  await expect(result).toContainText(employeeId);
});
