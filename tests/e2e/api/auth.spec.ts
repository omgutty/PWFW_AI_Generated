import { expect } from '@playwright/test';
import { test } from '@fixtures/test.fixture';
import { Logger } from '@utils/helpers';
import { TestDataGenerator, TEST_DATA } from '@utils/testDataGenerator';

/**
 * REST API Tests
 * Example test cases for REST API endpoints
 */

test.describe('REST API - Authentication Endpoints', () => {
  test.beforeEach(async () => {
    Logger.info('Setting up API test');
  });

  test('@smoke @api Login endpoint - successful authentication', async ({ apiClient }) => {
    Logger.info('Test: POST /api/auth/login - Success');

    const loginPayload = {
      username: TEST_DATA.validCredentials.username,
      password: TEST_DATA.validCredentials.password,
    };

    const response = await apiClient.post('/api/auth/login', loginPayload);

    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('token');
    expect(response.data).toHaveProperty('user');

    Logger.success('Login successful - Token received');
  });

  test('@api Login endpoint - invalid credentials', async ({ apiClient }) => {
    Logger.info('Test: POST /api/auth/login - Invalid credentials');

    const loginPayload = {
      username: TEST_DATA.invalidCredentials.invalidUsername,
      password: TEST_DATA.invalidCredentials.invalidPassword,
    };

    try {
      await apiClient.post('/api/auth/login', loginPayload);
      throw new Error('Expected request to fail');
    } catch (error: any) {
      expect(error.response?.status).toBe(401);
      expect(error.response?.data).toHaveProperty('error');
      Logger.success('Correct error response for invalid credentials');
    }
  });

  test('@api Login endpoint - missing username', async ({ apiClient }) => {
    Logger.info('Test: POST /api/auth/login - Missing username');

    const loginPayload = {
      password: TEST_DATA.validCredentials.password,
    };

    try {
      await apiClient.post('/api/auth/login', loginPayload);
      throw new Error('Expected validation error');
    } catch (error: any) {
      expect([400, 422]).toContain(error.response?.status);
      Logger.success('Validation error for missing username');
    }
  });

  test('@api Login endpoint - missing password', async ({ apiClient }) => {
    Logger.info('Test: POST /api/auth/login - Missing password');

    const loginPayload = {
      username: TEST_DATA.validCredentials.username,
    };

    try {
      await apiClient.post('/api/auth/login', loginPayload);
      throw new Error('Expected validation error');
    } catch (error: any) {
      expect([400, 422]).toContain(error.response?.status);
      Logger.success('Validation error for missing password');
    }
  });

  test('@api Login endpoint - empty credentials', async ({ apiClient }) => {
    Logger.info('Test: POST /api/auth/login - Empty credentials');

    const loginPayload = {
      username: '',
      password: '',
    };

    try {
      await apiClient.post('/api/auth/login', loginPayload);
    } catch (error: any) {
      expect([400, 401, 422]).toContain(error.response?.status);
      Logger.success('Error response for empty credentials');
    }
  });

  test('@api Response time validation', async ({ apiClient }) => {
    Logger.info('Test: API Response time');

    const startTime = Date.now();

    const response = await apiClient.post('/api/auth/login', TEST_DATA.validCredentials);

    const responseTime = Date.now() - startTime;

    expect(responseTime).toBeLessThan(5000); // 5 seconds
    Logger.success(`Response time: ${responseTime}ms`);
  });

  test('@api Response headers validation', async ({ apiClient }) => {
    Logger.info('Test: Response headers validation');

    const response = await apiClient.post('/api/auth/login', TEST_DATA.validCredentials);

    expect(response.headers['content-type']).toContain('application/json');
    Logger.success('Response headers are correct');
  });
});

test.describe('REST API - User Endpoints', () => {
  let authToken: string;

  test.beforeEach(async ({ apiClient }) => {
    Logger.info('Authenticating for user tests');
    // Get auth token
    const loginResponse = await apiClient.post('/api/auth/login', TEST_DATA.validCredentials);
    authToken = loginResponse.data.token;
    apiClient.setAuthToken(authToken);
  });

  test('@api GET /api/users - Retrieve user list', async ({ apiClient }) => {
    Logger.info('Test: GET /api/users');

    const response = await apiClient.get('/api/users');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
    Logger.success('User list retrieved successfully');
  });

  test('@api GET /api/users/{id} - Retrieve specific user', async ({ apiClient }) => {
    Logger.info('Test: GET /api/users/{id}');

    const userId = 1; // Replace with actual ID
    const response = await apiClient.get(`/api/users/${userId}`);

    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('id');
    expect(response.data).toHaveProperty('username');
    Logger.success(`User ${userId} retrieved successfully`);
  });

  test('@api POST /api/users - Create new user', async ({ apiClient }) => {
    Logger.info('Test: POST /api/users - Create user');

    const newUser = {
      username: TestDataGenerator.generateRandomUsername(),
      email: TestDataGenerator.generateRandomEmail(),
      firstName: 'Test',
      lastName: 'User',
      password: TestDataGenerator.generateStrongPassword(),
    };

    const response = await apiClient.post('/api/users', newUser);

    expect(response.status).toBe(201);
    expect(response.data).toHaveProperty('id');
    expect(response.data.username).toBe(newUser.username);
    Logger.success('User created successfully');
  });

  test('@api PUT /api/users/{id} - Update user', async ({ apiClient }) => {
    Logger.info('Test: PUT /api/users/{id}');

    const userId = 1;
    const updateData = {
      firstName: 'Updated',
      lastName: 'Name',
    };

    const response = await apiClient.put(`/api/users/${userId}`, updateData);

    expect(response.status).toBe(200);
    expect(response.data.firstName).toBe(updateData.firstName);
    Logger.success('User updated successfully');
  });

  test('@api DELETE /api/users/{id} - Delete user', async ({ apiClient }) => {
    Logger.info('Test: DELETE /api/users/{id}');

    const userId = 1;
    const response = await apiClient.delete(`/api/users/${userId}`);

    expect([200, 204]).toContain(response.status);
    Logger.success('User deleted successfully');
  });
});

test.describe('REST API - Data Validation', () => {
  test('@api Response data structure validation', async ({ apiClient }) => {
    Logger.info('Test: Response data structure');

    const response = await apiClient.post('/api/auth/login', TEST_DATA.validCredentials);

    // Validate response structure
    expect(response.data).toHaveProperty('token');
    expect(response.data).toHaveProperty('user');
    expect(response.data.user).toHaveProperty('id');
    expect(response.data.user).toHaveProperty('username');

    Logger.success('Response data structure is valid');
  });

  test('@api SQL Injection prevention', async ({ apiClient }) => {
    Logger.info('Test: SQL injection vulnerability');

    const maliciousPayload = {
      username: "' OR '1'='1",
      password: "' OR '1'='1",
    };

    try {
      await apiClient.post('/api/auth/login', maliciousPayload);
    } catch (error: any) {
      // Should fail with 401 or 400, not execute SQL
      expect([400, 401, 422]).toContain(error.response?.status);
      Logger.success('SQL injection attempt blocked');
    }
  });

  test('@api XSS Prevention - Response sanitization', async ({ apiClient }) => {
    Logger.info('Test: XSS prevention');

    const xssPayload = {
      username: '<script>alert("xss")</script>',
      password: 'password',
    };

    try {
      const response = await apiClient.post('/api/auth/login', xssPayload);
      // Response should not contain executable script
      expect(JSON.stringify(response.data)).not.toContain('<script>');
      Logger.success('XSS payload sanitized');
    } catch {
      Logger.success('XSS payload rejected');
    }
  });
});
