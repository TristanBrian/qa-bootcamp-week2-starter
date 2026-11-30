import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

test('Fixed drill: save message appears', async ({ page }) => {
  const fileUrl = pathToFileURL(
    path.join(__dirname, 'index.html')
  ).href;

  await page.goto(fileUrl);
  await page.locator('#save').click();

  // Wait until the expected message appears.
  await expect(page.locator('#status')).toHaveText('Saved');

});
