import type { Locator, Page } from '@playwright/test';

export class EmployeeListPage {
  readonly employeeNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly addEmployeeLink: Locator;
  readonly table: Locator;

  constructor(private readonly page: Page) {
    this.employeeNameInput = page
      .locator('.oxd-input-group')
      .filter({ hasText: 'Employee Name' })
      .getByPlaceholder('Type for hints...');
    this.employeeIdInput = page
      .locator('.oxd-input-group')
      .filter({ hasText: 'Employee Id' })
      .getByRole('textbox');
    this.searchButton = page.getByRole('button', {
      name: 'Search',
      exact: true,
    });
    this.resetButton = page.getByRole('button', {
      name: 'Reset',
      exact: true,
    });
    this.addEmployeeLink = page
      .getByRole('navigation', { name: 'Topbar Menu' })
      .getByRole('link', { name: 'Add Employee', exact: true });
    this.table = page.getByRole('table');
  }

  async searchByName(nameQuery: string): Promise<string> {
    await this.employeeNameInput.fill(nameQuery);
    const firstSuggestion = this.page
      .getByRole('option')
      .filter({ hasText: nameQuery })
      .first();
    await firstSuggestion.waitFor({ state: 'visible' });
    const selectedName = (await firstSuggestion.innerText())
      .replace(/\s+/g, ' ')
      .trim();
    await firstSuggestion.click();
    await this.searchButton.click();
    return selectedName;
  }

  async searchById(employeeId: string): Promise<void> {
    await this.employeeIdInput.fill(employeeId);
    await this.searchButton.click();
  }

  async resetSearch(): Promise<void> {
    await this.resetButton.click();
  }

  async openAddEmployee(): Promise<void> {
    await this.addEmployeeLink.click();
  }

  employeeRow(value: string): Locator {
    return this.table.getByRole('row').filter({ hasText: value });
  }

  async employeeIdFor(name: string): Promise<string> {
    return this.employeeRow(name).getByRole('cell').nth(1).innerText();
  }
}
