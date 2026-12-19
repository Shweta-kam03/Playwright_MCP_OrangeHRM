import type { Locator, Page } from '@playwright/test';

export class DashboardPage {
  readonly heading: Locator;
  readonly sideNavigation: Locator;
  readonly timeAtWorkWidget: Locator;
  readonly quickLaunchWidget: Locator;
  readonly profileMenuTrigger: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', {
      name: 'Dashboard',
      exact: true,
    });
    this.sideNavigation = page.getByRole('navigation', {
      name: 'Sidepanel',
    });
    this.timeAtWorkWidget = page.getByText('Time at Work', { exact: true });
    this.quickLaunchWidget = page.getByText('Quick Launch', { exact: true });
    this.profileMenuTrigger = page
      .getByRole('banner')
      .getByRole('img', { name: 'profile picture' })
      .locator('..');
  }

  async openProfileMenu(): Promise<void> {
    await this.profileMenuTrigger.click();
  }

  async logout(): Promise<void> {
    await this.openProfileMenu();
    await this.page.getByRole('menuitem', { name: 'Logout' }).click();
  }
}
