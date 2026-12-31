import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';

export type SiteRoute = {
  name: string;
  path: string;
  heading: RegExp;
  ready?: string;
  axe?: boolean;
};

export const siteRoutes: SiteRoute[] = [
  { name: 'beranda', path: '/', heading: /Dari sekadar bisa/, ready: '.hero' },
  { name: 'kurikulum', path: '/kurikulum', heading: /Satu peta/, ready: '.curriculum-module' },
  { name: 'asesmen', path: '/asesmen', heading: /Uji pemahaman/, ready: '.assessment-card' },
  { name: 'uji modul fondasi', path: '/asesmen/fondasi', heading: /Fondasi yang kokoh/, ready: '.assessment-question' },
  { name: 'proyek', path: '/proyek', heading: /Dari contoh kecil/, ready: '.project-code code' },
  { name: 'kenapa-go', path: '/kenapa-go', heading: /Kenapa Go\?/, ready: '.why-brief' },
  { name: 'materi goroutines', path: '/belajar/goroutines', heading: /Goroutine: kerja bersamaan/, ready: '.lesson-exercise' },
  { name: 'lab', path: '/lab', heading: /Jangan hanya dibayangkan/, ready: '.lab-stage' },
  { name: 'playground', path: '/playground', heading: /Kode\. Jalankan\./, ready: '.cm-editor' },
  { name: 'halaman 404', path: '/halaman-yang-tidak-ada', heading: /Sepertinya kamu/, axe: false },
];

export const viewports = [
  { name: 'mobile 390', width: 390, height: 844 },
  { name: 'tablet 768', width: 768, height: 1024 },
  { name: 'laptop 1024', width: 1024, height: 768 },
  { name: 'laptop 1221', width: 1221, height: 900 },
  { name: 'desktop 1321', width: 1321, height: 900 },
  { name: 'wide 1440', width: 1440, height: 1000 },
];

export async function openRoute(page: Page, route: SiteRoute) {
  await page.goto(route.path);
  const heading = page.locator('h1').first();
  await expect(heading).toBeVisible();
  await expect(heading).toContainText(route.heading);
  if (route.ready) await expect(page.locator(route.ready).first()).toBeVisible();
}
