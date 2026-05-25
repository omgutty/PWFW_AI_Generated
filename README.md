# Playwright Automation Framework - Complete Testing Solution

A production-ready Playwright automation framework with comprehensive E2E and REST API testing capabilities using TypeScript. Includes Allure reporting, CI/CD integration, and Docker support.

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Writing Tests](#writing-tests)
- [API Testing Guide](#api-testing-guide)
- [Page Object Model](#page-object-model)
- [Fixtures & Utilities](#fixtures--utilities)
- [CI/CD Integration](#cicd-integration)
- [Docker Support](#docker-support)
- [Reporting](#reporting)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

---

## Features

✅ **End-to-End Testing** - UI testing with Playwright
✅ **REST API Testing** - HTTP requests with axios
✅ **TypeScript Support** - Full type safety
✅ **Page Object Model** - Scalable test structure
✅ **Custom Fixtures** - Reusable test setup
✅ **Allure Reports** - Beautiful test reports
✅ **CI/CD Ready** - GitHub Actions workflow
✅ **Docker Support** - Containerized test execution
✅ **Utilities & Helpers** - Common assertion and wait functions
✅ **Test Tagging** - Run specific test categories (@smoke, @regression, etc.)
✅ **Multi-browser Testing** - Chrome, Firefox, WebKit
✅ **Anti-hallucination Rules** - Following best practices for QA automation

---

## Project Structure

```
playwright-automation-framework/
├── src/
│   ├── api/
│   │   └── apiClient.ts                # REST API client
│   ├── pages/
│   │   ├── basePage.ts                 # Base page class
│   │   └── loginPage.ts                # Example page object
│   ├── fixtures/
│   │   └── test.fixture.ts             # Custom test fixtures
│   └── utils/
│       ├── testDataGenerator.ts        # Test data generation
│       └── helpers.ts                  # Common helpers
├── tests/
│   └── e2e/
│       ├── api/
│       │   └── auth.spec.ts            # API tests
│       └── ui/
│           └── login.spec.ts           # UI tests
├── .github/
│   └── workflows/
│       └── playwright-tests.yml        # CI/CD pipeline
├── .env.example                        # Environment variables template
├── playwright.config.ts                # Playwright configuration
├── tsconfig.json                       # TypeScript configuration
├── package.json                        # Dependencies
├── Dockerfile                          # Docker image definition
├── docker-compose.yml                  # Docker compose setup
└── README.md                           # This file
```

---

## Prerequisites

- **Node.js** - v18.0.0 or higher
- **npm** - v9.0.0 or higher (or yarn)
- **Docker** - v20.0.0+ (optional, for containerized testing)
- **Git** - for version control

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd playwright-automation-framework
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Playwright Browsers

```bash
npx playwright install
```

### 4. Setup Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
BASE_URL=https://api.example.com
UI_BASE_URL=https://app.example.com
TEST_USERNAME=your_test_user
TEST_PASSWORD=your_test_password
API_TIMEOUT=30000
HEADLESS=true
```

### 5. Verify Installation

```bash
npm run lint
npm run build
```

---

## Configuration

### Playwright Config (`playwright.config.ts`)

The framework is configured for:
- **Browsers**: Chromium, Firefox, WebKit
- **Mobile**: Pixel 5, iPhone 12
- **Reporters**: HTML, JSON, JUnit, Allure
- **Timeout**: 30 seconds per test
- **Retries**: 2 on CI, 0 locally
- **Screenshots**: Capture on failure
- **Videos**: Record on failure

Customize in `playwright.config.ts`:

```typescript
// Change base URL
baseURL: process.env.BASE_URL || 'http://localhost:3000'

// Change timeout
timeout: 30000

// Change browser
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
]
```

### TypeScript Config (`tsconfig.json`)

Path aliases for cleaner imports:

```typescript
// Instead of: import { LoginPage } from '../../../src/pages/loginPage';
import { LoginPage } from '@pages/loginPage';

// Available aliases:
@pages/*     // src/pages
@api/*       // src/api
@fixtures/*  // src/fixtures
@utils/*     // src/utils
```

---

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests in UI Mode (Recommended for Development)

```bash
npm run test:ui
```

### Run Tests in Headed Mode (See Browser)

```bash
npm run test:headed
```

### Debug Tests

```bash
npm run test:debug
```

### Run Specific Test File

```bash
npx playwright test tests/e2e/ui/login.spec.ts
```

### Run Tests with Tag

```bash
# Run all smoke tests
npm run test:smoke

# Run all regression tests
npm run test:regression

# Run tests by grep pattern
npx playwright test --grep @api
```

### Run Only API Tests

```bash
npm run test:api
```

### Run Only UI Tests

```bash
npm run test:ui:tests
```

### Run Tests in Specific Browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run with Specific Worker Count

```bash
npx playwright test --workers=4
```

---

## Writing Tests

### Basic UI Test Structure

```typescript
import { test } from '@fixtures/test.fixture';
import { Logger } from '@utils/helpers';

test.describe('Feature Name', () => {
  test('@smoke @critical Valid user login', async ({ loginPage, page }) => {
    Logger.info('Starting login test');
    
    await loginPage.goto();
    await loginPage.login('user@example.com', 'password123');
    
    // Verify successful login
    Logger.success('Login successful');
  });
});
```

### Test Tags

Tag tests for selective execution:

```typescript
test('@smoke @login Valid login', async ({ page }) => {
  // Test code
});

test('@regression @api API endpoint test', async ({ apiClient }) => {
  // Test code
});
```

Run by tag:

```bash
npm run test:smoke              # All smoke tests
npx playwright test --grep @api # All API tests
```

### Assertions

```typescript
import { expect } from '@playwright/test';

// Element assertions
await expect(locator).toBeVisible();
await expect(locator).toContainText('text');
await expect(locator).toHaveValue('value');

// Page assertions
await expect(page).toHaveURL(/expected-path/);
await expect(page).toHaveTitle('Page Title');

// Custom helpers
await loginPage.assertElementVisible(loginPage.loginButton);
await loginPage.assertElementText(loginPage.errorMessage, 'Invalid credentials');
```

---

## API Testing Guide

### Basic API Test

```typescript
test('Login API endpoint', async ({ apiClient }) => {
  const response = await apiClient.post('/api/auth/login', {
    username: 'user@example.com',
    password: 'password123'
  });

  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('token');
});
```

### API Client Methods

```typescript
// GET Request
const response = await apiClient.get('/api/users');

// POST Request
const response = await apiClient.post('/api/users', { name: 'John' });

// PUT Request
const response = await apiClient.put('/api/users/1', { name: 'Jane' });

// DELETE Request
const response = await apiClient.delete('/api/users/1');

// PATCH Request
const response = await apiClient.patch('/api/users/1', { age: 30 });

// HEAD Request
const response = await apiClient.head('/api/users/1');
```

### Set Authorization Token

```typescript
apiClient.setAuthToken('your-token-here');
// or
apiClient.setAuthToken('your-token-here', 'Bearer');
```

### Set Custom Headers

```typescript
apiClient.setHeaders({
  'X-Custom-Header': 'value',
  'X-API-Key': 'key'
});
```

### Error Handling

```typescript
try {
  const response = await apiClient.post('/api/endpoint', data);
} catch (error) {
  expect(error.response.status).toBe(400);
  expect(error.response.data).toHaveProperty('error');
}
```

---

## Page Object Model

### Base Page Class

All pages inherit from `BasePage` which provides:

```typescript
// Navigation
await page.navigate('/path');
await page.navigateToURL('https://example.com');

// Element interactions
await page.click(locator);
await page.fillText(locator, 'text');
await page.getText(locator);
await page.hover(locator);

// Assertions
await page.assertElementVisible(locator);
await page.assertElementText(locator, 'text');
await page.assertURLContains('/path');

// Screenshots
await page.takeScreenshot('name');
```

### Creating a Page Class

```typescript
import { Page, Locator } from '@playwright/test';
import BasePage from './basePage';

export class ProductPage extends BasePage {
  readonly productTitle: Locator;
  readonly addToCartButton: Locator;
  readonly priceTag: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.getByRole('heading', { level: 1 });
    this.addToCartButton = page.getByRole('button', { name: /add to cart/i });
    this.priceTag = page.locator('[data-testid="price"]');
  }

  async addProductToCart(): Promise<void> {
    await this.click(this.addToCartButton);
  }

  async getPrice(): Promise<string> {
    return this.getText(this.priceTag);
  }
}
```

### Using in Tests

```typescript
test('Add product to cart', async ({ page }) => {
  const productPage = new ProductPage(page);
  
  await productPage.goto('/products/123');
  await productPage.addProductToCart();
  
  // Verify
  await expect(page.locator('[data-testid="cart-count"]')).toContainText('1');
});
```

---

## Fixtures & Utilities

### Using Fixtures

```typescript
import { test } from '@fixtures/test.fixture';

test('Test with API client', async ({ apiClient }) => {
  const response = await apiClient.get('/api/endpoint');
  expect(response.status).toBe(200);
});

test('Test with login page', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('user', 'pass');
});

test('Test with authenticated user', async ({ authenticatedPage }) => {
  // User is already logged in
  await authenticatedPage.goto('/dashboard');
});
```

### Test Data Generator

```typescript
import { TestDataGenerator, TEST_DATA } from '@utils/testDataGenerator';

// Generate random data
const email = TestDataGenerator.generateRandomEmail();
const username = TestDataGenerator.generateRandomUsername();
const password = TestDataGenerator.generateStrongPassword();
const uuid = TestDataGenerator.generateUUID();

// Predefined test data
const { username, password } = TEST_DATA.validCredentials;
```

### Assertion Helpers

```typescript
import { AssertionHelper } from '@utils/helpers';

AssertionHelper.assertEqual(actual, expected);
AssertionHelper.assertContains(text, substring);
AssertionHelper.assertArrayLength(array, 5);
AssertionHelper.assertBetween(number, 1, 100);
```

### String Helpers

```typescript
import { StringHelper } from '@utils/helpers';

StringHelper.isValidEmail('user@example.com');
StringHelper.isValidURL('https://example.com');
StringHelper.capitalize('hello'); // 'Hello'
```

### Logger

```typescript
import { Logger } from '@utils/helpers';

Logger.info('Starting test');
Logger.success('Test passed');
Logger.warn('This might fail');
Logger.error('Test failed');
Logger.debug('Debug info'); // Only if DEBUG=true
```

---

## CI/CD Integration

### GitHub Actions

Tests run automatically on:
- Push to `main` or `develop`
- Pull requests to `main` or `develop`
- Daily schedule (2 AM UTC)

Runs tests across:
- Node versions: 18.x, 20.x
- Browsers: Chromium, Firefox, WebKit

**Configure Secrets:**

In GitHub repository Settings → Secrets:

```
BASE_URL              # Your app URL
TEST_USERNAME         # Test user
TEST_PASSWORD         # Test password
DOCKER_USERNAME       # Docker Hub username
DOCKER_PASSWORD       # Docker Hub password
SLACK_WEBHOOK         # Slack webhook (optional)
```

### Local GitHub Actions Testing

```bash
# Install act
brew install act  # macOS
choco install act # Windows

# Run workflow locally
act push -j test
```

---

## Docker Support

### Run Tests in Docker

```bash
# Build image
docker build -t playwright-tests .

# Run tests
docker run --rm playwright-tests

# Run with custom environment
docker run --rm \
  -e BASE_URL=https://api.example.com \
  -e TEST_USERNAME=user \
  -e TEST_PASSWORD=pass \
  playwright-tests
```

### Using Docker Compose

```bash
# Start all services and run tests
docker-compose up

# Run only Playwright container
docker-compose up playwright

# View logs
docker-compose logs -f playwright

# Clean up
docker-compose down -v
```

### Customize Docker Setup

Edit `docker-compose.yml` to:
- Add your application container
- Add API server container
- Add database container
- Configure services

---

## Reporting

### HTML Report

```bash
npm test
# Report opens automatically in browser
# Location: playwright-report/index.html
```

### Allure Report

```bash
# Generate report
npm run report

# Report opens in browser
# Location: allure-report/index.html
```

### View Report Without Running Tests

```bash
npx allure open
```

### CI/CD Artifacts

GitHub Actions automatically uploads:
- Playwright HTML reports
- Allure results
- Test videos
- Screenshots

Download from "Artifacts" section in Actions workflow.

---

## Best Practices

### ✅ Do's

1. **Use Page Objects** - Encapsulate element selectors
2. **Test User Journeys** - Not implementation details
3. **Use Accessible Selectors** - `getByRole`, `getByLabel`, `getByText`
4. **Add Waits Implicitly** - Use Playwright's auto-waiting
5. **Isolate Tests** - Each test independent
6. **Use Descriptive Names** - Clear test intent
7. **Tag Tests** - For easy categorization
8. **Log Actions** - Use Logger utility
9. **Handle Errors** - Proper try-catch blocks
10. **Clean Up** - Fixtures handle setup/teardown

### ❌ Don'ts

1. **Don't Use Explicit Waits** - Avoid `waitForTimeout()`
2. **Don't Share State** - Each test must run standalone
3. **Don't Test Implementation** - Test behavior
4. **Don't Use Hard Paths** - Use relative URLs
5. **Don't Ignore Errors** - Catch and handle
6. **Don't Make Flaky Tests** - Use proper waits
7. **Don't Test Third Parties** - Mock external APIs
8. **Don't Commit .env** - Use .env.example
9. **Don't Test Too Many Scenarios** - Keep tests focused
10. **Don't Skip Assertions** - Always verify outcomes

### Anti-Hallucination Rules

- ✅ Only use provided information
- ✅ Every assertion must be traceable
- ✅ Label inferences clearly
- ✅ Don't invent features or APIs
- ✅ Don't assume default behavior
- ✅ Report missing information explicitly

---

## Troubleshooting

### Tests Not Running

```bash
# Check if all dependencies installed
npm install

# Install browsers
npx playwright install

# Verify TypeScript compilation
npm run build
```

### Playwright Timeout Issues

```typescript
// Increase timeout for specific test
test('Long running test', async ({ page }) => {
  test.setTimeout(60000); // 60 seconds
  // Test code
});

// Or in config
expect: { timeout: 10000 }
```

### Port Already in Use (Docker)

```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 <PID>

# Or change port in docker-compose.yml
```

### Authentication Issues

```bash
# Update credentials in .env
TEST_USERNAME=correct_user
TEST_PASSWORD=correct_pass

# Or use authenticated fixture
authenticatedPage fixture
```

### Selector Issues

```typescript
// Debug selector
await page.pause(); // Opens inspector

// Use codegen
npx playwright codegen https://example.com
```

### CI/CD Failures

```bash
# Check logs
cat test-results/results.xml

# Run locally with same config
npm test -- --project=chromium

# Check environment variables in GitHub Actions
```

---

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Allure Documentation](https://docs.qameta.io/allure/)
- [GitHub Actions](https://docs.github.com/en/actions)

---

## Contributing

1. Create feature branch: `git checkout -b feature/new-feature`
2. Make changes and test: `npm test`
3. Lint code: `npm run lint:fix`
4. Commit: `git commit -am 'Add new feature'`
5. Push: `git push origin feature/new-feature`
6. Create Pull Request

---

## License

MIT License - Feel free to use this framework in your projects!

---

## Support

For issues, questions, or suggestions:
- Open GitHub Issue
- Check existing documentation
- Review test examples
- Check troubleshooting section

---

**Last Updated:** May 25, 2026
**Version:** 1.0.0
**Maintained By:** QA Automation Team
