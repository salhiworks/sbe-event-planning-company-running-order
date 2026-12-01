# Making Halfpast yours

Most of the website is the owner's to change in the dashboard, without code.
A few things are code on purpose: the layout, the services' questions, the
colours a design can carry, the bundled photographs.

## In the dashboard (`/admin/`)

**Settings** — the business's name (it is the wordmark, the page titles, the
Running Order's "carried by …" and the footer), phone, email, address,
messaging link, the website's address, **Region and currency** (language,
time zone, currency — prices show only once a currency is chosen), **Service
areas** (name + postcode beginnings), taking online requests on or off,
**Email** (the sender name and address request emails come from — a separate
setting: change the sender name too when you rename the business). The
default words of the website name no business and no town: read every
section of **Website** anyway and make it yours.

**Services** — names, summaries, descriptions, starting price and price note,
a photo per service, which services are offered, and the request form's
questions. In a description, lines that start with `- ` become the
**Included** list on the service page; blank lines separate paragraphs.
Switching off *Full planning*, *Partial planning*, *On-the-day coordination*
or *Design and styling* also removes that kind of help from the Running
Order.

**Projects** — the portfolio ("Events"): title, place (an area — never a
client's address), month, services, summary, story and photos. Give a pair
of photos the roles **Before** and **After** with the same pair number and
the project page shows a before-and-after comparison. Only published
projects are public. Use your own events, with your clients' permission.

**Website** — the words and pictures of `src/site/content.ts`:

| Section | What it controls |
|---|---|
| Brand | logo (optional; otherwise the name is set as the wordmark beside the half-past-seven clock mark), accent colour (Claret, Midnight blue, Bottle green, Bronze, Ink — every one keeps text readable), the short descriptor beside the name |
| Home page — top | the line above the headline, the headline (put words between `*asterisks*` to set them in the accent colour), the introduction, the main photo (landscape), the button, the second link (by default it jumps to the Running Order), and the first section ("Arrivals") title and text |
| The Running Order | show it or not, its title, introduction and small print, "when we come in" for each kind of help, and for each occasion (a wedding, a celebration, a private dinner, a company evening, a launch) its name and its **cues**: when (a clock time such as `18:30` for the day itself; anything else — "Six weeks before" — is listed under *Before the day*), what happens, a note, and four switches: which kinds of help carry it. **A cue no switch carries is shown as the host's** ("Yours"). Empty an occasion's cues to leave it off. Keep the notes general and true to how you work: it is a typical shape, never a timetable or a booking |
| Home page — sections | the menu's title and introduction, the examples' title and introduction, the four steps of "From a first message to the morning after", **Plainly** (up to six plain notes — keep "A preferred date is not a booking" and "Nothing is paid through this website" true to how you work), the closing call to action |
| About page | title, introduction, text, photo, up to four principles |
| Service areas page | title, introduction, photo (the list itself is in Settings) |
| Contact page | introduction, when you answer (optional) |
| Questions and answers | up to eight, shown on Contact and Plan an event |
| Privacy page | the text. **Check it against how you really handle requests before publishing** |
| Footer | short line, legal line (company number…), Instagram, “Owner sign-in” link on or off |
| Search engines | the home page's description |

Save draft → Preview → Publish. Published words show at once; the pages search
engines read change at the next build (README, “Publishing”).

## The budget band

The form's budget question is an ordinary select question of the niche
(`budget_band`: under £10,000 … more than £100,000, and "Not sure yet"), so
it works from the first installation. The engine also has its own budget
field (Settings → Request form → budget, with your own ranges in your
currency): use **one or the other**, never both — if you switch the engine's
on, remove `budget_band` from each service's questions in the dashboard.
Outside the UK, relabel the bands in the dashboard (Services → each service's
questions); never reuse an option id for a different band.

## Selling outside the UK

The demo business is in London, so the samples are British: English as
written in the UK, pounds, the London time zone. A business elsewhere changes
these in the dashboard, without code:

- **Settings → Region and currency.** *Language and region* (a code such as
  `en-US`, `en-IE`, `fr-FR`) sets how dates and amounts are written and
  the language every page declares (`<html lang>`, written into the pages at
  the next build). *Currency* — choose it before entering prices: it cannot
  change once amounts are recorded. *Time zone* — request times and the dates
  visitors may choose follow it (a new installation starts on UTC).
- **Phone numbers.** Write the public phone (Settings → Contact methods) the
  way your customers dial it. The call link keeps only the digits and a
  leading `+`.
- **Words that are code.** The form's own labels ("Where will it be?", "Your
  name"…), the section cues (16:00 The idea … 00:00 Carriages) and the page
  furniture are English in `src/quote/QuoteForm.tsx`, `src/components` and
  `src/pages`; change them there for another language. Everything the owner
  writes is in the dashboard.

## In the code

| To change | Edit | Then |
|---|---|---|
| The services and their questions for a **new** installation | `src/site/niche.ts` | `setup` installs them in a new project. On a running website, change them in the dashboard instead — never reuse an option id for a different meaning |
| The defaults of the dashboard's fields, or add a field | `src/site/content.ts` (+ the component that shows it) | Keep field ids: they are the stored keys |
| The accent colours the owner may choose | `src/site/palette.ts` → `ACCENTS` | Each must keep 4.5:1 contrast as text on linen (`#f6f1e9`), champagne (`#eee3d2`) and dusk (`#e7d4ca`), and with white text on it — check before adding one |
| The Running Order's occasions or kinds of help | `src/site/running-order.ts` (`OCCASIONS`, `SCOPES`) | An occasion's `eventType` must be an option id of `event_type` in `niche.ts`; a kind of help's `service` a service slug. A new occasion also needs its two fields — they are made from `OCCASIONS` in `content.ts` |
| The home page's cues (16:00 … 00:00) | `src/components/Hero.tsx` → `homeCues`, and the kickers in `src/pages/Pages.tsx` | Keep the programme card's anchors and the sections' ids in step |
| Which step of the form a question appears on | `src/quote/QuoteForm.tsx` → `OCCASION_KEYS` ("The occasion"), `DATE_KEYS` ("The date"), `PLACE_KEYS` ("The place"); every other question is on "Your part and ours" | — |
| Colours, type, spacing | `src/styles/index.css` (tokens at the top) | DESIGN.md says what each is for |
| The demo | `src/site/demo.ts` | Fictional data only: `.example` addresses, drama-range phone numbers |
| The address and indexing | `.env` → `SITE_URL`, `SITE_INDEXING=off` | — |

### Replacing the bundled photographs

The bundled photographs are real stock photographs under the Pexels licence
(PHOTOS.md; credits in ASSETS.md) — illustration, never your business's work.
They fill the home page, the service pages and the About and Areas pages
until the owner uploads photos in the dashboard — the dashboard's photos
always win. Projects never use bundled photos on a live website.

To change the bundled set itself: put your masters (at least 2000 px wide)
in a folder **outside** the repository, edit `photos.json` (one entry per
photo: id, master file, widths, crop, alternative text), then in this folder:

```bash
npm install --no-save sharp@0.34.5          # once: the image tool (not part of the website)
node scripts/process-photos.mjs --masters <folder>
```

It writes AVIF and WebP at three or four widths to `public/photos/` and the
registry `src/site/photos.generated.ts`. Update PHOTOS.md with where each
photo came from and its licence. Never hotlink; never use a photo whose
licence you cannot state.

### What to leave alone

- The request form's rules (validation, request keys, retries, a changed
  form, a paused business) belong to the engine's form controller. Change the
  layout in `src/quote/QuoteForm.tsx`, never the rules.
- `src/site/templates.tsx` renders the same components the browser does; the
  data it embeds is public data only. Never pass it anything private.
- The dashboard is the engine's (`/admin/`). Do not build another one.

## Your registrations, memberships and insurance

The demo names none, because a demonstration business has none. If you are a
member of a professional body or a trade association for event or wedding
planners, follow a code of practice, or hold public liability and
professional indemnity insurance, add it **in your own words** — in the About
page text, an answer in Questions and answers, or the footer's legal line —
only when it is true and current, with the cover stated exactly as your
policy states it. Never copy wording or a logo from another business. The
default FAQ answer about insurance says only that you give the details of
your cover in writing with your proposal: keep it that honest.

Never name a venue, supplier, client or publication on the website without
their permission, and never write "as seen in" or "award-winning" unless it is
true and you can show it.

## Licences, permissions and legal ceremonies

The default "Licences and permissions" note says, in general terms, that some
venues need a temporary licence for alcohol or music and that some
ceremonies have legal rules of their own — and that the venue, the licence
holder or the registrar arranges them. In England and Wales, for example, a
Temporary Event Notice is given to the council by the person who will hold
it, and a legal marriage is conducted by a registrar or an authorised person
at an approved place: a planner plans around them, never in their place. Add
the specifics that apply where you work, in your own words, and check them
with the council or registration service when they change.

## Dates, bookings and payments

The website never books a date, holds a venue or takes a payment, and says so
in the form's date step, its review, the receipt, the home page's "Plainly"
and the FAQ: a preferred date is a preference. Say it in the confirmation
email too: **Settings → Email → “A note in the confirmation”** (shown
when the visitor's confirmation email is on; up to 500 characters), for
example "A preferred date is not a
booking: no date, venue or supplier is held until you have accepted a written
proposal." (the live rehearsal sets exactly this). Dates, fees and payments are
agreed in writing once the customer has accepted your proposal. Keep it that
way: do not add a calendar of available dates, a deposit or a payment link.

## What the form never asks

No street address, no payment details, no ID, and no names or details of the
guests. The notes field says so. If you change the questions in the
dashboard, keep it that way; you collect what a contract needs once the
customer has accepted a proposal.
