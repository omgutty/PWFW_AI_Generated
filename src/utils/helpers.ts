import { expect } from '@playwright/test';

/**
 * Common assertion helpers
 */
export class AssertionHelper {
  /**
   * Assert equal
   */
  static assertEqual<T>(actual: T, expected: T, message: string = ''): void {
    expect(actual).toBe(expected);
  }

  /**
   * Assert contains
   */
  static assertContains(text: string, substring: string, message: string = ''): void {
    expect(text).toContain(substring);
  }

  /**
   * Assert matches regex
   */
  static assertMatches(text: string, pattern: RegExp, message: string = ''): void {
    expect(text).toMatch(pattern);
  }

  /**
   * Assert is null
   */
  static assertNull<T>(value: T | null, message: string = ''): void {
    expect(value).toBeNull();
  }

  /**
   * Assert is not null
   */
  static assertNotNull<T>(value: T | null, message: string = ''): void {
    expect(value).not.toBeNull();
  }

  /**
   * Assert is empty
   */
  static assertEmpty(value: any, message: string = ''): void {
    if (Array.isArray(value)) {
      expect(value).toHaveLength(0);
    } else if (typeof value === 'string') {
      expect(value).toBe('');
    } else if (typeof value === 'object') {
      expect(Object.keys(value)).toHaveLength(0);
    }
  }

  /**
   * Assert is not empty
   */
  static assertNotEmpty(value: any, message: string = ''): void {
    if (Array.isArray(value)) {
      expect(value.length).toBeGreaterThan(0);
    } else if (typeof value === 'string') {
      expect(value.length).toBeGreaterThan(0);
    } else if (typeof value === 'object') {
      expect(Object.keys(value).length).toBeGreaterThan(0);
    }
  }

  /**
   * Assert array contains
   */
  static assertArrayContains<T>(array: T[], item: T, message: string = ''): void {
    expect(array).toContain(item);
  }

  /**
   * Assert array length
   */
  static assertArrayLength<T>(array: T[], length: number, message: string = ''): void {
    expect(array).toHaveLength(length);
  }

  /**
   * Assert number greater than
   */
  static assertGreaterThan(value: number, min: number, message: string = ''): void {
    expect(value).toBeGreaterThan(min);
  }

  /**
   * Assert number less than
   */
  static assertLessThan(value: number, max: number, message: string = ''): void {
    expect(value).toBeLessThan(max);
  }

  /**
   * Assert between range
   */
  static assertBetween(value: number, min: number, max: number, message: string = ''): void {
    expect(value).toBeGreaterThanOrEqual(min);
    expect(value).toBeLessThanOrEqual(max);
  }
}

/**
 * Common string utilities
 */
export class StringHelper {
  /**
   * Trim whitespace
   */
  static trim(text: string): string {
    return text.trim();
  }

  /**
   * Convert to lowercase
   */
  static toLowerCase(text: string): string {
    return text.toLowerCase();
  }

  /**
   * Convert to uppercase
   */
  static toUpperCase(text: string): string {
    return text.toUpperCase();
  }

  /**
   * Capitalize first letter
   */
  static capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  /**
   * Replace text
   */
  static replace(text: string, search: string, replace: string): string {
    return text.replace(new RegExp(search, 'g'), replace);
  }

  /**
   * Split text
   */
  static split(text: string, separator: string): string[] {
    return text.split(separator);
  }

  /**
   * Remove special characters
   */
  static removeSpecialChars(text: string): string {
    return text.replace(/[^alphanumeric]/gi, '');
  }

  /**
   * Check if email is valid
   */
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Check if URL is valid
   */
  static isValidURL(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * Common wait utilities
 */
export class WaitHelper {
  /**
   * Wait for specific time
   */
  static async wait(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Wait with exponential backoff
   */
  static async waitWithBackoff(
    fn: () => Promise<boolean>,
    maxRetries: number = 5,
    initialDelay: number = 100
  ): Promise<boolean> {
    let delay = initialDelay;
    for (let i = 0; i < maxRetries; i++) {
      try {
        const result = await fn();
        if (result) return true;
      } catch {
        // Continue
      }
      await this.wait(delay);
      delay *= 2;
    }
    return false;
  }

  /**
   * Retry async function
   */
  static async retry<T>(
    fn: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> {
    let lastError: Error | undefined;
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error as Error;
        if (i < maxRetries - 1) {
          await this.wait(delay);
        }
      }
    }
    throw lastError || new Error('Max retries exceeded');
  }
}

/**
 * Common logging utilities
 */
export class Logger {
  /**
   * Log info message
   */
  static info(message: string, data?: any): void {
    console.log(`ℹ️  [INFO] ${message}`, data ? JSON.stringify(data, null, 2) : '');
  }

  /**
   * Log success message
   */
  static success(message: string, data?: any): void {
    console.log(`✅ [SUCCESS] ${message}`, data ? JSON.stringify(data, null, 2) : '');
  }

  /**
   * Log warning message
   */
  static warn(message: string, data?: any): void {
    console.warn(`⚠️  [WARN] ${message}`, data ? JSON.stringify(data, null, 2) : '');
  }

  /**
   * Log error message
   */
  static error(message: string, data?: any): void {
    console.error(`❌ [ERROR] ${message}`, data ? JSON.stringify(data, null, 2) : '');
  }

  /**
   * Log debug message
   */
  static debug(message: string, data?: any): void {
    if (process.env.DEBUG === 'true') {
      console.log(`🐛 [DEBUG] ${message}`, data ? JSON.stringify(data, null, 2) : '');
    }
  }
}

export default {
  AssertionHelper,
  StringHelper,
  WaitHelper,
  Logger,
};
