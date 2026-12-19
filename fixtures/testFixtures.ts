import { expect, test as base, type Page } from '@playwright/test';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { AdminPage } from '../pages/AdminPage';
import { AppNavigation } from '../pages/AppNavigation';
import { BuzzPage } from '../pages/BuzzPage';
import { DashboardPage } from '../pages/DashboardPage';
import { DirectoryPage } from '../pages/DirectoryPage';
import { EmployeeListPage } from '../pages/EmployeeListPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { LoginPage } from '../pages/LoginPage';
import { adminUser } from '../test-data/users';

type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  navigation: AppNavigation;
  adminPage: AdminPage;
  employeeListPage: EmployeeListPage;
  addEmployeePage: AddEmployeePage;
  buzzPage: BuzzPage;
  directoryPage: DirectoryPage;
  forgotPasswordPage: ForgotPasswordPage;
  authenticatedPage: Page;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  navigation: async ({ page }, use) => {
    await use(new AppNavigation(page));
  },
  adminPage: async ({ page }, use) => {
    await use(new AdminPage(page));
  },
  employeeListPage: async ({ page }, use) => {
    await use(new EmployeeListPage(page));
  },
  addEmployeePage: async ({ page }, use) => {
    await use(new AddEmployeePage(page));
  },
  buzzPage: async ({ page }, use) => {
    await use(new BuzzPage(page));
  },
  directoryPage: async ({ page }, use) => {
    await use(new DirectoryPage(page));
  },
  forgotPasswordPage: async ({ page }, use) => {
    await use(new ForgotPasswordPage(page));
  },
  authenticatedPage: async ({ page, loginPage }, use) => {
    await loginPage.open();
    await loginPage.login(adminUser.username, adminUser.password);
    await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index/);
    await use(page);
  },
});

export { expect };
