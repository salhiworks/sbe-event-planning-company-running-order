#!/usr/bin/env node
// Visual review (PRODUCTION-WORKFLOW §8): every page type at 1440, 1280, 768,
// 390 and 320 px, the request form step by step, the receipt and the demo
// dashboard, as compressed JPEGs. Against a served demo build:
//   npm run build:demo && node scripts/serve.mjs dist --port 4198 &
//   node scripts/screens.mjs <out-dir> [http://127.0.0.1:4198] [--admin-only]
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const out = path.resolve(args[0] ?? 'screens');
const base = args[1] ?? 'http://127.0.0.1:4198';
fs.mkdirSync(out, { recursive: true });
const WIDTHS = [1440, 1280, 768, 390, 320];
const PAGES = {
  home: '/',
  services: '/services/',
  service: '/services/on-the-day/',
  projects: '/projects/',
  project: '/projects/silver-and-sugar/',
  about: '/about/',
  areas: '/areas/',
  contact: '/contact/',
  privacy: '/privacy/',
  notfound: '/no-such-page/',
};
const sharp = (await import('sharp')).default;
const save = async (page, name, full = true) => {
  const buf = await page.screenshot({ fullPage: full, type: 'png', timeout: 180_000 });
  const meta = await sharp(buf).metadata();
  const w = Math.min(meta.width, 900);
  await sharp(buf).resize({ width: w }).jpeg({ quality: 58, mozjpeg: true }).toFile(path.join(out, `${name}.jpg`));
};
/** A date about eight months ahead, as the date input wants it. */
const later = () => {
  const d = new Date();
  d.setUTCMonth(d.getUTCMonth() + 8);
  return d.toISOString().slice(0, 10);
};
const browser = await chromium.launch();
const adminOnly = process.argv.includes('--admin-only');
for (const width of adminOnly ? [] : WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.setDefaultTimeout(180_000);
  for (const [name, url] of Object.entries(PAGES)) {
    await page.goto(base + url, { waitUntil: 'load', timeout: 180_000 });
    // Load the lazy photographs before a full-page capture.
    await page.evaluate(async () => {
      for (const img of document.querySelectorAll('img')) img.loading = 'eager';
      await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
    });
    // Scroll through once so every photograph is decoded before the full-page capture.
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    // …and decoded: a full-page capture on a busy machine otherwise paints some of them empty.
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
    await page.waitForTimeout(600);
    await save(page, `${name}-${width}`);
  }
  // The Running Order switched to on-the-day coordination for a company evening.
  await page.goto(base + '/', { waitUntil: 'load' });
  const ro = page.locator('#running-order');
  await ro.getByRole('radio', { name: 'On the day' }).check();
  await ro.getByRole('radio', { name: 'A company evening' }).check();
  await ro.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const shot = await ro.screenshot();
  await sharp(shot).resize({ width: Math.min(width, 900) }).jpeg({ quality: 62, mozjpeg: true }).toFile(path.join(out, `running-order-day-company-${width}.jpg`));
  // The form, step by step (from the Running Order's link: on-the-day coordination for a wedding).
  const step = (name) => page.getByRole('heading', { level: 2, name }).waitFor();
  await page.goto(base + '/quote/?service=on-the-day&event=wedding', { waitUntil: 'load', timeout: 180_000 });
  await step(/The occasion/);
  await page.getByRole('radio', { name: '100 to 150' }).check();
  await save(page, `quote-1-occasion-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await step(/The date/);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('alert').waitFor();
  await save(page, `quote-2-date-error-${width}`);
  await page.getByRole('radio', { name: 'Six months to a year away' }).check();
  await page.getByLabel(/A preferred date/).fill(later());
  await page.getByRole('radio', { name: 'A week or two either way' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await step(/The place/);
  await page.getByLabel(/Where will it be/).fill('Greenwich');
  await page.getByRole('radio', { name: 'Booked', exact: true }).check();
  await save(page, `quote-3-place-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await step(/Your part and ours/);
  await page.getByRole('checkbox', { name: 'Catering' }).check();
  await page.getByRole('checkbox', { name: 'Flowers' }).check();
  await page.getByRole('radio', { name: '£25,000 to £50,000' }).check();
  await save(page, `quote-4-part-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@halfpast-visitor.example');
  await save(page, `quote-5-you-${width}`);
  await page.getByRole('button', { name: 'Continue' }).click();
  await step(/Check and send/);
  await save(page, `quote-6-check-${width}`);
  await page.getByRole('button', { name: 'Send request' }).click();
  await page.locator('.receipt').waitFor();
  await save(page, `quote-7-receipt-${width}`);
  await page.close();
}
// The demo dashboard (the engine's), signed in.
for (const width of [1440, 390]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(180_000);
  await page.goto(base + '/admin/', { waitUntil: 'networkidle', timeout: 180_000 });
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.getByRole('button', { name: 'Sign out' }).first().waitFor({ timeout: 180_000 });
  await page.setViewportSize({ width, height: 900 });
  await page.waitForTimeout(1500);
  await save(page, `admin-leads-${width}`, false);
  await page.goto(base + '/admin/#/website', { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  await save(page, `admin-website-${width}`, false);
  await page.close();
}
await browser.close();
console.log(`screens in ${out}`);
