import { test, expect } from '../fixtures/fixtures';

test.describe('Network mocking', { tag: '@regression' }, () => {
  test('page still works when all product images are blocked', async ({ page, loginPage, inventoryPage }) => {
    let blocked = 0;

    // Sirf real network requests block hoti hain (data: URLs nahi)
    await page.route('**/*.{png,jpg,jpeg,webp}', (route) => {
      blocked++;
      return route.abort();
    });

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(inventoryPage.items).toHaveCount(6);
    await inventoryPage.addToCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Saboot ki images sach mein block hui
    expect(blocked).toBeGreaterThan(0);
  });
});