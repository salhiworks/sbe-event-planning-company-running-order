import { expect, test, type Page } from '@playwright/test';
import { collectErrors, sessionToCheck, stepHeading } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await expect(stepHeading(page, /The occasion/)).toBeVisible();
}

/** A date about eight months from today, as the date input wants it. */
function laterDate(): { value: string; year: string } {
  const d = new Date();
  d.setUTCMonth(d.getUTCMonth() + 8);
  return { value: d.toISOString().slice(0, 10), year: String(d.getUTCFullYear()) };
}

test('full planning for a wedding, from the first step to a receipt that says the date is not a booking', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The occasion' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /Full planning/ }).check();
  await page.getByRole('radio', { name: 'A wedding or civil partnership' }).check();
  await page.getByRole('radio', { name: '50 to 100' }).check();
  await page.getByRole('checkbox', { name: 'A ceremony' }).check();
  await page.getByRole('checkbox', { name: 'Music and dancing' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(stepHeading(page, /The date/)).toBeFocused();
  await expect(page.locator('.date-note')).toContainText('A preferred date is not a booking.');
  await page.getByRole('radio', { name: 'Six months to a year away' }).check();
  const date = laterDate();
  await page.getByLabel(/A preferred date/).fill(date.value);
  await page.getByRole('radio', { name: 'Any time that month' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(stepHeading(page, /The place/)).toBeFocused();
  await page.getByLabel(/Where will it be/).fill('Greenwich');
  await page.getByRole('radio', { name: 'A shortlist — nothing booked yet' }).check();
  await page.getByRole('textbox', { name: /The venue, if it is booked/ }).fill('Two places by the river');
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(stepHeading(page, /Your part and ours/)).toBeFocused();
  await page.getByRole('radio', { name: '£25,000 to £50,000' }).check();
  await page.getByLabel(/Anything else you would like us to know/).fill('A long table if the room allows it.');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@halfpast-visitor.example');
  await page.getByRole('radio', { name: 'Email', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(stepHeading(page, /Check and send/)).toBeVisible();
  const review = page.locator('.review');
  for (const words of ['Full planning', 'A wedding or civil partnership', '50 to 100', 'A ceremony, Music and dancing', 'Six months to a year away', date.year, 'Any time that month', 'Greenwich', 'A shortlist — nothing booked yet', '£25,000 to £50,000']) await expect(review).toContainText(words);
  await expect(page.getByText('This asks for a proposal — it is not a booking.')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  if (process.env.HALFPAST_URL) await expect(receipt).toContainText('Request received');
  else {
    await expect(receipt).toContainText('Demo request recorded');
    await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  }
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Your preferred date');
  await expect(receipt).toContainText(date.year);
  await expect(receipt).toContainText('Your preferred date is not a booking.');
  await expect(receipt).toContainText('Nothing is booked unless you accept the proposal.');
  await page.getByRole('button', { name: 'Start another request' }).click();
  await expect(stepHeading(page, /The occasion/)).toBeVisible();
  expect(errors).toEqual([]);
});

test('without a date, the receipt still says nothing is booked', async ({ page }) => {
  await sessionToCheck(page);
  await page.getByRole('button', { name: 'Send request' }).click();
  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  await expect(receipt).not.toContainText('Your preferred date');
  await expect(receipt).toContainText('Nothing is booked yet.');
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /Full planning/ })).toBeFocused();
  await page.getByRole('radio', { name: /Design and styling/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText(/Choose/);
  await expect(page.getByRole('group', { name: 'What is the occasion?' })).toHaveAttribute('aria-describedby', /error/);
});

test('the questions follow the kind of help: a venue search asks what kind of place, not where the venue is', async ({ page }) => {
  await openForm(page, '?service=venue-search');
  await page.getByRole('radio', { name: 'A launch, press or brand event' }).check();
  await page.getByRole('radio', { name: '100 to 150' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: 'Three to six months away' }).check();
  await page.getByRole('radio', { name: 'Wide open — help us choose' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(stepHeading(page, /The place/)).toBeVisible();
  await expect(page.getByRole('group', { name: /What kind of place/ })).toBeVisible();
  await expect(page.getByRole('group', { name: 'Where are you with a venue?' })).toHaveCount(0);
});

test('the form asks what a planner needs — never payment details, guests’ details or a street address', async ({ page }) => {
  await openForm(page, '?service=on-the-day');
  await expect(page.locator('input[autocomplete="street-address"]')).toHaveCount(0);
  await expect(page.locator('input[autocomplete^="cc-"]')).toHaveCount(0);
  const words = (await page.locator('form').innerText()).toLowerCase();
  for (const never of ['card number', 'sort code', 'account number', 'deposit', 'pay now', 'book now', 'available', 'guaranteed']) expect(words, never).not.toContain(never);
  await expect(page.getByText('Please don’t include payment details or your guests’ names and details.')).toBeAttached();
});

test('the Running Order’s occasion is filled in once, only with an option the form offers', async ({ page }) => {
  await openForm(page, '?service=design-styling&event=launch');
  await expect(page.getByRole('radio', { name: /Design and styling/ })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'A launch, press or brand event' })).toBeChecked();
  await openForm(page, '?service=design-styling&event=not-an-option');
  await expect(page.getByRole('group', { name: 'What is the occasion?' }).getByRole('radio', { checked: true })).toHaveCount(0);
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await sessionToCheck(page);
  await page.getByRole('button', { name: /Change\s*your details/ }).click();
  await page.getByRole('textbox', { name: /^Email/ }).fill('');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call', exact: true }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@halfpast-visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('020 7946 0999');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(stepHeading(page, /Check and send/)).toBeVisible();
  await page.getByRole('button', { name: /Change\s*the occasion/ }).click();
  await expect(stepHeading(page, /The occasion/)).toBeFocused();
});

test('the done steps can be revisited from the strip of cues', async ({ page }) => {
  await sessionToCheck(page);
  await page.getByRole('button', { name: /The place.*change/ }).click();
  await expect(stepHeading(page, /The place/)).toBeFocused();
  await expect(page.getByLabel(/Where will it be/)).toHaveValue('Islington');
});

test('while the business pauses requests, the form gives way to the phone and email', async ({ page }) => {
  test.skip(!!process.env.HALFPAST_URL, 'uses the demo dashboard');
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online requests are paused' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: '020 7946 0318' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
