import type { Locator, Page } from '@playwright/test';

export class ForgotPasswordPage {
  readonly heading: Locator;
  readonly usernameInput: Locator;
  readonly resetButton: Locator;
  readonly cancelButton: Locator;
  readonly requiredError: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', {
      name: 'Reset Password',
      exact: true,
    });
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.resetButton = page.getByRole('button', {
      name: 'Reset Password',
      exact: true,
    });
    this.cancelButton = page.getByRole('button', {
      name: 'Cancel',
      exact: true,
    });
    this.requiredError = page.getByText('Required', { exact: true });
  }

  async openFromLogin(): Promise<void> {
    await this.page.getByText('Forgot your password?', { exact: true }).click();
  }
}
