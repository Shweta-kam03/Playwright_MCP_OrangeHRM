import type { Locator, Page } from '@playwright/test';

export class DirectoryPage {
  readonly heading: Locator;
  readonly employeeNameInput: Locator;
  readonly searchButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page
      .getByRole('banner')
      .getByRole('heading', { name: 'Directory', exact: true });
    this.employeeNameInput = page.getByPlaceholder('Type for hints...');
    this.searchButton = page.getByRole('button', {
      name: 'Search',
      exact: true,
    });
  }

  async searchByName(nameQuery: string): Promise<string> {
    await this.employeeNameInput.fill(nameQuery);
    const suggestion = this.page
      .getByRole('option')
      .filter({ hasText: nameQuery })
      .first();
    await suggestion.waitFor({ state: 'visible' });
    const selectedName = (await suggestion.innerText())
      .replace(/\s+/g, ' ')
      .trim();
    await suggestion.click();
    await this.searchButton.click();
    return selectedName;
  }

  employeeCard(name: string): Locator {
    return this.page.getByText(name, { exact: true });
  }
}
