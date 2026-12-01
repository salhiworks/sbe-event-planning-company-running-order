# Halfpast — design

Halfpast (London) is a **fictional** event planning company: the brand, its
contact details and its example events are demonstration content. This file
explains the business the website is built for, the idea, and the system.
Concepts explored before it: `concepts/event-planning-company-running-order/`
in the collection.

## The business

**What an event planner sells.** Time and judgement, packaged as kinds of
help rather than as events:

- **Full planning** — from the first idea to the last guest: the venue
  search, the suppliers (caterer, florist, music, photography, hire), the
  budget and how it is spent, the look of the room, the guest logistics and
  the running order of the day, which the planner then runs.
- **Partial planning** — for hosts who have made a start (usually a venue and
  a few suppliers): the planner reads what exists, finds what is missing,
  pulls one plan together and runs the day.
- **On-the-day coordination** — the host plans it; the planner takes over
  about six weeks before (a handover of plans and contracts, every supplier
  confirmed and briefed, a venue visit, the running order written) and runs
  set-up, the day and pack-down. It is the most misunderstood service: it is
  not "a little planning", and it does not start on the day.
- **Design and styling** — the look and feel: an idea and a moodboard,
  flowers and installations with the florist, tables (linen, tableware,
  glass, candles), lighting and printed details, sourced or hired and set up.
- **Venue search** — a short list that fits the numbers, the date and the
  feeling, what each place allows (catering, music, finishing times), visits;
  the host decides and signs.
- **A planning session** — a paid consultation for people planning their own
  event: questions answered and a written note of what to decide when.

**How a customer asks.** Almost always with a feeling and four facts: the
occasion, roughly how many, roughly when, and whether there is a venue —
then the budget, if they are asked kindly. Planners reply with a first
conversation and a **written proposal** (what, when, and the fee). Nothing is
booked until the proposal is accepted and a contract signed; venues hold
dates only against their own contracts. So:

- the **guest count** is asked in bands (it changes the shape of the day more
  than anything else) — never an exact count;
- the **date** is a *preferred* date with **how flexible it is**, plus a
  rough timeframe (lead time decides which help is possible: full planning
  starts months ahead, on-the-day coordination about six weeks before), and
  the form, the receipt and the home page all say **a preferred date is not a
  booking**;
- the **venue status** (booked, shortlist, own place, not started) decides
  whether a venue search is part of the job;
- the **budget band** is for the whole event, not the fee — said in the
  question — with "Not sure yet — we would like guidance";
- the **kind of help** is the service chosen on the first step; each kind
  adds its own questions (where you are up to; who is booked; which parts of
  the look; what kind of place; what to talk through).

**What the form never asks.** Payment details or deposits (no payment is ever
taken on the website), ID, a street address, or the names and details of
guests. There is no appointment scheduling and no availability calendar: a
planner cannot promise a date from a form.

**Honest general notes** (home page "Plainly" and the FAQ): a preferred date
is not a booking; nothing is paid through the website; the host chooses and
signs every supplier and venue contract; some venues need a temporary licence
for alcohol or music and some ceremonies have legal rules of their own, which
the venue, the licence holder or the registrar arranges. No invented venues,
suppliers, clients, press, memberships, awards, reviews or years in business;
insurance only as "ask us for the details of our cover in writing"
(CUSTOMIZE.md).

## The idea: one evening

Every event a planner runs ends up as a **running order**: one page, minute
by minute, that every supplier works from. The website is built from that
document.

- **The home page is an evening.** Each section is cued by the clock in the
  display face — *16:00 The idea* (the hero), *17:30 Arrivals* (the studio),
  *18:30 The running order* (the signature), *19:30 Dinner is served* (the
  services, set as a menu), *21:00 After dark* (example events), *22:30 Last
  orders* (how it works, and "Plainly"), *23:30 Home time* (where we work),
  *00:00 Carriages* (the closing call).
- **The grounds follow the light.** Linen for the afternoon, champagne for
  the running order, dusk rose for dinner, claret after dark, wine for last
  orders, midnight for home time and carriages, a deeper night for the footer.
  The palette is the composition's rhythm, not decoration.
- **The programme card.** Pinned to the corner of the hero's long-table
  photograph, "Tonight's programme" lists those cues; each is a link to its
  section. The page's own running order is its table of contents.

### The signature: the Running Order

An occasion's evening as a cue sheet (`src/components/RunningOrder.tsx`,
`src/site/running-order.ts`):

- **Choose an occasion** — a wedding, a celebration, a private dinner, a
  company evening, a launch — and **a kind of help** — full planning, partial
  planning, on the day, design and styling (only the ones the business offers).
- The sheet lists the cues **before the day** ("Six weeks before — The
  handover and the running order") and **on the day** by the clock ("18:30 —
  Speeches: the words are yours; the order, the microphone and the timing are
  ours"). Each cue the planner carries in that kind of help gets the accent
  rule, a filled dot and the business's name; the rest are marked **Yours** —
  with the plan to work from. The guest list is always yours.
- The panel counts them ("9 of 13 cues carried by Halfpast"), says **when the
  planner comes in** ("About six weeks before, with a handover of everything
  you have planned") and opens the request with the service and the occasion
  already answered ("Ask about on-the-day coordination for a wedding" →
  `/quote/?service=on-the-day&event=wedding`).

**The customer purpose.** The first question every planner is asked is what
the difference is between full planning, partial planning and on-the-day
coordination. The Running Order answers it in the visitor's own terms — the
moments of *their* kind of evening — shows honestly what stays theirs, and
carries the answer into the form. It is typeset, not drawn: no other starter
in the collection uses a cue sheet.

Every cue, note and who-carries-what is the owner's (dashboard → Website →
The Running Order), so a planner who works differently says so. The switches
are native radio buttons (arrow keys, screen readers); the sheet is rendered
at build time with the defaults, so search engines and visitors without
JavaScript read a complete wedding running order, with a plain link for each
kind of help. The accent rule draws in once when a cue changes hands (320 ms;
nothing under reduced motion; nothing endless).

**It is not a timetable.** The small print says "A typical shape, not a
timetable or a booking: every running order is written for its own event."
Times are illustrative; no availability is implied.

## Type

- **Libre Caslon Display** (one weight, one 24 KB latin file, preloaded) —
  a high-contrast display cut of Caslon, the face of printed programmes,
  menus and invitations: the headlines, the clock times of the cues, the
  menu's courses, the step numbers of the form. Emphasis is the accent
  colour, never a synthetic italic or bold.
- **Gantari** (variable weight) — everything read: text, labels, buttons,
  form fields. Small capitals (tracked uppercase) for kickers and labels.

Neither is used by any other starter in the collection (Phase 11 review:
the first build used Imbue with Albert Sans, a pairing another Batch 03
starter has, so both were replaced).

Metric-matched fallbacks (`scripts/measure-fonts.mjs`): Georgia at 85.3 % for
Libre Caslon Display, Arial at 102.1 % / 95.3 % for Gantari;
`tests/fonts.spec.ts` checks that a late font does not re-wrap the hero.

## Palette

| Token | Colour | Use |
|---|---|---|
| linen | `#f6f1e9` | the afternoon: body ground, hero, arrivals |
| paper | `#fbf8f2` | cards: the programme, the cue sheet, the menu card, the form |
| champagne | `#eee3d2` | the Running Order's ground, notes |
| dusk | `#e7d4ca` | the menu's ground |
| claret | `#4b1c27` | after dark: examples |
| wine | `#3a1620` | last orders |
| midnight | `#15131c` | home time, carriages, the demo banner |
| night | `#0e0c13` | the footer |
| ink | `#1e1a20` | text on the light grounds (15.3:1 on linen) |
| muted | `#5c524d` | secondary text (6.7:1 on linen, 5.3:1 on dusk) |
| on-dark / on-dark-muted | `#f6f1e9` / `#cdb9a6` | text on the dark grounds (≥ 7.4:1) |
| candle | `#e6b467` | links, buttons and clock times on the dark grounds (≥ 7.4:1); never on light |
| accent | owner's choice | buttons and links on the light grounds: Claret `#8a2638` (default), Midnight blue, Bottle green, Bronze, Ink — each ≥ 5.2:1 as text on dusk and ≥ 7.4:1 under white text (`src/site/palette.ts`) |

## Composition and components

- **Header** — the clock mark (half past seven: the minute hand straight
  down in the accent, the hour hand between seven and eight) and the name in
  Libre Caslon Display, a descriptor in small capitals, five links with a drawn underline,
  the phone, "Plan an event". Below 1056 px: a native `<details>` menu.
- **Hero** — the cue, the eyebrow, the headline across eight columns with the
  introduction and buttons beside it, the long table as a 2.3:1 band (16:10
  on tablets, 4:3.4 on phones), the programme card overlapping its corner.
- **Arrivals** — the studio in two paragraphs, two photographs overlapping
  (champagne flutes, a planner's notebook).
- **The menu** — the services as a dinner menu: a paper card with an inset
  rule, roman numerals, each course's name in Libre Caslon Display, its summary and how it
  is priced; a tall candlelit photograph beside it.
- **After dark** — three example events, one tall and two stacked; every tile
  tagged "Demonstration".
- **Last orders** — the four steps with candle-gold numbers; "Plainly" beside
  a disco ball.
- **Home time** — service areas set like a list of departures: the name in
  Libre Caslon Display, the postcode districts in candle small capitals; London at night.
- **Carriages** — the closing line, large, with a candle button.
- **Pages** — services as alternating rows (photo, roman numeral, name,
  summary, how it is priced); a service page with its photograph, the
  Included list, the Running Order opened at its own kind of help, examples
  and "Also on the menu"; examples with a demonstration note; about with
  principles; areas with the London photograph; contact; privacy; a 404 that
  is "not on tonight's running order".

## The request form

Six steps (`src/quote/QuoteForm.tsx`) shown as a strip of numbered cues —
the current one lit in the accent, done ones struck through and clickable:

1. **The occasion** — the kind of help (the service), the occasion, roughly
   how many guests, the shape of the event.
2. **The date** — a note first: *A preferred date is not a booking*; then
   roughly when, a preferred date if there is one, how flexible it is.
3. **The place** — the area or town; where the venue stands and its name (or,
   for a venue search, what kind of place and whether guests stay overnight).
4. **Your part and ours** — the questions of that kind of help, the budget
   band for the whole event, notes (never payment details or guests' details).
5. **You** — name, email or phone, how to reply.
6. **Check and send** — the answers by step with "Change" links, and "This
   asks for a proposal — it is not a booking".

The Running Order's link fills the service and the occasion (only with an
option the form offers). The receipt is a folded place card: the reference,
when it was received, **the preferred date with "Your preferred date is not a
booking"** (or "Nothing is booked yet" without one), then what happens next.
All rules — validation, request keys, retries, a changed form, a paused
business, the optional Turnstile check — are the engine's controller.

## Accessibility and performance

WCAG 2.2 AA: axe on every page, on each kind of help in the Running Order and
on every form step; visible focus everywhere (candle on the dark grounds);
44 px targets; native radios, details and links; reduced motion stops every
transition; no endless animation anywhere. Photographs are AVIF/WebP at three
or four widths with sizes; the hero is the only eager image; one display
font file is preloaded.
