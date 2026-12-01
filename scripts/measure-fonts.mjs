#!/usr/bin/env node
// Measures the `size-adjust` of each metric-matched fallback face in
// src/styles/index.css: the width of sample text in the web font divided by
// its width in the local fallback at the same size. Run against a served
// build (it loads the site's own fonts):
//
//   npm run build:demo && node scripts/serve.mjs dist --port 4198 &
//   node scripts/measure-fonts.mjs [http://127.0.0.1:4198/]
//
// Needs Playwright's Chromium. Copy the percentages into the @font-face rules.
import { chromium } from '@playwright/test';

const url = process.argv[2] ?? 'http://127.0.0.1:4198/';
const HEADLINES = ['Every good evening has a running order.', 'We plan the evening, then we run it.', 'The running order', 'The menu', 'Tell us about the evening you have in mind.', '16:00 17:30 18:30 19:30 21:00 22:30 23:30 00:00'];
const TEXT = [
  'Weddings, celebrations, dinners and company evenings across London — planned from the first idea, designed down to the candles, and run to the minute on the night, so the hosts can be guests.',
  'Plan an event See a running order Services Events About Areas Contact',
];
const CASES = [
  { use: 'display (Libre Caslon Display 400)', family: "'Libre Caslon Display'", weight: 400, fallback: 'Georgia', fallbackWeight: 400, samples: HEADLINES },
  { use: 'text (Gantari 400)', family: "'Gantari Variable'", weight: 400, fallback: 'Arial', fallbackWeight: 400, samples: TEXT },
  { use: 'text bold (Gantari 650)', family: "'Gantari Variable'", weight: 650, fallback: 'Arial', fallbackWeight: 700, samples: TEXT },
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const results = await page.evaluate(async (CASES) => {
  const measure = (family, weight, text) => {
    const span = document.createElement('span');
    span.textContent = text;
    Object.assign(span.style, { position: 'absolute', whiteSpace: 'nowrap', fontFamily: family, fontWeight: String(weight), fontSize: '100px' });
    document.body.append(span);
    const w = span.getBoundingClientRect().width;
    span.remove();
    return w;
  };
  const out = [];
  for (const c of CASES) {
    await document.fonts.load(`${c.weight} 100px ${c.family}`);
    let web = 0;
    let local = 0;
    for (const t of c.samples) {
      web += measure(c.family, c.weight, t);
      local += measure(c.fallback, c.fallbackWeight, t);
    }
    out.push({ use: c.use, fallback: c.fallback, sizeAdjust: `${((web / local) * 100).toFixed(1)}%` });
  }
  return out;
}, CASES);
console.table(results);
await browser.close();
