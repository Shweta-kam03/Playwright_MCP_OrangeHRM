import type { Locator, Page } from '@playwright/test';

export class AddEmployeePage {
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly saveButton: Locator;
  readonly requiredErrors: Locator;
  readonly duplicateIdError: Locator;
  readonly successMessage: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.middleNameInput = page.getByPlaceholder('Middle Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.employeeIdInput = page
      .locator('.oxd-input-group')
      .filter({ hasText: 'Employee Id' })
      .getByRole('textbox');
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
    this.requiredErrors = page.getByText('Required', { exact: true });
    this.duplicateIdError = page.getByText(/already exists/i);
    this.successMessage = page.getByText('Successfully Saved', { exact: true });
  }

  async fillEmployee(
    firstName: string,
    middleName: string,
    lastName: string,
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.middleNameInput.fill(middleName);
    await this.lastNameInput.fill(lastName);
  }

  async setEmployeeId(employeeId: string): Promise<void> {
    await this.employeeIdInput.fill(employeeId);
  }

  async employeeId(): Promise<string> {
    return this.employeeIdInput.inputValue();
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }

  async saveAndWaitForSuccess(): Promise<void> {
    await this.save();
    await this.successMessage.waitFor({ state: 'visible' });
  }
}
