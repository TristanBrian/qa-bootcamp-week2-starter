import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('C1 search by name returns the matching product', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  await searchPage.searchFor('pliers');

  // Wait for results to actually render (web-first, auto-retries)
  await expect(searchPage.productNames.first()).toBeVisible();

  // Assert a product whose name contains the term is present
  await expect(
    searchPage.productNames.filter({ hasText: /pliers/i }).first()
  ).toBeVisible();
});