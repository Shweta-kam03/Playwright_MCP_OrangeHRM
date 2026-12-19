import { test, expect } from '../../fixtures/testFixtures';
import { createUniqueEmployee } from '../../test-data/employees';

test('[TC17] rejects an employee record with an existing Employee ID', async ({
  authenticatedPage,
  navigation,
  addEmployeePage,
  page,
}) => {
  const employee = createUniqueEmployee();
  await navigation.openAddEmployee();
  await addEmployeePage.fillEmployee(
    employee.firstName,
    employee.middleName,
    employee.lastName,
  );
  await addEmployeePage.setEmployeeId('0550');
  await addEmployeePage.save();

  await expect(addEmployeePage.duplicateIdError).toBeVisible();
  await expect(page).toHaveURL(/\/web\/index\.php\/pim\/addEmployee/);
});
