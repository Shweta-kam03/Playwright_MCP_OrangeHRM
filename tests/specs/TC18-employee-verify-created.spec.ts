import { test, expect } from '../../fixtures/testFixtures';
import { createUniqueEmployee } from '../../test-data/employees';

test('[TC18] finds a newly created employee in Employee List', async ({
  authenticatedPage,
  navigation,
  addEmployeePage,
  employeeListPage,
}) => {
  const employee = createUniqueEmployee();
  await navigation.openAddEmployee();
  await addEmployeePage.fillEmployee(
    employee.firstName,
    employee.middleName,
    employee.lastName,
  );
  await addEmployeePage.saveAndWaitForSuccess();

  await navigation.openEmployeeList();
  await employeeListPage.searchByName(employee.firstName);
  const row = employeeListPage.employeeRow(employee.firstName);
  await expect(row).toContainText(employee.firstName);
  await expect(row).toContainText(employee.lastName);
});
