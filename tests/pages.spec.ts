import { expect, test } from '@playwright/test';
import { collectErrors, solidPng, PAGES, sideways, WIDTHS } from './site';

test.describe('every page', () => {
  for (const path of PAGES) {
    test(`${path} — one h1, no errors, every image described, nothing sideways`, async ({ page }) => {
      const errors = collectErrors(page);
      const response = await page.goto(path, { waitUntil: 'networkidle' });
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('main')).toBeVisible();
      // Every image has an alternative text attribute (empty only when a link or caption already names it).
      expect(await page.locator('img:not([alt])').count()).toBe(0);
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        expect(await sideways(page), `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
      expect(errors).toEqual([]);
    });
  }
});

test('a built page is drawn once: when nothing changed since the build, its live refresh changes nothing', async ({ page }) => {
  test.skip(!!process.env.HALFPAST_URL, 'a live build may have been published to since its last build');
  for (const path of ['/', '/projects/silver-and-sugar/', '/services/on-the-day/', '/quote/']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-live-data', 'unchanged');
  }
});

test('an unknown address answers 404 with a "Page not found" page and the way back', async ({ page }) => {
  const errors = collectErrors(page);
  const response = await page.goto('/no-such-page/', { waitUntil: 'networkidle' });
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Home' }).first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('deep links: every page answers at its own address, and an address without its final slash is sent to it', async ({ request }) => {
  for (const path of ['/services/full-planning/', '/projects/', '/about/', '/quote/', '/admin/']) expect((await request.get(path)).status(), path).toBe(200);
  for (const path of ['/services', '/services/on-the-day', '/projects/silver-and-sugar', '/quote', '/admin']) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(301);
    expect(new URL(response.headers()['location']!, 'http://x').pathname, path).toBe(path + '/');
  }
});

test('the header menu works on a phone, and the current page is marked', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/about/');
  const menu = page.locator('.nav-narrow summary');
  await expect(menu).toBeVisible();
  await menu.click();
  const about = page.locator('.nav-narrow').getByRole('link', { name: 'About' });
  await expect(about).toHaveAttribute('aria-current', 'page');
  await page.locator('.nav-narrow').getByRole('link', { name: 'Services' }).click();
  await expect(page).toHaveURL(/\/services\/$/);
});

test('the programme card is the home page’s own running order: each cue leads to its section', async ({ page }) => {
  await page.goto('/');
  const programme = page.getByRole('navigation', { name: 'Tonight’s programme' });
  const cues = programme.getByRole('link');
  await expect(cues).toHaveCount(7);
  for (const anchor of ['arrivals', 'running-order', 'menu', 'after-dark', 'last-orders', 'home-time', 'carriages']) {
    await expect(programme.locator(`a[href="#${anchor}"]`)).toHaveCount(1);
    await expect(page.locator(`#${anchor}`)).toHaveCount(1);
  }
  await programme.getByRole('link', { name: /Dinner is served/ }).click();
  await expect(page).toHaveURL(/#menu$/);
  await expect(page.getByRole('heading', { level: 2, name: 'The menu' })).toBeInViewport();
});

test('the services are set as a dinner menu, each course linked to its page', async ({ page }) => {
  await page.goto('/');
  const menu = page.locator('#menu .menu-courses');
  await expect(menu.locator('.menu-course')).toHaveCount(6);
  await menu.getByRole('link', { name: 'On-the-day coordination' }).click();
  await expect(page).toHaveURL(/\/services\/on-the-day\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'On-the-day coordination' })).toBeVisible();
});

test('the home page says plainly that a preferred date is not a booking and nothing is paid here', async ({ page }) => {
  await page.goto('/');
  const plainly = page.locator('#last-orders .plainly');
  await expect(plainly.getByRole('heading', { name: 'Plainly' })).toBeVisible();
  for (const words of ['A preferred date is not a booking', 'Nothing is paid through this website', 'You choose and sign', 'Licences and permissions']) await expect(plainly).toContainText(words);
});

test('events: filtering by service, and the demonstration label on every example', async ({ page }) => {
  await page.goto('/projects/', { waitUntil: 'networkidle' });
  const tiles = page.locator('.project-tile');
  const all = await tiles.count();
  expect(all).toBeGreaterThan(1);
  // The first service filter (whatever the services are: a live site's differ from the demo's).
  const filters = page.getByRole('group', { name: 'Show events by service' }).getByRole('button');
  await filters.nth(1).click();
  await expect(filters.nth(1)).toHaveAttribute('aria-pressed', 'true');
  const some = await tiles.count();
  expect(some).toBeGreaterThan(0);
  expect(some).toBeLessThanOrEqual(all);
  await expect(page.getByRole('status')).toHaveText(`${some} ${some === 1 ? 'event' : 'events'} shown`);
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(tiles).toHaveCount(all);
  test.skip(!!process.env.HALFPAST_URL, 'a live site labels nothing as a demonstration');
  await expect(page.locator('.project-tile .tag').filter({ hasText: 'Demonstration' })).toHaveCount(all);
  await page.goto('/projects/silver-and-sugar/');
  await expect(page.getByText("Demonstration example — stock photographs, not this business's own work.")).toBeVisible();
});

test('before and after: an owner pairs two photos, and visitors get a slider that works with the keyboard', async ({ page }) => {
  test.skip(!!process.env.HALFPAST_URL, 'uses the demo dashboard');
  // The bundled demo has no before/after (no genuine matching stock pair exists), so the owner adds
  // one in the demo dashboard — with two plain synthetic images, never unrelated photographs.
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/projects');
  await page.getByRole('link', { name: /Flowers overhead/ }).first().click();
  await page.locator('#sbe-photos input[type=file]').setInputFiles([
    { name: 'before.png', mimeType: 'image/png', buffer: await solidPng(640, 427, [168, 150, 132]) },
    { name: 'after.png', mimeType: 'image/png', buffer: await solidPng(640, 427, [75, 28, 39]) },
  ]);
  for (const [n, role] of [[2, 'Before'], [3, 'After']] as const) {
    await page.getByLabel(`Describe photo ${n}`).fill(`Test image ${role.toLowerCase()}`);
    await page.locator('#sbe-photos .sbe-image-card').nth(n - 1).getByLabel('Shows').selectOption({ label: role });
  }
  await page.getByRole('button', { name: 'Save photos' }).click();
  await expect(page.getByText('Photos saved')).toBeVisible();
  await page.goto('/projects/flowers-overhead/', { waitUntil: 'networkidle' });
  const slider = page.getByRole('slider', { name: /Compare before and after/ });
  await expect(slider).toHaveValue('50');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveValue('52');
  await expect(slider).toHaveAttribute('aria-valuetext', '52% before, 48% after');
  const clip = await page.locator('.before-after-before').evaluate((el) => getComputedStyle(el).clipPath);
  expect(clip).toContain('48%');
});

test('the demo is never indexed and says it is a demo on every page', async ({ page, request }) => {
  test.skip(!!process.env.HALFPAST_URL, 'a live build is indexable by design (checked by the live rehearsal)');
  for (const path of ['/', '/services/full-planning/', '/quote/']) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.getByRole('note').first()).toContainText('Demo website');
  }
  expect((await request.get('/sitemap.xml')).status()).toBe(404);
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
});
