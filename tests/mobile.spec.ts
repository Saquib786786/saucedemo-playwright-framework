import { test, expect } from '../fixtures/fixtures';

test.describe('Mobile tests', { tag: '@mobile' }, () => {
  test.beforeEach(async ({}, testInfo) => {
    // Ye tests sirf mobile project pe chalein
    test.skip(testInfo.project.name !== 'mobile-iphone', 'Mobile-only test');
  });

  test('viewport is mobile sized', async ({ page, loggedInInventory }) => {
    const viewport = page.viewportSize();
    expect(viewport).not.toBeNull();
    expect(viewport!.width).toBeLessThan(500);
    await expect(loggedInInventory.items).toHaveCount(6);
  });

  test('user can add to cart and open cart on mobile', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addToCart('sauce-labs-backpack');
    await expect(loggedInInventory.cartBadge).toHaveText('1');
    await loggedInInventory.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);
  });
});