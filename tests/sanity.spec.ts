import { test, expect } from '../fixtures/fixtures';

test.describe('Sanity tests', { tag: '@sanity' }, () => {
  test('inventory page lists 6 products', async ({ loggedInInventory }) => {
    await expect(loggedInInventory.items).toHaveCount(6);
  });

  test('cart is empty right after login', async ({ loggedInInventory }) => {
    await expect(loggedInInventory.cartBadge).toHaveCount(0);
  });
});