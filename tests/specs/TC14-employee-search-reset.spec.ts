import { test, expect } from '../../fixtures/testFixtures';

test('[TC14] clears employee search criteria and restores the list', async ({
  authenticatedPage,
  navigation,
  employeeListPage,
}) => {
  await navigation.openEmployeeList();
  const rows = employeeListPage.table.getByRole('row');
  await expect(rows.nth(1)).toBeVisible();
  const initialRowCount = await rows.count();

  const employeeName = await employeeListPage.searchByName('Chris');
  const employeeId = await employeeListPage.employeeIdFor(employeeName);

  await employeeListPage.resetSearch();
  await employeeListPage.searchById(employeeId);
  await expect(employeeListPage.employeeRow(employeeId)).toBeVisible();

  await employeeListPage.resetSearch();

  await expect(employeeListPage.employeeNameInput).toHaveValue('');
  await expect(employeeListPage.employeeIdInput).toHaveValue('');
  await expect(rows).toHaveCount(initialRowCount);
});
