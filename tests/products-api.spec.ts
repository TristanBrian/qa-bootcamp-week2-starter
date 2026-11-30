import { test, expect } from '@playwright/test';

const API_BASE_URL = process.env.TOOLSHOP_API_URL;

test('GET products returns products successfully', async ({ request }) => {
  if (!API_BASE_URL) {
throw new Error('TOOLSHOP_API_URL is not defined in the environment');  }

  const response = await request.get(`${API_BASE_URL}/products`);

  expect(response.status()).toBe(200);

  const products = await response.json();

  // Verify that the response contains a products array.
  expect(Array.isArray(products.data)).toBe(true);

  // Verify that the products array is not empty.
  expect(products.data.length).toBeGreaterThan(0);

  // Find Combination Pliers without depending on response order.
  const combinationPliers = products.data.find(
    (product: { name: string }) => product.name === 'Combination Pliers'
  );

  // Verify that the expected product exists.
  expect(combinationPliers).toBeTruthy();
  expect(combinationPliers.id).toBeTruthy();
});