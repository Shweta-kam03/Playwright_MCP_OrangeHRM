import { test, expect } from '../../fixtures/testFixtures';
import { createUniqueEmployee } from '../../test-data/employees';

test('[TC15] creates a new employee', async ({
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
  await addEmployeePage.saveAndWaitForSuccess();

  await expect(addEmployeePage.successMessage).toBeVisible();
  await expect(page.getByPlaceholder('First Name')).toHaveValue(
    employee.firstName,
  );
  await expect(page.getByPlaceholder('Last Name')).toHaveValue(
    employee.lastName,
  );
});
