import { expect, test } from '@playwright/test';
import { openRoute, siteRoutes } from './site';

test.describe('rute utama', () => {
  for (const route of siteRoutes) {
    test(`${route.name} (${route.path}) memuat tanpa error`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      await openRoute(page, route);
      expect(errors, errors.join('\n')).toEqual([]);
    });
  }

  test('navigasi utama berisi lima tautan', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Navigasi utama' });
    await expect(nav.getByRole('link')).toHaveCount(5);
    for (const label of ['Beranda', 'Kurikulum', 'Asesmen', 'Proyek', 'Playground']) {
      await expect(nav.getByRole('link', { name: label, exact: true })).toBeVisible();
    }
  });
});
