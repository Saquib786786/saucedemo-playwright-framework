import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import users from '../test-data/users.json';

const BACKPACK = 'sauce-labs-backpack';

test.describe('Regression tests', { tag: '@regression' }, () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory/);
  });

  test('adding a product updates the cart badge', async () => {
    await inventoryPage.addToCart(BACKPACK);
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(inventoryPage.removeButton(BACKPACK)).toBeVisible();
  });

  test('removing a product from the cart empties it', async () => {
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(1);
    await cartPage.removeItem(BACKPACK);
    await expect(cartPage.cartItems).toHaveCount(0);
  });

  test('sorting by price low to high works', async () => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('full checkout completes successfully', async () => {
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillDetails('Saquib', 'Aarif', '400001');
    await checkoutPage.continue();
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toContainText('Thank you');
  });

  test('checkout without first name shows validation error', async () => {
    await inventoryPage.addToCart(BACKPACK);
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillDetails('', 'Aarif', '400001');
    await checkoutPage.continue();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('cart persists after page refresh', async ({ page }) => {
    await inventoryPage.addToCart(BACKPACK);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});

test.describe('Known bugs', { tag: '@regression' }, () => {
  test('problem_user: every product shows a unique image', async ({ page }) => {
    // Known bug: problem_user sees the same image on all products.
    // test.fail() means this test is expected to fail while the bug exists.
    test.fail();

    const loginPage = new LoginPage(page);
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