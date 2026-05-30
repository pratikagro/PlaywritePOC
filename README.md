# Playwright Framework

This is a Playwright testing framework setup for end-to-end testing.

## Installation

```bash
npm install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests with UI
```bash
npm run test:ui
```

### Run tests in headed mode (with browser visible)
```bash
npm run test:headed
```

### Debug tests
```bash
npm run test:debug
```

### Generate test code
```bash
npm run codegen
```

### View test report
```bash
npm run test:report
```

## Project Structure

```
.
├── tests/
│   └── example.spec.ts       # Example test file
├── playwright.config.ts      # Playwright configuration
├── package.json              # Project dependencies
└── README.md                 # This file
```

## Configuration

Edit `playwright.config.ts` to:
- Change test directory
- Configure browsers (Chromium, Firefox, WebKit)
- Set up base URL for your application
- Configure reporter options
- Set up web server configuration

## Writing Tests

Tests are written in `.spec.ts` files. Example structure:

```typescript
import { test, expect } from '@playwright/test';

test('my test', async ({ page }) => {
  await page.goto('http://example.com');
  await expect(page).toHaveTitle('Example');
});
```

## Best Practices

1. Use Page Object Model for complex applications
2. Use meaningful test names
3. Keep tests independent
4. Use proper assertions
5. Configure timeouts appropriately
6. Use beforeEach/afterEach hooks for setup/teardown

## Resources

- [Playwright Documentation](https://playwright.dev)
- [API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)
