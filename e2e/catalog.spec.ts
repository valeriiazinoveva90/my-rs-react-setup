import { test, expect } from '@playwright/test';

test('paginates the list and keeps the page in the URL', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/\?page=1$/u);
  await expect(page.getByText(/^Page 1 of \d+$/u)).toBeVisible();

  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page).toHaveURL(/\/\?page=2$/u);
  await expect(page.getByText(/^Page 2 of \d+$/u)).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/\/\?page=1$/u);
  await expect(page.getByText(/^Page 1 of \d+$/u)).toBeVisible();
});

test('opens and closes the character details', async ({ page }) => {
  await page.goto('/?page=1');
  await page.getByRole('link', { name: 'Rick Sanchez', exact: true }).click();
  await expect(page).toHaveURL(/\/character\/1\?page=1$/u);
  const details = page.getByRole('complementary', { name: 'Character details' });
  await expect(details.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  await details.getByRole('link', { name: 'Close' }).click();
  await expect(page).toHaveURL(/\/\?page=1$/u);
  await expect(details).toBeHidden();
});

test('searches by name and resets the page to 1', async ({ page }) => {
  await page.goto('/?page=3');
  await page.getByLabel('Search by name').fill('rick');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page).toHaveURL(/\/\?page=1&search=rick$/u);
  await expect(page.getByRole('link', { name: 'Rick Sanchez', exact: true })).toBeVisible();

  await page.getByLabel('Search by name').fill('qwerty');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByText('Nothing found')).toBeVisible();
});

test('shows the 404 page with a link back to the catalog', async ({ page }) => {
  await page.goto('/qwerty');
  await expect(page.getByRole('heading', { name: '404 - Page Not Found' })).toBeVisible();

  await page.getByRole('link', { name: 'Back to catalog' }).click();
  await expect(page).toHaveURL(/\/\?page=1$/u);
  await expect(page.getByRole('heading', { name: 'Characters' })).toBeVisible();
});
