import type { Locator, Page } from '@playwright/test';

export class AdminPage {
  readonly heading: Locator;
  readonly systemUsersHeading: Locator;
  readonly topbarMenu: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Admin', exact: true });
    this.systemUsersHeading = page.getByRole('heading', {
      name: 'System Users',
      exact: true,
    });
    this.topbarMenu = page.getByRole('navigation', { name: 'Topbar Menu' });
  }

  section(name: string): Locator {
    return this.topbarMenu.getByText(name, { exact: true });
  }
}
