import { test, expect } from '../../fixtures/testFixtures';
import { adminUser } from '../../test-data/users';

test('[TC06] requires a username when only the password is entered', async ({
  loginPage,
}) => {
  await loginPage.open();
  await loginPage.passwordInput.fill(adminUser.password);
  await loginPage.loginButton.click();

  await expect(loginPage.requiredErrors).toHaveCount(1);
  await expect(loginPage.usernameInput).toBeEmpty();
});
