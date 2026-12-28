import { expect, test } from '@playwright/test';

const products = [
  { id: 1, title: 'Backpack', price: 10, image: 'backpack.png' },
  { id: 2, title: 'T-shirt', price: 5.5, image: 't-shirt.png' },
];

test.describe('e2e test for mini shop', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('https://fakestoreapi.com/products', (route) =>
      route.fulfill({ json: products }),
    );
    await page.goto('/');
  });

  test('products can be added to the cart', async ({ page }) => {
    await page.getByRole('button', { name: 'Add to cart: Backpack' }).click();
    await page.getByRole('button', { name: 'Add to cart: T-shirt' }).click();
    await expect(page.getByText('Items: 2')).toBeVisible();
    await expect(page.getByText('Total: $15.50')).toBeVisible();
  });

  test('the quantity can be changed and product can be removed', async ({ page }) => {
    await page.getByRole('button', { name: 'Add to cart: Backpack' }).click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'Increase: Backpack' }).click();
    await expect(page.getByText('Total: $20.00')).toBeVisible();

    await page.getByRole('button', { name: 'Decrease: Backpack' }).click();
    await expect(page.getByText('Total: $10.00')).toBeVisible();

    await page.getByRole('button', { name: 'Remove: Backpack' }).click();
    await expect(page.getByText('Your cart is empty.')).toBeVisible();
  });

  test('cart is persisted after navigation and reload', async ({ page }) => {
    await page.getByRole('button', { name: 'Add to cart: Backpack' }).click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.getByRole('heading', { name: 'Backpack' })).toBeVisible();

    await page.getByRole('link', { name: 'Products' }).click();
    await expect(page.getByText('Items: 1')).toBeVisible();

    await page.reload();
    await expect(page.getByText('Items: 1')).toBeVisible();
    await expect(page.getByText('Total: $10.00')).toBeVisible();
  });

  test('the theme can be switched', async ({ page }) => {
    await page.getByRole('button', { name: 'Dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });
});
