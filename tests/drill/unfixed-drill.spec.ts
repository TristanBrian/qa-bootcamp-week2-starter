import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

test('Unfixed drill: save message appears', async ({ page }) => {
  const fileUrl = pathToFileURL(
    path.join(__dirname, 'index.html')
  ).href;

  await page.goto(fileUrl);

  await page.locator('#save').click();

  // Deliberately fixed wait. 
  await page.waitForTimeout(500);

  // Read the message once and check it without retrying.
  const message = await page.locator('#status').textContent();

  expect(message).toBe('Saved');
});
