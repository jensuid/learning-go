import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { openRoute, siteRoutes, viewports } from './site';

function summarizeViolations(violations: Awaited<ReturnType<AxeBuilder['analyze']>>['violations']) {
  return violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    help: violation.help,
    nodes: violation.nodes.map((node) => node.target.join(' ')),
  }));
}

for (const route of siteRoutes.filter((item) => item.axe !== false)) {
  for (const viewport of viewports) {
    test(`${route.name} ${viewport.name} lolos axe`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await openRoute(page, route);
      await page.evaluate(() => document.fonts.ready.then(() => true));
      const horizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(horizontalOverflow, `${route.name} ${viewport.name} overflow horizontal`).toBeLessThanOrEqual(1);
      const results = await new AxeBuilder({ page }).analyze();
      const violations = summarizeViolations(results.violations);
      expect(violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }
}

for (const viewport of viewports) {
  test(`beranda mode gelap dan teks besar ${viewport.name} lolos axe`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.addInitScript(() => {
      try {
        localStorage.setItem('ruanggo-theme', 'dark');
        localStorage.setItem('ruanggo-font', 'large');
      } catch { /* localStorage tidak tersedia */ }
    });
    const home = siteRoutes.find((route) => route.path === '/');
    if (!home) throw new Error('Rute beranda tidak ditemukan');
    await openRoute(page, home);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('html')).toHaveAttribute('data-font', 'large');
    const horizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(horizontalOverflow, `${viewport.name} overflow horizontal`).toBeLessThanOrEqual(1);
    const results = await new AxeBuilder({ page }).analyze();
    const violations = summarizeViolations(results.violations);
    expect(violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
}
