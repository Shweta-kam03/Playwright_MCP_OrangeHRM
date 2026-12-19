import { test, expect } from '../../fixtures/testFixtures';

test('[TC27] opens the password reset page with its controls', async ({
  loginPage,
  forgotPasswordPage,
  page,
}) => {
  await loginPage.open();
  await forgotPasswordPage.openFromLogin();

  await expect(page).toHaveURL(
    /\/web\/index\.php\/auth\/requestPasswordResetCode/,
  );
  await expect(forgotPasswordPage.heading).toBeVisible();
  await expect(forgotPasswordPage.usernameInput).toBeVisible();
  await expect(forgotPasswordPage.resetButton).toBeVisible();
  await expect(forgotPasswordPage.cancelButton).toBeVisible();
});
