// The demo: a complete fictional Halfpast, run entirely in the browser by the
// engine's Demo Engine (`npm run dev:demo`, `npm run build:demo`). It makes no
// Supabase or Resend request and is never indexed. Everything here is
// invented: the business, its contact details (a reserved .example domain and
// an Ofcom drama-range London number) and the requests. The examples are
// EXAMPLES of how Halfpast presents its work, illustrated with real stock
// photographs (Pexels, PHOTOS.md): each describes only what its photograph
// shows — no client, venue, supplier, date or outcome is claimed. No prices
// are set: fees are the owner's to choose (CUSTOMIZE.md).
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';
/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
});
const EXAMPLE = 'An example of how an event is presented here, illustrated with a stock photograph (credited in the starter). The notes describe what the photograph shows and how this kind of work is usually done — not a real client, venue or event.';

export const demo: DemoOptions = {
  niche,
  storageKey: 'halfpast-demo',
  // The demo business's own words (the schema's defaults name no business or town).
  content: {
    'home.eyebrow': 'Event planning and design · London',
    'home.intro': 'Weddings, celebrations, dinners and company evenings across London — planned from the first idea, designed down to the candles, and run to the minute on the night, so the hosts can be guests.',
    'about.intro': 'Halfpast plans, designs and runs weddings, celebrations, private dinners and company evenings across London — and helps people who are planning their own.',
    'areas.intro': 'Most of the events we plan are in central, north and east London, with some along the river and a few out of town. Somewhere else in mind? Ask anyway — we will say straight away whether we can help.',
    'footer.note': 'Events in London, planned from the first idea to the last carriage.',
    'seo.description': 'Halfpast plans and runs events in London: full and partial planning, on-the-day coordination, design and styling, venue search and planning sessions for weddings, celebrations, dinners and company evenings.',
  },
  business: {
    name: 'Halfpast',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'hello@halfpast-events.example',
    phone: '020 7946 0318',
  },
  prices: {
    'full-planning': { startingPriceMinor: null },
    'partial-planning': { startingPriceMinor: null },
    'on-the-day': { startingPriceMinor: null },
    'design-styling': { startingPriceMinor: null },
    'venue-search': { startingPriceMinor: null },
    'planning-session': { startingPriceMinor: null },
  },
  areas: [
    { name: 'Marylebone and Fitzrovia', postcodePrefixes: ['W1'] },
    { name: 'Clerkenwell and Farringdon', postcodePrefixes: ['EC1'] },
    { name: 'Shoreditch and Hackney', postcodePrefixes: ['E2', 'E8'] },
    { name: 'Islington', postcodePrefixes: ['N1'] },
    { name: 'Bankside and Southwark', postcodePrefixes: ['SE1'] },
    { name: 'Chelsea and Kensington', postcodePrefixes: ['SW3', 'W8'] },
    { name: 'Notting Hill', postcodePrefixes: ['W11'] },
    { name: 'Greenwich', postcodePrefixes: ['SE10'] },
    { name: 'Richmond', postcodePrefixes: ['TW9'] },
  ],
  projects: [
    {
      slug: 'a-dance-floor-under-a-ceiling-of-lights',
      title: 'A dance floor under a ceiling of lights',
      summary: 'Example: dinner tables either side of a lit floor, under a draped ceiling of tiny lights.',
      story: `${EXAMPLE}\n\nA room that turns from dinner to dancing needs the floor kept clear and the light ready to change. The photograph shows dark chairs and white flowers either side of a lit dance floor, under a draped ceiling of tiny lights and stage spotlights.`,
      services: ['full-planning', 'on-the-day'],
      featured: true,
      images: [photo('gala-stage')],
    },
    {
      slug: 'a-long-table-on-the-lawn',
      title: 'A long table on the lawn',
      summary: 'Example: one long table laid on the grass, under strung wires, as the light goes.',
      story: `${EXAMPLE}\n\nOne long table seats everyone together and makes a garden feel like a room. The photograph shows a long table with wooden chairs, tall candles and pale flowers set out on a lawn under strung wires, with trees behind.`,
      services: ['full-planning', 'design-styling'],
      featured: true,
      images: [photo('lawn-table')],
    },
    {
      slug: 'ranunculus-and-persimmons',
      title: 'Ranunculus and persimmons',
      summary: 'Example: orange flowers in sculpted vases, fruit and candles down a wooden table.',
      story: `${EXAMPLE}\n\nA table dressed with what is in season rather than with a theme. The photograph shows orange ranunculus in sculpted white vases, persimmons, coupes and a cake on a candlelit wooden table.`,
      services: ['design-styling'],
      featured: true,
      images: [photo('ranunculus')],
    },
    {
      slug: 'flowers-overhead',
      title: 'Flowers overhead',
      summary: 'Example: a hanging ring of greenery above a table of red and pink flowers.',
      story: `${EXAMPLE}\n\nAn installation is drawn, rigged and lit like a piece of the room, not added to it. The photograph shows a hanging ring of greenery and pink flowers above a mirrored table of red and pink flowers, in a dark room with lit brick walls.`,
      services: ['design-styling'],
      images: [photo('flower-installation')],
    },
    {
      slug: 'calla-lilies-under-the-arches',
      title: 'Calla lilies under the arches',
      summary: 'Example: white lilies and tea lights on a long table in an arched hall.',
      story: `${EXAMPLE}\n\nSimple flowers, a lot of glass and low light let an old room do the talking. The photograph shows white calla lilies and tea lights among wine glasses, under the arches of a warmly lit hall.`,
      services: ['partial-planning'],
      images: [photo('calla-lilies')],
    },
    {
      slug: 'silver-and-sugar',
      title: 'Silver and sugar',
      summary: 'Example: candelabras and tall candles above a dessert table.',
      story: `${EXAMPLE}\n\nA dessert table late in the evening, lit like the rest of the room. The photograph shows silver candelabras with tall white candles above cakes, chocolates and raspberry tarts in a dark room.`,
      services: ['design-styling', 'on-the-day'],
      images: [photo('candelabra')],
    },
    {
      slug: 'a-ceremony-under-the-trees',
      title: 'A ceremony under the trees',
      summary: 'Example: white chairs either side of an aisle, facing a wooden arch.',
      story: `${EXAMPLE}\n\nAn outdoor ceremony needs a plan for the weather as much as for the aisle. The photograph shows rows of white folding chairs on a lawn either side of an aisle, facing a wooden arch with sunflowers under trees.`,
      services: ['on-the-day'],
      images: [photo('ceremony-chairs')],
    },
    {
      slug: 'a-supper-against-white-brick',
      title: 'A supper against white brick',
      summary: 'Example: two tall candles and stone vases on a quiet, dark table.',
      story: `${EXAMPLE}\n\nA small dinner needs very little: a good table, low light and a kitchen that knows its timings. The photograph shows two tall lit candles, stone vases with dried grasses, dark plates and glasses against a whitewashed brick wall.`,
      services: ['planning-session', 'design-styling'],
      images: [photo('supper-candles')],
    },
  ],
  leads: [
    { name: 'Philippa Marchetti', service: 'full-planning', ageHours: 4, status: 'new', area: 'Islington', seen: false, note: 'Wedding, about 90 guests, late summer next year; no venue yet.' },
    { name: 'Tobias Achebe', service: 'on-the-day', ageHours: 29, status: 'contacted', area: 'Greenwich' },
    { name: 'Hester Lindgren', service: 'design-styling', ageHours: 80, status: 'quote_sent', estimatedValueMinor: 380000, area: 'Clerkenwell and Farringdon' },
    { name: 'Marguerite Osei', service: 'venue-search', ageHours: 170, status: 'won', estimatedValueMinor: 150000, area: 'Marylebone and Fitzrovia' },
  ],
  owner: { email: 'owner@halfpast-events.example', password: 'halfpast-demo' },
};

export default demo;
