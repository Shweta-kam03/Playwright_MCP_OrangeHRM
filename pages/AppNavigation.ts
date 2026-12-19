import type { Locator, Page } from '@playwright/test';

export class AppNavigation {
  readonly sidePanel: Locator;
  readonly topbarMenu: Locator;

  constructor(private readonly page: Page) {
    this.sidePanel = page.getByRole('navigation', { name: 'Sidepanel' });
    this.topbarMenu = page.getByRole('navigation', { name: 'Topbar Menu' });
  }

  async openAdmin(): Promise<void> {
    await this.sidePanel.getByRole('link', { name: 'Admin', exact: true }).click();
  }

  async openPim(): Promise<void> {
    await this.sidePanel.getByRole('link', { name: 'PIM', exact: true }).click();
  }

  async openDirectory(): Promise<void> {
    await this.sidePanel
      .getByRole('link', { name: 'Directory', exact: true })
      .click();
  }

  async openBuzz(): Promise<void> {
    await this.sidePanel.getByRole('link', { name: 'Buzz', exact: true }).click();
  }

  async openEmployeeList(): Promise<void> {
    await this.openPim();
    await this.topbarMenu
      .getByRole('link', { name: 'Employee List', exact: true })
      .click();
    await this.page
      .getByRole('heading', { name: 'Employee Information', exact: true })
      .waitFor({ state: 'visible' });
  }

  async openAddEmployee(): Promise<void> {
    await this.openPim();
    await this.topbarMenu
      .getByRole('link', { name: 'Add Employee', exact: true })
      .click();
  }
}
