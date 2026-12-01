import { expect, test } from '@playwright/test';
import { PAGES } from './site';

// Search engines and visitors without JavaScript get complete pages.
test.use({ javaScriptEnabled: false });

test.describe('without JavaScript', () => {
  for (const path of PAGES) {
    test(`${path} is readable and linked`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).not.toBeEmpty();
      await expect(page.locator('header nav').first().getByRole('link', { name: 'Services' })).toHaveCount(1);
      await expect(page.locator('footer')).toContainText('Privacy and your request');
      // Text, not an empty shell waiting for a script.
      expect((await page.locator('main').innerText()).length).toBeGreaterThan(200);
    });
  }

  test('the request page offers the phone and email instead of a form that cannot work', async ({ page }) => {
    await page.goto('/quote/');
    await expect(page.getByText('The request form needs JavaScript')).toBeVisible();
    await expect(page.getByRole('link', { name: /phone \(020 7946 0318\)/ })).toBeVisible();
    await expect(page.getByText('Loading the form…')).toBeHidden();
  });

  test('a service page carries its description, how it is priced and what is included', async ({ page }) => {
    await page.goto('/services/on-the-day/');
    await expect(page.getByRole('heading', { level: 1, name: 'On-the-day coordination' })).toBeVisible();
    await expect(page.getByText('A fixed fee, set out in a written proposal').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Included' })).toBeVisible();
    await expect(page.getByText('Set-up, the day itself and pack-down')).toBeVisible();
  });

  test('the Running Order is still a readable cue sheet, with a plain link for each kind of help', async ({ page }) => {
    await page.goto('/');
    const ro = page.locator('#running-order');
    await expect(ro.locator('.ro-sheet-name')).toHaveText('A wedding');
    await expect(ro.locator('.ro-cue').first()).toBeVisible();
    expect(await ro.locator('.ro-cue').count()).toBeGreaterThan(5);
    await expect(ro.locator('.ro-switches')).toBeHidden();
    const links = ro.locator('.ro-nojs').getByRole('link');
    await expect(links).toHaveCount(4);
    await expect(links.first()).toHaveAttribute('href', /\/quote\/\?service=full-planning&event=wedding$/);
  });

  test('the programme card links work without JavaScript', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Tonight’s programme' }).getByRole('link', { name: /Last orders/ }).click();
    await expect(page).toHaveURL(/#last-orders$/);
  });

  test('a project page shows every photograph of the project, described', async ({ page }) => {
    await page.goto('/projects/silver-and-sugar/');
    const photos = page.locator('img.project-cover, .project-cover img, .gallery img');
    await expect(photos.first()).toBeVisible();
    expect(await photos.count()).toBeGreaterThanOrEqual(1);
    for (const alt of await photos.evaluateAll((els) => els.map((e) => e.getAttribute('alt')))) expect(alt, 'every photograph is described').toBeTruthy();
  });

  test('the menu opens without JavaScript on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    await page.locator('.nav-narrow summary').click();
    await expect(page.locator('.nav-narrow').getByRole('link', { name: 'Contact' })).toBeVisible();
  });
});
