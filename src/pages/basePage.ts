import { Page, Locator, expect } from '@playwright/test';

/**
 * Base Page class that all page objects inherit from
 * Provides common functionality like navigation, waiting, and screenshots
 */
export abstract class BasePage {
  readonly page: Page;
  readonly baseURL: string;

  constructor(page: Page) {
    this.page = page;
    this.baseURL = process.env.UI_BASE_URL || 'http://localhost:3000';
  }

  /**
   * Navigate to a specific path
   */
  async navigate(path: string): Promise<void> {
    await this.page.goto(path);
    await this.waitForPageLoad();
  }

  /**
   * Navigate to absolute URL
   */
  async navigateToURL(url: string): Promise<void> {
    await this.page.goto(url);
    await this.waitForPageLoad();
  }

  /**
   * Wait for page to fully load
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Get page URL
   */
  getURL(): string {
    return this.page.url();
  }

  /**
   * Wait for a locator to be visible
   */
  async waitForElement(locator: Locator, timeout: number = 5000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Click an element with optional waiting
   */
  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  /**
   * Fill text input
   */
  async fillText(locator: Locator, text: string): Promise<void> {
    await locator.fill(text);
  }

  /**
   * Type text character by character
   */
  async typeText(locator: Locator, text: string): Promise<void> {
    await locator.type(text);
  }

  /**
   * Get text from element
   */
  async getText(locator: Locator): Promise<string> {
    return locator.textContent() || '';
  }

  /**
   * Get input value
   */
  async getInputValue(locator: Locator): Promise<string> {
    return locator.inputValue();
  }

  /**
   * Check a checkbox
   */
  async check(locator: Locator): Promise<void> {
    await locator.check();
  }

  /**
   * Uncheck a checkbox
   */
  async uncheck(locator: Locator): Promise<void> {
    await locator.uncheck();
  }

  /**
   * Select dropdown option by text
   */
  async selectByText(locator: Locator, text: string): Promise<void> {
    await locator.selectOption(text);
  }

  /**
   * Select dropdown option by value
   */
  async selectByValue(locator: Locator, value: string): Promise<void> {
    await locator.selectOption({ value });
  }

  /**
   * Press key
   */
  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  /**
   * Hover over element
   */
  async hover(locator: Locator): Promise<void> {
    await locator.hover();
  }

  /**
   * Scroll element into view
   */
  async scrollIntoView(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name: string): Promise<Buffer> {
    return this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }

  /**
   * Get element count
   */
  async getElementCount(locator: Locator): Promise<number> {
    return locator.count();
  }

  /**
   * Verify element is visible
   */
  async assertElementVisible(locator: Locator, message: string = ''): Promise<void> {
    await expect(locator).toBeVisible();
  }

  /**
   * Verify element is hidden
   */
  async assertElementHidden(locator: Locator, message: string = ''): Promise<void> {
    await expect(locator).toBeHidden();
  }

  /**
   * Verify element has text
   */
  async assertElementText(locator: Locator, text: string): Promise<void> {
    await expect(locator).toContainText(text);
  }

  /**
   * Verify page URL contains
   */
  async assertURLContains(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(path));
  }

  /**
   * Wait for and handle dialog
   */
  async handleDialog(accept: boolean = true): Promise<void> {
    this.page.once('dialog', async (dialog) => {
      if (accept) {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
  }

  /**
   * Reload page
   */
  async reloadPage(): Promise<void> {
    await this.page.reload();
  }

  /**
   * Go back in browser history
   */
  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  /**
   * Go forward in browser history
   */
  async goForward(): Promise<void> {
    await this.page.goForward();
  }

  /**
   * Wait for URL to change
   */
  async waitForURLChange(timeout: number = 5000): Promise<void> {
    const currentURL = this.page.url();
    await this.page.waitForFunction(() => this.page.url() !== currentURL, { timeout });
  }

  /**
   * Execute JavaScript
   */
  async executeScript(script: string, args?: any[]): Promise<any> {
    return this.page.evaluate((script, args) => {
      return eval(`(${script})`)(args);
    }, [script, args]);
  }

  /**
   * Wait for specific time (use sparingly)
   */
  async wait(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }
}

export default BasePage;
