import { test as base, Page } from '@playwright/test';
import APIClient from '@api/apiClient';
import LoginPage from '@pages/loginPage';
import BasePage from '@pages/basePage';
import { TEST_DATA } from '@utils/testDataGenerator';

/**
 * Custom fixtures for reusable test setup
 */

type TestFixtures = {
  apiClient: APIClient;
  loginPage: LoginPage;
  authenticatedPage: Page;
};

export const test = base.extend<TestFixtures>({
  /**
   * Fixture: API Client initialized with base URL
   */
  apiClient: async ({}, use) => {
    const apiClient = new APIClient();
    await use(apiClient);
    // Cleanup if needed
  },

  /**
   * Fixture: Login Page object
   */
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  /**
   * Fixture: Authenticated page (user already logged in)
   * This performs login setup automatically
   */
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    // Using test credentials from environment or test data
    await loginPage.login(
      TEST_DATA.validCredentials.username,
      TEST_DATA.validCredentials.password
    );
    // Wait for redirect or confirmation of login
    await page.waitForLoadState('networkidle');
    await use(page);
  },
});

export { expect } from '@playwright/test';
