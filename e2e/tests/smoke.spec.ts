import { test, expect } from '@playwright/test';

test('smoke', async ({ page }) => {
  await page.goto('/');

  // socks: grab-and-go layout
  await page.getByRole('link', { name: /chaussettes/i }).click();
  await expect(page.getByText('Combien de paires ?')).toBeVisible();

  // bike: expedition layout
  await page.getByRole('link', { name: 'Tous les produits' }).click();
  await page.getByRole('link', { name: /vélo gravel/i }).click();
  await expect(
    page.getByRole('heading', { name: 'Avant de partir' }),
  ).toBeVisible();
});
