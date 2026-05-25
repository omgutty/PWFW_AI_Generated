# Quick Start Guide

## Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
npx playwright install
```

### 2. Setup Environment
```bash
cp .env.example .env
# Edit .env with your values
```

### 3. Run Tests
```bash
npm run test:ui    # Interactive mode (recommended)
npm test           # Headless mode
npm run test:smoke # Smoke tests only
```

### 4. View Results
```bash
npm run report     # Allure report
```

## Common Commands

```bash
# Development
npm run test:ui        # Interactive test mode
npm run test:headed    # See browser
npm run test:debug     # Debug mode

# Testing
npm test               # Run all tests
npm run test:api       # API tests only
npm run test:smoke     # Smoke tests
npm run test:regression # Regression tests

# Code Quality
npm run lint           # Check code
npm run lint:fix       # Fix linting issues
npm run format         # Format code

# Reporting
npm run report         # Generate Allure report
npm run clean          # Clean test results
```

## Writing Your First Test

### 1. Create Test File
`tests/e2e/ui/my-feature.spec.ts`

```typescript
import { test } from '@fixtures/test.fixture';
import { Logger } from '@utils/helpers';

test.describe('My Feature', () => {
  test('@smoke My first test', async ({ page }) => {
    Logger.info('Starting test');
    
    await page.goto('/');
    Logger.success('Page loaded');
  });
});
```

### 2. Run Test
```bash
npx playwright test tests/e2e/ui/my-feature.spec.ts
```

### 3. View Results
```bash
npm run report
```

## Creating a Page Object

### 1. Create Page File
`src/pages/myPage.ts`

```typescript
import { Page, Locator } from '@playwright/test';
import BasePage from './basePage';

export class MyPage extends BasePage {
  readonly myElement: Locator;

  constructor(page: Page) {
    super(page);
    this.myElement = page.getByRole('button', { name: /my button/i });
  }

  async clickMyButton(): Promise<void> {
    await this.click(this.myElement);
  }
}
```

### 2. Use in Test
```typescript
import { test } from '@fixtures/test.fixture';
import { MyPage } from '@pages/myPage';

test('My test', async ({ page }) => {
  const myPage = new MyPage(page);
  await myPage.goto('/');
  await myPage.clickMyButton();
});
```

## Writing API Tests

```typescript
import { test } from '@fixtures/test.fixture';

test('@api My API test', async ({ apiClient }) => {
  const response = await apiClient.post('/api/endpoint', {
    name: 'test'
  });

  expect(response.status).toBe(200);
  expect(response.data).toHaveProperty('id');
});
```

## CI/CD Setup

### GitHub Actions
1. Create secrets in GitHub (Settings → Secrets)
2. Commit & push code
3. Tests run automatically

### Docker
```bash
docker build -t my-tests .
docker run my-tests

# or with compose
docker-compose up
```

## Debugging Tips

```bash
# Interactive mode
npm run test:ui

# Debug mode
npm run test:debug

# See browser
npm run test:headed

# Generate code
npx playwright codegen https://example.com

# View trace
npx playwright show-trace trace.zip
```

## Troubleshooting

**Q: Tests timeout**
```typescript
test.setTimeout(60000); // Increase timeout
```

**Q: Selector not found**
```bash
npm run test:debug    # Inspect elements
```

**Q: Authentication fails**
```bash
# Update .env credentials
TEST_USERNAME=your_user
TEST_PASSWORD=your_pass
```

## Next Steps

- Read [README.md](./README.md) for comprehensive documentation
- Check example tests in `tests/e2e/`
- Review page objects in `src/pages/`
- Explore utilities in `src/utils/`

## Support

- 📖 [Playwright Docs](https://playwright.dev)
- 📚 [TypeScript Docs](https://www.typescriptlang.org)
- 🐛 Check GitHub Issues
- 📧 Reach out to QA team

Happy Testing! 🚀
