import { Page, Locator, expect } from '@playwright/test';
import BasePage from './basePage';

/**
 * Login Page Object Model
 * Encapsulates all login-related selectors and actions
 */
export class LoginPage extends BasePage {
  // Selectors
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly forgotPasswordLink: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    super(page);
    // Initialize selectors using Playwright's accessible locators
    this.usernameInput = page.getByRole('textbox', { name: /username|email/i });
    this.passwordInput = page.getByRole('textbox', { name: /password/i });
    this.loginButton = page.getByRole('button', { name: /login|sign in/i });
    this.errorMessage = page.getByRole('alert');
    this.forgotPasswordLink = page.getByRole('link', { name: /forgot|password/i });
    this.rememberMeCheckbox = page.getByLabel(/remember me|keep me logged/i);
    this.pageTitle = page.getByRole('heading', { name: /login|sign in/i });
  }

  /**
   * Navigate to login page
   */
  async goto(): Promise<void> {
    await this.navigate('/login');
    await this.waitForElement(this.pageTitle);
  }

  /**
   * Perform login with credentials
   */
  async login(username: string, password: string): Promise<void> {
    await this.fillText(this.usernameInput, username);
    await this.fillText(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  /**
   * Perform login with remember me option
   */
  async loginWithRememberMe(username: string, password: string): Promise<void> {
    await this.fillText(this.usernameInput, username);
    await this.fillText(this.passwordInput, password);
    await this.check(this.rememberMeCheckbox);
    await this.click(this.loginButton);
  }

  /**
   * Verify error message is displayed
   */
  async expectErrorMessage(expectedText: string): Promise<void> {
    await this.assertElementVisible(this.errorMessage);
    await this.assertElementText(this.errorMessage, expectedText);
  }

  /**
   * Verify username field is empty
   */
  async assertUsernameFieldEmpty(): Promise<void> {
    const value = await this.getInputValue(this.usernameInput);
    expect(value).toBe('');
  }

  /**
   * Verify password field is empty
   */
  async assertPasswordFieldEmpty(): Promise<void> {
    const value = await this.getInputValue(this.passwordInput);
    expect(value).toBe('');
  }

  /**
   * Verify login button is enabled
   */
  async assertLoginButtonEnabled(): Promise<void> {
    await expect(this.loginButton).toBeEnabled();
  }

  /**
   * Verify login button is disabled
   */
  async assertLoginButtonDisabled(): Promise<void> {
    await expect(this.loginButton).toBeDisabled();
  }

  /**
   * Verify forgot password link is visible
   */
  async assertForgotPasswordLinkVisible(): Promise<void> {
    await this.assertElementVisible(this.forgotPasswordLink);
  }

  /**
   * Click forgot password link
   */
  async clickForgotPasswordLink(): Promise<void> {
    await this.click(this.forgotPasswordLink);
    await this.waitForPageLoad();
  }

  /**
   * Verify remember me checkbox is visible
   */
  async assertRememberMeCheckboxVisible(): Promise<void> {
    await this.assertElementVisible(this.rememberMeCheckbox);
  }
}

export default LoginPage;
