// The Running Order — the signature (DESIGN.md): an occasion's evening as a
// cue sheet; the kind of help decides which cues the planner carries.
import { expect, test, type Page } from '@playwright/test';
import { collectErrors } from './site';

const sheet = (page: Page) => page.locator('#running-order');
const count = (page: Page) => sheet(page).locator('.ro-count-n');
/** One cue by its title (a note may mention another cue's words). */
const cue = (page: Page, title: string) => sheet(page).locator('.ro-cue').filter({ has: page.locator('.ro-cue-title', { hasText: new RegExp(`^${title}$`) }) });

test('the wedding with full planning is shown first, with what stays yours marked as yours', async ({ page }) => {
  test.skip(!!process.env.HALFPAST_URL, 'a live site’s cues are the owner’s');
  await page.goto('/');
  const ro = sheet(page);
  await expect(ro.getByRole('heading', { level: 2, name: 'The running order' })).toBeVisible();
  await expect(ro.locator('.ro-sheet-name')).toHaveText('A wedding');
  await expect(ro.locator('.ro-sheet-scope')).toHaveText('Full planning');
  await expect(ro.getByRole('heading', { level: 3, name: 'Before the day' })).toBeVisible();
  await expect(ro.getByRole('heading', { level: 3, name: 'On the day' })).toBeVisible();
  await expect(count(page)).toHaveText('12');
  await expect(ro.locator('.ro-count-of')).toContainText('of 13 cues carried by Halfpast');
  const guests = cue(page, 'The guest list');
  await expect(guests).toHaveClass(/ro-cue--yours/);
  await expect(guests.locator('.ro-who-label')).toHaveText('Yours');
});

test('switching the kind of help re-marks the cues, counts them and says when the planner comes in', async ({ page }) => {
  test.skip(!!process.env.HALFPAST_URL, 'a live site’s cues are the owner’s');
  const errors = collectErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  const ro = sheet(page);
  await ro.getByRole('radio', { name: 'On the day' }).check();
  await expect(ro.locator('.ro-sheet-scope')).toHaveText('On-the-day coordination');
  await expect(count(page)).toHaveText('9');
  await expect(ro.locator('.ro-join')).toContainText('About six weeks before');
  await expect(cue(page, 'The venue and the date')).toHaveClass(/ro-cue--yours/);
  await expect(cue(page, 'The handover and the running order')).toHaveClass(/ro-cue--ours/);
  await ro.getByRole('radio', { name: 'Design and styling' }).check();
  await expect(count(page)).toHaveText('3');
  await ro.getByRole('radio', { name: 'A company evening' }).check();
  await expect(ro.locator('.ro-sheet-name')).toHaveText('A company evening');
  await expect(ro.locator('.ro-cue').first()).toContainText('The brief, the budget and the venue');
  expect(errors).toEqual([]);
});

test('its button opens the request with the kind of help and the occasion already chosen', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const ro = sheet(page);
  await ro.getByRole('radio', { name: 'Partial planning' }).check();
  const occasions = ro.getByRole('group', { name: 'The occasion' }).getByRole('radio');
  if ((await occasions.count()) > 1) await occasions.nth(1).check();
  const ask = ro.getByRole('link', { name: /^Ask about partial planning for/ });
  await expect(ask).toHaveAttribute('href', /\/quote\/\?service=partial-planning&event=[a-z-]+$/);
  await ask.click();
  await expect(page.getByRole('heading', { level: 2, name: /The occasion/ })).toBeVisible();
  await expect(page.getByRole('radio', { name: /Partial planning/ })).toBeChecked();
  const event = new URL(page.url()).searchParams.get('event');
  const labels: Record<string, string> = { wedding: 'A wedding or civil partnership', celebration: 'A birthday, anniversary or milestone party', dinner: 'A private dinner or supper party', 'company-party': 'A company party or celebration', launch: 'A launch, press or brand event' };
  await expect(page.getByRole('radio', { name: labels[event!]! })).toBeChecked();
});

test('the switches are radio buttons: arrow keys move between occasions', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const ro = sheet(page);
  const first = ro.getByRole('group', { name: 'The occasion' }).getByRole('radio').first();
  await first.focus();
  await page.keyboard.press('ArrowRight');
  const second = ro.getByRole('group', { name: 'The occasion' }).getByRole('radio').nth(1);
  await expect(second).toBeFocused();
  await expect(second).toBeChecked();
  const outline = await second.evaluate((el) => getComputedStyle(el.nextElementSibling!).outlineStyle);
  expect(outline).not.toBe('none');
});

test('a service page opens the Running Order at its own kind of help', async ({ page }) => {
  await page.goto('/services/on-the-day/');
  await expect(sheet(page).getByRole('radio', { name: 'On the day' })).toBeChecked();
  await expect(sheet(page).locator('.ro-sheet-scope')).toHaveText(/On-the-day coordination/);
  await page.goto('/services/venue-search/');
  await expect(sheet(page)).toHaveCount(0);
});

test('the owner changes who carries a cue in the dashboard, and the website shows it once published', async ({ page }) => {
  test.skip(!!process.env.HALFPAST_URL, 'uses the demo dashboard');
  test.setTimeout(120_000);
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.getByRole('button', { name: 'Sign out' }).first().waitFor();
  await page.goto('/admin/#/website', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'The Running Order' }).or(page.getByRole('link', { name: 'The Running Order' })).or(page.getByRole('tab', { name: 'The Running Order' })).first().click();
  // The wedding's second cue is "The guest list" — the host's by default. The owner takes it on in full planning.
  const guestList = page.getByRole('listitem', { name: 'Cue 2' }).first();
  await expect(guestList.getByRole('textbox', { name: 'What happens' })).toHaveValue('The guest list');
  const toggle = guestList.getByRole('switch', { name: 'We carry it — full planning' });
  await expect(toggle).not.toBeChecked();
  await toggle.click();
  await expect(toggle).toBeChecked();
  await page.getByRole('button', { name: 'Publish' }).first().click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Publish', exact: true }).click();
  await expect(page.getByText('Your website shows the new content.').first()).toBeVisible();
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(count(page)).toHaveText('13');
  await expect(cue(page, 'The guest list')).toHaveClass(/ro-cue--ours/);
});
