import { test, expect } from '../../fixtures/testFixtures';

test('[TC16] validates required employee name fields', async ({
  authenticatedPage,
  navigation,
  addEmployeePage,
}) => {
  await navigation.openAddEmployee();
  await addEmployeePage.save();

  await expect(addEmployeePage.requiredErrors).toHaveCount(2);
});
