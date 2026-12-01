import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { PAGES, stepHeading } from './site';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const scan = async (page: Page) => (await new AxeBuilder({ page }).withTags(TAGS).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(', ')}`);

for (const path of [...PAGES, '/no-such-page/']) {
  test(`axe: ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'networkidle' });
    expect(await scan(page)).toEqual([]);
  });
}

test('axe: the Running Order in each kind of help', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  for (const scope of ['Partial planning', 'On the day', 'Design and styling']) {
    await page.locator('#running-order').getByRole('radio', { name: scope }).check();
    expect(await scan(page), scope).toEqual([]);
  }
});

test('axe: the request form, step by step, with errors showing, and the receipt', async ({ page, browserName }) => {
  test.setTimeout(150_000);
  // Firefox 159 (Playwright's build) crashes the page when the form moves to its next step after axe-core
  // has run on it (Phase 07B: reproduced 4/4; the same steps WITHOUT axe pass in Firefox, and axe on every
  // page passes in Firefox). A test-tool crash, not a visitor-facing one: kept in Chromium and WebKit.
  test.skip(browserName === 'firefox', 'Firefox crashes after axe-core runs mid-form (test tooling, documented in TESTING.md)');
  await page.goto('/quote/?service=on-the-day', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Continue' }).click(); // errors shown
  await expect(page.getByRole('alert')).toBeVisible();
  expect(await scan(page)).toEqual([]);
  await page.getByRole('radio', { name: 'A birthday, anniversary or milestone party' }).check();
  await page.getByRole('radio', { name: '20 to 50' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(stepHeading(page, /The date/)).toBeVisible();
  await page.getByRole('button', { name: 'Continue' }).click(); // errors on this step
  await expect(page.getByRole('alert')).toBeVisible();
  expect(await scan(page)).toEqual([]);
  await page.getByRole('radio', { name: 'In the next three months' }).check();
  await page.getByRole('radio', { name: 'Fixed — it has to be that day' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(stepHeading(page, /The place/)).toBeVisible();
  await page.getByLabel(/Where will it be/).fill('Richmond');
  await page.getByRole('radio', { name: 'Booked', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(stepHeading(page, /Your part and ours/)).toBeVisible();
  expect(await scan(page)).toEqual([]);
  await page.getByRole('checkbox', { name: 'Catering' }).check();
  await page.getByRole('radio', { name: 'Under £10,000' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Alex Example');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('020 7946 0777');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(stepHeading(page, /Check and send/)).toBeVisible();
  expect(await scan(page)).toEqual([]);
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.receipt')).toBeVisible();
  expect(await scan(page)).toEqual([]);
});

test('keyboard: the skip link leads to the content and focus is always visible', async ({ page, browserName }) => {
  // Safari moves focus to links only with Option+Tab (its default setting).
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.keyboard.press(tab);
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press(tab);
    const outline = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return 'none';
      // A visually hidden radio shows its focus on the label beside it.
      const target = el instanceof HTMLInputElement && el.type === 'radio' && el.nextElementSibling ? (el.nextElementSibling as HTMLElement) : el;
      const s = getComputedStyle(target);
      return s.outlineStyle === 'none' || s.outlineWidth === '0px' ? 'none' : s.outlineStyle;
    });
    expect(outline).not.toBe('none');
  }
});

test('reduced motion: no transition runs', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  const duration = await page.locator('.link-arrow').first().evaluate((el) => getComputedStyle(el, '::after').transitionDuration);
  expect(duration).toBe('0s');
  const cue = await page.locator('.ro-cue').first().evaluate((el) => getComputedStyle(el, '::before').transitionDuration);
  expect(cue).toBe('0s');
  await context.close();
});

test('touch targets: links, switches and buttons in the header, form and footer are at least 44 px high', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/', '/quote/', '/projects/silver-and-sugar/', '/services/on-the-day/']) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const small = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('header a, header summary, main button, main .choice, main .link-arrow, main .ro-option span, main .programme-list a, main .ro-ask, footer .footer-base a, .crumbs a')]
        .filter((el) => el.offsetParent !== null)
        .filter((el) => el.getBoundingClientRect().height < 44)
        .map((el) => `${el.tagName.toLowerCase()}.${el.className}: ${Math.round(el.getBoundingClientRect().height)}px "${el.textContent?.trim().slice(0, 30)}"`),
    );
    expect(small, path).toEqual([]);
  }
});
