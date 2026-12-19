import { test, expect } from '../../fixtures/testFixtures';
import { adminUser } from '../../test-data/users';

test('[TC05] requires a password when only the username is entered', async ({
  loginPage,
}) => {
  await loginPage.open();
  await loginPage.usernameInput.fill(adminUser.username);
  await loginPage.loginButton.click();

  await expect(loginPage.requiredErrors).toHaveCount(1);
  await expect(loginPage.passwordInput).toBeEmpty();
});
