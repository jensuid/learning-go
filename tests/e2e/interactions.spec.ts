import { expect, test } from '@playwright/test';
import { modules } from '../../src/data/curriculum';

const fondasi = modules.find((module) => module.id === 'fondasi');
if (!fondasi) throw new Error('Modul fondasi tidak ditemukan');

async function selectOptionByText(page: import('@playwright/test').Page, questionIndex: number, text: string) {
  const question = page.locator('.assessment-question').nth(questionIndex);
  const texts = (await question.locator('.assessment-option-text').allTextContents()).map((item) => item.trim());
  const optionIndex = texts.indexOf(text);
  expect(optionIndex, `opsi "${text}" tidak ditemukan di [${texts.join(' | ')}]`).toBeGreaterThanOrEqual(0);
  await question.locator('.assessment-option').nth(optionIndex).click();
}

test.describe('pencarian', () => {
  test('Ctrl+K, cari SQLite, lalu buka proyek', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Pencarian materi' });
    await expect(dialog).toBeVisible();
    const input = dialog.getByRole('textbox', { name: 'Kata kunci' });
    await expect(input).toBeFocused();
    await page.keyboard.type('SQLite');
    const result = dialog.getByRole('option', { name: /Proyek starter multi-file/ });
    await expect(result).toBeVisible();
    await result.click();
    await expect(page).toHaveURL(/\/proyek$/);
    await expect(page.locator('h1')).toContainText('Dari contoh kecil');
  });

  test('fokus terperangkap di modal pencarian', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Pencarian materi' });
    const input = dialog.getByRole('textbox', { name: 'Kata kunci' });
    await expect(input).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(dialog.getByRole('option').last()).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(input).toBeFocused();
  });

  test('Enter membuka halaman Kenapa Go dan Escape mengembalikan fokus', async ({ page }) => {
    await page.goto('/');
    const trigger = page.getByRole('button', { name: /Cari materi/ });
    await page.keyboard.press('Control+k');
    const input = page.getByRole('textbox', { name: 'Kata kunci' });
    await expect(input).toBeFocused();
    await input.fill('Kenapa Go');
    await input.press('Enter');
    await expect(page).toHaveURL(/\/kenapa-go$/);
    await expect(page.locator('h1')).toContainText('Kenapa Go?');

    await page.keyboard.press('Control+k');
    await expect(page.getByRole('dialog', { name: 'Pencarian materi' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Pencarian materi' })).toBeHidden();
    await expect(trigger).toBeFocused();
  });
});

test('skip link memindahkan fokus ke konten utama', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Lewati ke konten' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
});

test.describe('navigasi mobile', () => {
  test('menu mobile: fokus awal, Escape, dan klik-luar', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const menuButton = page.locator('button.mobile-menu');
    const nav = page.getByRole('navigation', { name: 'Navigasi utama' });
    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Beranda', exact: true })).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(menuButton).toBeFocused();

    await menuButton.click();
    await page.locator('#main-content').click({ position: { x: 2, y: 2 } });
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(nav).toBeHidden();
  });

  test('daftar materi mobile: fokus, Escape, dan tombol kembali', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/belajar/goroutines');
    const toggle = page.getByRole('button', { name: 'Buka daftar materi' });
    await toggle.click();
    const toc = page.locator('#lesson-toc');
    await expect(toc).toBeVisible();
    await expect(page.getByRole('button', { name: 'Tutup daftar materi' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(toc).not.toHaveClass(/is-open/);
    await expect(toggle).toBeFocused();
  });
});

test('pengaturan tampilan menyimpan tema dan ukuran teks', async ({ page }) => {
  await page.goto('/');
  const settings = page.getByRole('button', { name: 'Pengaturan tampilan' });
  await settings.click();
  await expect(page.locator('#display-panel')).toBeVisible();
  await page.getByRole('button', { name: 'Gelap', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Besar', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-font', 'large');
  const stored = await page.evaluate(() => ({
    theme: localStorage.getItem('ruanggo-theme'),
    font: localStorage.getItem('ruanggo-font'),
  }));
  expect(stored).toEqual({ theme: 'dark', font: 'large' });
  await page.keyboard.press('Escape');
  await expect(page.locator('#display-panel')).toBeHidden();
  await expect(settings).toBeFocused();
});

test('materi inti menampilkan label latihan bertingkat', async ({ page }) => {
  await page.goto('/belajar/goroutines');
  await expect(page.locator('.lesson-exercise .exercise-label')).toHaveText([
    'LATIHAN DASAR',
    'LATIHAN MENENGAH',
    'TANTANGAN',
  ]);
});

test('asesmen: opsi teracak, skor tersimpan, latihan ulang, dan empty state due', async ({ page }) => {
  await page.addInitScript(() => {
    let seed = 20270101;
    Math.random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  });
  await page.goto('/asesmen/fondasi');
  const questions = page.locator('.assessment-question');
  await expect(questions).toHaveCount(10);

  const orderBeforeAnswering = await questions.locator('.assessment-option-text').allTextContents();
  let anyShuffled = false;
  for (let index = 0; index < fondasi.assessment.length; index += 1) {
    const question = fondasi.assessment[index];
    const displayed = (await questions.nth(index).locator('.assessment-option-text').allTextContents()).map((item) => item.trim());
    expect([...displayed].sort()).toEqual([...question.options].sort());
    if (JSON.stringify(displayed) !== JSON.stringify(question.options)) anyShuffled = true;
    const correctText = question.options[question.answer];
    const wrongText = question.options.find((option) => option !== correctText);
    await selectOptionByText(page, index, index === 0 ? wrongText ?? correctText : correctText);
  }
  expect(anyShuffled).toBe(true);

  const orderAfterAnswering = await questions.locator('.assessment-option-text').allTextContents();
  expect(orderAfterAnswering).toEqual(orderBeforeAnswering);
  expect(await questions.locator('.assessment-option input:checked').count()).toBe(10);
  await page.getByRole('button', { name: /Kirim jawaban/ }).click();
  await expect(page.locator('.assessment-result-score strong')).toHaveText('90%');
  await expect(page.locator('.assessment-result')).toBeFocused();
  await expect(page.locator('.assessment-explanation.correct')).toHaveCount(9);
  await expect(page.locator('.assessment-explanation.wrong')).toHaveCount(1);

  const afterFull = await page.evaluate(() => JSON.parse(localStorage.getItem('ruanggo-progress-v1') ?? '{}'));
  expect(afterFull.assessments.fondasi).toMatchObject({
    attempts: 1, bestScore: 90, correct: 9, total: 10, wrongIds: ['f1'],
  });

  await page.getByRole('button', { name: /Ulangi yang salah \(1\)/ }).click();
  await expect(questions).toHaveCount(1);
  await expect(questions.locator('.assessment-question-number')).toHaveText('Soal 1');
  const firstQuestion = fondasi.assessment[0];
  await selectOptionByText(page, 0, firstQuestion.options[firstQuestion.answer]);
  await page.getByRole('button', { name: /Kirim jawaban/ }).click();
  await expect(page.locator('.assessment-result-score strong')).toHaveText('100%');

  const afterPractice = await page.evaluate(() => JSON.parse(localStorage.getItem('ruanggo-progress-v1') ?? '{}'));
  expect(afterPractice.assessments.fondasi).toMatchObject({
    attempts: 1, bestScore: 90, wrongIds: [],
  });

  await page.goto('/asesmen/data?review=due');
  await expect(page.locator('.assessment-empty h1')).toHaveText('Tidak ada soal yang jatuh tempo.');
  await expect(page.locator('.assessment-question')).toHaveCount(0);
});

test('review jatuh tempo menampilkan soal dan tautan dari hub', async ({ page }) => {
  await page.addInitScript(() => {
    const today = new Date();
    const key = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    localStorage.setItem('ruanggo-progress-v1', JSON.stringify({
      completed: [],
      bookmarks: [],
      lastLesson: 'hello-go',
      streak: 1,
      lastVisit: key,
      minutes: 0,
      quizAnswers: {},
      assessments: {},
      projectChecks: {},
      reviewSchedule: {
        f1: { interval: 1, due: key, lastReviewed: key, correctStreak: 1 },
        f2: { interval: 3, due: key, lastReviewed: key, correctStreak: 2 },
      },
    }));
  });

  await page.goto('/asesmen');
  await expect(page.locator('.assessment-due')).toContainText('2 soal menunggu diulang hari ini');
  await expect(page.locator('.assessment-due-links')).toContainText('Fondasi yang kokoh (2)');

  await page.goto('/asesmen/fondasi?review=due');
  await expect(page.locator('.assessment-question')).toHaveCount(2);
  await expect(page.locator('.assessment-test-meta')).toContainText('2 soal');
  await expect(page.locator('.assessment-test-meta')).toContainText('review jatuh tempo');
});
