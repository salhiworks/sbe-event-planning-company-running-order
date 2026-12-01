# For AI coding agents — the Halfpast starter

A static website for an event planning company on the Service Business Engine
(`@profitstudio/service-business-engine` 1.0.0 from npm, pinned:
`service-business-engine.lock.json`). Vite 8 + React 19 + TypeScript, plain CSS.
The engine's own rules come first — read them in the installed package:

```
node_modules/@profitstudio/service-business-engine/docs/AGENT-GUIDE.md   rules for agents (secrets, setup, exit codes)
node_modules/@profitstudio/service-business-engine/docs/VITE.md          build, pages, hosting
node_modules/@profitstudio/service-business-engine/docs/API.md           every function
```

## Rules

1. **Engine boundaries.** Use only the package's public entries
   (`virtual:service-business-engine`, `…/form`, `…/react`, `…/demo`,
   `…/vite`, the root). Never import from `node_modules/…/dist/*` paths, never
   query a table, never put a secret anywhere in this folder. Never build a
   second dashboard: `/admin/` is the engine's.
2. **The form's rules are the engine's.** `src/quote/QuoteForm.tsx` lays out
   the controller's state; validation, request keys, retries, paused and
   changed forms stay in the controller.
3. **Pages are written at build time.** `src/site/templates.tsx` renders the
   same components as the browser from **published** data; `main.tsx` takes
   the HTML over (hydration). Anything that renders differently on the server
   and in the browser (dates of "now", random values, browser-only APIs during
   the first render) breaks it — use `useMounted()` for browser-only parts.
   The Running Order's switches are rendered at build time with their
   defaults, so the browser's first render matches.
4. **Content is bounded.** New owner-editable content goes into
   `src/site/content.ts` with a default and a stable id; never an unrestricted
   page builder. Accent colours only from `ACCENTS` (contrast-checked).
5. **Honesty.** Halfpast and its example events are demonstration content;
   the bundled photographs are real stock photographs (Pexels licence,
   PHOTOS.md), never presented as this business's work. Never generate
   photographs with AI, never add a visible stock credit or branding, never
   pair unrelated photos as a before and after, never invent reviews,
   ratings, testimonials, clients, venues, suppliers, press ("as seen in"),
   awards, memberships, years in business or guarantees. Demo data stays
   fictional (`.example`, drama-range numbers). Event planning especially: no
   availability promises ("we have your date"), no appointment scheduling, no
   payments or deposits, no fixed prices presented as a quotation.
6. **A preferred date is not a booking.** The form's date step, its review,
   the receipt, the home page's "Plainly" and the FAQ all say so. Keep every
   one of them if you change the copy. Never add a calendar of availability,
   a booking or a payment.
7. **The Running Order is data, not code.** Its cues, notes and who carries
   what are owner content (`run.<occasion>.cues` in `content.ts`). The
   occasions map to the form's `event_type` option ids and the kinds of help
   to service slugs in `src/site/running-order.ts`; keep them in step with
   `src/site/niche.ts`.
8. **Modes never stand in for each other.** No demo or preview fallback in a
   live build; the demo makes no network request.
9. **Upgrading the engine** — README "Updating the engine"; always
   `npm run verify:engine` afterwards.
10. **The security check is the engine's and optional.** `src/quote/QuoteForm.tsx`
   uses `useTurnstile` + `<Turnstile>` (README, “A security check on the
   form”). Never load Cloudflare's script yourself; never put the Turnstile
   secret key in a `VITE_` variable (it goes in `.sbe/setup.env`). Off — no
   `VITE_TURNSTILE_SITE_KEY` — nothing renders and nothing loads.

## Checks before you finish

```bash
npm run typecheck && npm run build:demo && npm test
```
