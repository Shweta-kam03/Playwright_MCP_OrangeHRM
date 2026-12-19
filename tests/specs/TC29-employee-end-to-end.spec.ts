import { test, expect } from '../../fixtures/testFixtures';
import { createUniqueEmployee } from '../../test-data/employees';

test('[TC29] creates and verifies an employee and Buzz post, then logs out', async ({
  authenticatedPage,
  navigation,
  addEmployeePage,
  employeeListPage,
  buzzPage,
  dashboardPage,
  loginPage,
  page,
}) => {
  const employee = createUniqueEmployee();
  await navigation.openAddEmployee();
  await addEmployeePage.fillEmployee(
    employee.firstName,
    employee.middleName,
    employee.lastName,
  );
  const employeeId = await addEmployeePage.employeeId();
  await addEmployeePage.saveAndWaitForSuccess();

  await navigation.openEmployeeList();
  await employeeListPage.searchById(employeeId);
  await expect(employeeListPage.employeeRow(employeeId)).toContainText(
    employee.firstName,
  );
  await expect(employeeListPage.employeeRow(employeeId)).toContainText(
    employee.lastName,
  );

  const message = `Playwright E2E post ${Date.now()}`;
  await navigation.openBuzz();
  await buzzPage.createPost(message);
  await expect(buzzPage.post(message)).toBeVisible();

  await dashboardPage.logout();
  await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login/);
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
});
