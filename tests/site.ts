// Shared by the tests: the website's addresses and small helpers.
import { expect, type Page } from '@playwright/test';

export const PAGES = [
  '/',
  '/services/',
  '/services/full-planning/',
  '/services/partial-planning/',
  '/services/on-the-day/',
  '/services/design-styling/',
  '/services/venue-search/',
  '/services/planning-session/',
  '/projects/',
  '/projects/a-dance-floor-under-a-ceiling-of-lights/',
  '/projects/a-long-table-on-the-lawn/',
  '/projects/ranunculus-and-persimmons/',
  '/projects/flowers-overhead/',
  '/projects/calla-lilies-under-the-arches/',
  '/projects/silver-and-sugar/',
  '/projects/a-ceremony-under-the-trees/',
  '/projects/a-supper-against-white-brick/',
  '/about/',
  '/areas/',
  '/contact/',
  '/quote/',
  '/privacy/',
];
export const WIDTHS = [1440, 1280, 768, 390, 320];

/** Errors React or the page reports (a hydration mismatch shows here). */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/Failed to load resource: the server responded with a status of 404/.test(m.text())) errors.push(m.text());
  });
  return errors;
}

/** How far the page scrolls sideways (0 = it fits). */
export const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/**
 * A plain, single-colour PNG — a synthetic test image, never a photograph. The
 * before/after test uploads two of these as an owner would upload a real pair
 * (the bundled demo has no before/after: no genuine matching stock pair exists).
 */
export async function solidPng(width: number, height: number, [r, g, b]: [number, number, number]): Promise<Buffer> {
  const zlib = await import('node:zlib');
  const row = Buffer.alloc(1 + width * 3);
  for (let x = 0; x < width; x++) row.set([r, g, b], 1 + x * 3);
  const raw = Buffer.concat(Array.from({ length: height }, () => row));
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (buf: Buffer) => { let c = 0xffffffff; for (const byte of buf) c = crcTable[(c ^ byte) & 0xff]! ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type: string, data: Buffer) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

/** The step headings of the form (each step waits for its own heading before acting). */
export const stepHeading = (page: Page, name: RegExp) => page.getByRole('heading', { level: 2, name });

/** The request form for a planning session, filled in up to its last step ("Check and send"): the shortest way through. */
export async function sessionToCheck(page: Page, { area = 'Islington', name = 'Rowan Example', email = 'rowan@halfpast-visitor.example' } = {}) {
  await page.goto('/quote/?service=planning-session', { waitUntil: 'networkidle' });
  await expect(page.getByRole('radio', { name: /A planning session/ })).toBeChecked();
  await page.getByRole('radio', { name: 'A private dinner or supper party' }).check();
  await page.getByRole('radio', { name: 'Up to 20' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(stepHeading(page, /The date/)).toBeVisible();
  await page.getByRole('radio', { name: 'In the next three months' }).check();
  await page.getByRole('radio', { name: 'A week or two either way' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(stepHeading(page, /The place/)).toBeVisible();
  await page.getByLabel(/Where will it be/).fill(area);
  await page.getByRole('radio', { name: 'Booked', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(stepHeading(page, /Your part and ours/)).toBeVisible();
  await page.getByRole('checkbox', { name: 'The budget and where it goes' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(stepHeading(page, /^(Step 5 of 6: )?You$/)).toBeVisible();
  await page.getByLabel('Your name').fill(name);
  await page.getByRole('textbox', { name: /^Email/ }).fill(email);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(stepHeading(page, /Check and send/)).toBeVisible();
}
