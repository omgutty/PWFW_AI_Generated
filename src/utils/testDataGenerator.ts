/**
 * Test Data Utilities
 * Provides test data generators and common test datasets
 */

export class TestDataGenerator {
  /**
   * Generate random email
   */
  static generateRandomEmail(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `testuser_${timestamp}_${random}@example.com`;
  }

  /**
   * Generate random string
   */
  static generateRandomString(length: number = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Generate random number
   */
  static generateRandomNumber(min: number = 1, max: number = 1000): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Generate random phone number
   */
  static generateRandomPhone(): string {
    return `+1${Math.random().toString().substring(2, 11)}`;
  }

  /**
   * Generate random username
   */
  static generateRandomUsername(): string {
    const timestamp = Date.now();
    return `user_${timestamp}`;
  }

  /**
   * Generate strong password
   */
  static generateStrongPassword(): string {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*';

    let password = '';
    password += uppercase.charAt(Math.floor(Math.random() * uppercase.length));
    password += lowercase.charAt(Math.floor(Math.random() * lowercase.length));
    password += numbers.charAt(Math.floor(Math.random() * numbers.length));
    password += special.charAt(Math.floor(Math.random() * special.length));

    const allChars = uppercase + lowercase + numbers + special;
    for (let i = 0; i < 8; i++) {
      password += allChars.charAt(Math.floor(Math.random() * allChars.length));
    }

    return password
      .split('')
      .sort(() => Math.random() - 0.5)
      .join('');
  }

  /**
   * Generate random date within range
   */
  static generateRandomDate(startYear: number = 2000, endYear: number = 2024): Date {
    const start = new Date(startYear, 0, 1);
    const end = new Date(endYear, 11, 31);
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  }

  /**
   * Generate UUID
   */
  static generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}

/**
 * Common test datasets
 */
export const TEST_DATA = {
  // Valid login credentials
  validCredentials: {
    username: process.env.TEST_USERNAME || 'testuser@example.com',
    password: process.env.TEST_PASSWORD || 'TestPassword@123',
  },

  // Invalid credentials for negative tests
  invalidCredentials: {
    invalidUsername: 'nonexistent@example.com',
    invalidPassword: 'WrongPassword123!',
    emptyString: '',
    sqlInjection: "' OR '1'='1",
    specialChars: '<script>alert("xss")</script>',
  },

  // User data templates
  newUser: {
    firstName: 'Test',
    lastName: 'User',
    email: TestDataGenerator.generateRandomEmail(),
    username: TestDataGenerator.generateRandomUsername(),
    password: TestDataGenerator.generateStrongPassword(),
    phone: TestDataGenerator.generateRandomPhone(),
  },

  // API test data
  apiHeaders: {
    contentType: 'application/json',
    accept: 'application/json',
  },
};

export default TestDataGenerator;
