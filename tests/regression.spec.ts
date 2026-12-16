import { test, expect } from '../fixtures/fixtures';
import users from '../test-data/users.json';

const BACKPACK = 'sauce-labs-backpack';

test.describe('Regression tests', { tag: '@regression' }, () => {
  test('adding a product updates the cart badge', async ({ loggedInInventory }) => {
    await loggedInInventory.addToCart(BACKPACK);
    await expect(loggedInInventory.cartBadge).toHaveText('1');
    await expect(loggedInInventory.removeButton(BACKPACK)).toBeVisible();
  });

  test('removing a product from the cart empties it', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addToCart(BACKPACK);
    await loggedInInventory.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);
    await cartPage.removeItem(BACKPACK);
    await expect(cartPage.cartItems).toHaveCount(0);
  });

  test('sorting by price low to high works', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('lohi');
    const prices = await loggedInInventory.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('full checkout completes successfully', async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart(BACKPACK);
    await loggedInInventory.openCart();
    await cartPage.checkout();
    await checkoutPage.fillDetails('Saquib', 'Aarif', '400001');
    await checkoutPage.continue();
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toContainText('Thank you');
  });

  test('checkout without first name shows validation error', async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart(BACKPACK);
    await loggedInInventory.openCart();
    await cartPage.checkout();
    await checkoutPage.fillDetails('', 'Aarif', '400001');
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('cart persists after page refresh', async ({ loggedInInventory, page }) => {
    await loggedInInventory.addToCart(BACKPACK);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(loggedInInventory.cartBadge).toHaveText('1');
  });
});

test.describe('Known bugs', { tag: '@regression' }, () => {
  test('problem_user: every product shows a unique image', async ({ page, loginPage }) => {
    // Known bug: problem_user sees the same image on all products.
    // test.fail() means this test is expected to fail while the bug exists.
    test.fail();

    await loginPage.goto();
    await loginPage.login(users.problem.username, users.problem.password);
    await expect(page).toHaveURL(/inventory/);

    const srcs = await page
      .getByTestId('inventory-item')
      .locator('img')
      .evaluateAll((imgs) => imgs.map((img) => (img as HTMLImageElement).getAttribute('src')));

    expect(new Set(srcs).size).toBe(srcs.length);
  });
});