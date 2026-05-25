# Playwright Automation Framework - API Testing Integration Guide

## Overview

This guide demonstrates how to integrate REST API testing with your Playwright UI automation framework using TypeScript.

## REST API Testing Features

### 1. Full HTTP Method Support

```typescript
// GET
await apiClient.get('/api/users');

// POST
await apiClient.post('/api/users', { name: 'John' });

// PUT
await apiClient.put('/api/users/1', { name: 'Jane' });

// DELETE
await apiClient.delete('/api/users/1');

// PATCH
await apiClient.patch('/api/users/1', { age: 30 });

// HEAD
await apiClient.head('/api/users/1');
```

### 2. Authentication Management

```typescript
// Set Bearer token
apiClient.setAuthToken('your-token-here');

// Set custom auth type
apiClient.setAuthToken('api-key-value', 'ApiKey');

// Set custom headers
apiClient.setHeaders({
  'X-API-Key': 'key',
  'X-Custom-Header': 'value'
});
```

### 3. Request/Response Logging

All requests and responses are automatically logged with:
- Request method and URL
- Request body (when applicable)
- Response status and body
- Timestamps and formatting

```
📤 [API REQUEST] POST /api/auth/login
Request Body:
{
  "username": "user@example.com",
  "password": "password"
}

📥 [API RESPONSE] Status: 200 OK
Response Body:
{
  "token": "eyJhbGc...",
  "user": { "id": 1, "username": "user@example.com" }
}
```

### 4. Error Handling

```typescript
try {
  const response = await apiClient.post('/api/endpoint', data);
} catch (error) {
  // Access error details
  console.error(error.response?.status);      // 401
  console.error(error.response?.data);        // Error message
}
```

### 5. Response Validation

```typescript
const response = await apiClient.get('/api/users');

// Status codes
expect(response.status).toBe(200);

// Response structure
expect(response.data).toHaveProperty('id');
expect(response.data.name).toBe('John');

// Array responses
expect(Array.isArray(response.data)).toBe(true);

// Headers
expect(response.headers['content-type']).toContain('application/json');
```

## Complete API Testing Example

```typescript
import { test } from '@fixtures/test.fixture';
import { expect } from '@playwright/test';

test.describe('User API Tests', () => {
  test('Create user and verify details', async ({ apiClient }) => {
    // 1. Create user via API
    const createResponse = await apiClient.post('/api/users', {
      username: 'newuser',
      email: 'newuser@example.com',
      firstName: 'New',
      lastName: 'User'
    });

    expect(createResponse.status).toBe(201);
    const userId = createResponse.data.id;

    // 2. Retrieve created user
    const getResponse = await apiClient.get(`/api/users/${userId}`);

    expect(getResponse.status).toBe(200);
    expect(getResponse.data).toEqual({
      id: userId,
      username: 'newuser',
      email: 'newuser@example.com',
      firstName: 'New',
      lastName: 'User'
    });

    // 3. Update user
    const updateResponse = await apiClient.put(`/api/users/${userId}`, {
      firstName: 'Updated'
    });

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.data.firstName).toBe('Updated');

    // 4. Delete user
    const deleteResponse = await apiClient.delete(`/api/users/${userId}`);

    expect([200, 204]).toContain(deleteResponse.status);

    // 5. Verify deletion
    try {
      await apiClient.get(`/api/users/${userId}`);
    } catch (error) {
      expect(error.response?.status).toBe(404);
    }
  });
});
```

## UI + API Integration Testing

Test how UI interacts with APIs:

```typescript
import { test } from '@fixtures/test.fixture';
import { LoginPage } from '@pages/loginPage';

test('Login flow: UI + API', async ({ page, apiClient }) => {
  const loginPage = new LoginPage(page);

  // 1. UI: Navigate to login
  await loginPage.goto();

  // 2. API: Get login endpoint requirements
  const configResponse = await apiClient.get('/api/auth/config');
  const { maxAttempts } = configResponse.data;

  // 3. UI: Perform login
  await loginPage.login('user@example.com', 'password');

  // 4. API: Verify token in response headers
  // (if needed, set token from UI interaction)

  // 5. UI: Verify redirect
  await expect(page).toHaveURL(/dashboard/);
});
```

## Performance Testing

```typescript
test('API response time check', async ({ apiClient }) => {
  const startTime = Date.now();

  const response = await apiClient.get('/api/users');

  const responseTime = Date.now() - startTime;

  // Assert response is fast enough
  expect(responseTime).toBeLessThan(1000); // 1 second
});
```

## Data-Driven API Testing

```typescript
import { TestDataGenerator } from '@utils/testDataGenerator';

test('Create multiple users', async ({ apiClient }) => {
  const userCount = 5;

  for (let i = 0; i < userCount; i++) {
    const response = await apiClient.post('/api/users', {
      username: TestDataGenerator.generateRandomUsername(),
      email: TestDataGenerator.generateRandomEmail(),
      password: TestDataGenerator.generateStrongPassword()
    });

    expect(response.status).toBe(201);
    expect(response.data).toHaveProperty('id');
  }
});
```

## Security Testing

```typescript
test.describe('API Security', () => {
  test('SQL Injection protection', async ({ apiClient }) => {
    try {
      await apiClient.post('/api/login', {
        username: "' OR '1'='1",
        password: "' OR '1'='1"
      });
    } catch (error) {
      // Should not execute SQL
      expect(error.response?.status).toBe(401);
    }
  });

  test('XSS Prevention', async ({ apiClient }) => {
    const response = await apiClient.post('/api/users', {
      username: '<script>alert("xss")</script>',
      email: 'user@example.com'
    });

    // Response should sanitize script tags
    expect(JSON.stringify(response.data)).not.toContain('<script>');
  });

  test('CORS Validation', async ({ apiClient }) => {
    const response = await apiClient.get('/api/users');

    // Verify CORS headers
    expect(response.headers['access-control-allow-origin']).toBeDefined();
  });
});
```

## Best Practices for API Testing

1. **Use Fixtures**: Leverage `apiClient` fixture for automatic setup
2. **Validate Structure**: Always check response format, not just status
3. **Test Error Cases**: Invalid input, missing auth, rate limiting
4. **Set Timeouts**: Configure appropriate timeouts for slow APIs
5. **Mock External APIs**: Don't test third-party services
6. **Clean Up**: Delete test data after tests
7. **Use Test Data Generator**: For random, unique test data
8. **Log Responses**: Helps with debugging failures
9. **Assert Status Codes**: Always verify HTTP status
10. **Handle Async**: Use proper async/await patterns

## Troubleshooting API Tests

### Connection Refused
```bash
# Check if API is running
curl http://localhost:8080/api/health

# Check BASE_URL in .env
BASE_URL=http://localhost:8080
```

### Authentication Issues
```typescript
// Verify token is set
apiClient.setAuthToken(token);

// Check auth header format
apiClient.setHeaders({
  'Authorization': 'Bearer ' + token
});
```

### Timeout Errors
```typescript
test.setTimeout(60000); // Increase timeout
```

### Response Parsing Error
```typescript
// Check response content-type
expect(response.headers['content-type']).toContain('application/json');
```

## Advanced Configuration

### Custom Timeout per Request

```typescript
const response = await apiClient.get('/api/slow-endpoint', {
  timeout: 30000 // 30 seconds
});
```

### Custom Base URL

```typescript
apiClient.setBaseURL('http://different-api.com');
```

### Retry Logic

```typescript
const { WaitHelper } = require('@utils/helpers');

const response = await WaitHelper.retry(
  () => apiClient.get('/api/endpoint'),
  3,  // max retries
  1000 // delay between retries
);
```

---

**For more information**, see [README.md](./README.md)
