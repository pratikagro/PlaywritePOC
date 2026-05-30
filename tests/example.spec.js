import { test, expect } from '@playwright/test';

test.describe('Example Tests', () => {
  test('should have title', async ({ page }) => {
    await page.goto('https://petstore.octoperf.com/actions/Catalog.action');

    const title = await page.title();
    expect(title).toContain('Example');
  });

  test('should click button', async ({ page }) => {
    await page.goto('https://petstore.octoperf.com/actions/Catalog.action');

    // Example: Find and click a button
    const getStartedButton = page.locator('text=Get Started');
    await expect(getStartedButton).toBeVisible();
    await getStartedButton.click();
  });

  test('should fill form and submit', async ({ page }) => {
    await page.goto('https://petstore.octoperf.com/actions/Catalog.action');

    // Example: Fill input field
    await page.fill('input[placeholder="Enter text"]', 'Test input');

    // Example: Check if element exists
    const element = page.locator('text=Submit');
    await expect(element).toBeVisible();
  });
});
