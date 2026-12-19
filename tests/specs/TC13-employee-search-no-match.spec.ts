import { test, expect } from '../../fixtures/testFixtures';

test('[TC13] shows no data rows for an unknown employee ID', async ({
  authenticatedPage,
  navigation,
  employeeListPage,
}) => {
  await navigation.openEmployeeList();
  await employeeListPage.searchById(`missing-${Date.now()}`);

  await expect(employeeListPage.table.getByRole('row')).toHaveCount(1);
});
