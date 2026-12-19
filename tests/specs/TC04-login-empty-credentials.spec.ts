import { test, expect } from '../../fixtures/testFixtures';

test('[TC04] requires both login credentials', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.loginButton.click();

  await expect(loginPage.requiredErrors).toHaveCount(2);
  
});
