import { test, expect } from '../../fixtures/testFixtures';

test('[TC28] requires a username to submit a password reset request', async ({
  loginPage,
  forgotPasswordPage,
}) => {
  await loginPage.open();
  await forgotPasswordPage.openFromLogin();
  await forgotPasswordPage.resetButton.click();

  await expect(forgotPasswordPage.requiredError).toBeVisible();
});
