// Halfpast's services and the questions the request form asks for each — what
// an event planner needs before it can reply with a proposal (DESIGN.md, "The
// business"): the kind of occasion, roughly how many guests, a preferred date
// and how flexible it is, where the venue stands, what help is wanted and a
// budget band for the whole event. A preferred date is a preference, never a
// booking: the form says so, and the receipt says so again. Never: payment
// details, guests' names or personal details, or anything about the people
// celebrating beyond what the reply needs.
// `service-business-engine setup` installs these in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning. The event_type option ids are the ones
// the Running Order opens the form with (src/site/running-order.ts).
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

export const niche = defineServiceNiche({
  id: 'event-planning',
  label: 'Event Planning Company',
  contact: { mode: 'email_or_phone', preferred: ['email', 'phone'] },
  location: { area: 'required', postcode: 'hidden', address: 'hidden' },
  description: 'optional',
  questions: {
    event_type: {
      kind: 'select',
      label: 'What is the occasion?',
      required: true,
      options: options(
        ['wedding', 'A wedding or civil partnership'],
        ['celebration', 'A birthday, anniversary or milestone party'],
        ['dinner', 'A private dinner or supper party'],
        ['company-party', 'A company party or celebration'],
        ['launch', 'A launch, press or brand event'],
        ['conference', 'A conference, away day or meeting'],
        ['other', 'Something else — tell us in the notes'],
      ),
    },
    guest_band: {
      kind: 'select',
      label: 'Roughly how many guests?',
      help: 'A rough number is fine — it changes the shape of the day more than anything else.',
      required: true,
      options: options(
        ['up-to-20', 'Up to 20'],
        ['20-50', '20 to 50'],
        ['50-100', '50 to 100'],
        ['100-150', '100 to 150'],
        ['150-250', '150 to 250'],
        ['250-plus', 'More than 250'],
        ['unsure', 'Not sure yet'],
      ),
    },
    event_format: {
      kind: 'multiSelect',
      label: 'What shape will it take?',
      help: 'Choose any that you have in mind. Nothing here is fixed.',
      options: options(
        ['ceremony', 'A ceremony'],
        ['reception', 'A drinks reception'],
        ['seated', 'A seated meal'],
        ['standing', 'Standing food and drink'],
        ['talks', 'Talks or presentations'],
        ['dancing', 'Music and dancing'],
        ['multi-day', 'More than one day'],
      ),
    },
    event_when: {
      kind: 'select',
      label: 'Roughly when?',
      help: 'How far away it is decides how we can help: full planning usually starts many months ahead; on-the-day coordination about six weeks before.',
      required: true,
      options: options(
        ['within-3', 'In the next three months'],
        ['3-6', 'Three to six months away'],
        ['6-12', 'Six months to a year away'],
        ['12-plus', 'More than a year away'],
        ['unsure', 'We don’t know yet'],
      ),
    },
    event_date: {
      kind: 'date',
      label: 'A preferred date, if you have one',
      help: 'A preference, not a booking: no date is held, reserved or confirmed by sending this form.',
      maxDaysAhead: 730,
    },
    date_flex: {
      kind: 'select',
      label: 'How flexible is the date?',
      required: true,
      options: options(
        ['fixed', 'Fixed — it has to be that day'],
        ['weeks', 'A week or two either way'],
        ['month', 'Any time that month'],
        ['season', 'The season matters more than the day'],
        ['open', 'Wide open — help us choose'],
        ['no-date', 'We don’t have a date yet'],
      ),
    },
    venue_status: {
      kind: 'select',
      label: 'Where are you with a venue?',
      required: true,
      options: options(
        ['booked', 'Booked'],
        ['shortlist', 'A shortlist — nothing booked yet'],
        ['own-place', 'At home, or a place we own or rent'],
        ['searching', 'Not started — we would like help finding one'],
        ['unsure', 'Not sure yet'],
      ),
    },
    venue_name: {
      kind: 'text',
      label: 'The venue, if it is booked or shortlisted',
      help: 'Its name and area are enough.',
      maxLength: 120,
    },
    venue_kind: {
      kind: 'multiSelect',
      label: 'What kind of place do you have in mind?',
      help: 'Choose any. We search from your answers — we never promise a venue’s availability.',
      required: true,
      options: options(
        ['private-room', 'A restaurant’s private room'],
        ['hotel', 'A hotel'],
        ['gallery', 'A gallery, warehouse or studio'],
        ['historic', 'A historic house or hall'],
        ['garden', 'A garden or a marquee'],
        ['country', 'Somewhere out of London'],
        ['open', 'Open to ideas'],
      ),
    },
    stay_overnight: {
      kind: 'yesNo',
      label: 'Will guests need to stay nearby overnight?',
    },
    planning_stage: {
      kind: 'select',
      label: 'Where are you up to?',
      required: true,
      options: options(
        ['venue-only', 'We have a venue and not much else'],
        ['some-booked', 'The venue and some suppliers are booked'],
        ['most-booked', 'Most things are booked — we need help finishing'],
        ['stuck', 'We started and got stuck'],
      ),
    },
    help_with: {
      kind: 'multiSelect',
      label: 'What would you like help with?',
      help: 'Choose all that apply.',
      options: options(
        ['venue', 'Finding a venue'],
        ['suppliers', 'Choosing suppliers — caterers, florists, music'],
        ['styling', 'Design, styling and flowers'],
        ['stationery', 'Invitations and printed details'],
        ['guests', 'Guest list, replies and the seating plan'],
        ['rooms', 'Rooms and travel for guests'],
        ['schedule', 'The running order and the timings'],
      ),
    },
    booked_suppliers: {
      kind: 'multiSelect',
      label: 'Who is booked already?',
      help: 'We work with the suppliers you chose. Choose all that apply.',
      options: options(
        ['venue', 'The venue'],
        ['catering', 'Catering'],
        ['flowers', 'Flowers'],
        ['music', 'Music or a DJ'],
        ['photography', 'Photography or film'],
        ['cake', 'A cake or desserts'],
        ['hire', 'Furniture or tableware hire'],
      ),
    },
    design_elements: {
      kind: 'multiSelect',
      label: 'Which parts of the look?',
      required: true,
      options: options(
        ['concept', 'The idea, colours and mood'],
        ['flowers', 'Flowers and installations'],
        ['tables', 'Tables — linen, tableware, candles'],
        ['lighting', 'Lighting'],
        ['stationery', 'Printed details — menus, place cards, signs'],
        ['setup', 'Setting it all up on the day'],
      ),
    },
    design_feeling: {
      kind: 'text',
      label: 'A few words about the feeling you want',
      help: 'For example “candlelit and unfussy” or “bright, loud and late”.',
      maxLength: 160,
    },
    consult_topics: {
      kind: 'multiSelect',
      label: 'What would you like to talk through?',
      required: true,
      options: options(
        ['budget', 'The budget and where it goes'],
        ['timeline', 'What to decide when'],
        ['venues', 'Venues'],
        ['suppliers', 'Suppliers'],
        ['schedule', 'The running order of the day'],
        ['other', 'Something else'],
      ),
    },
    consult_format: {
      kind: 'select',
      label: 'How would you like to meet?',
      options: options(['video', 'A video call'], ['in-person', 'In person in London'], ['either', 'Either is fine']),
    },
    budget_band: {
      kind: 'select',
      label: 'Roughly what is the budget for the whole event?',
      help: 'Everything — venue, food, drink, styling — not only our fee. It helps us say what is realistic; it is not a quotation.',
      required: true,
      options: options(
        ['under-10k', 'Under £10,000'],
        ['10-25k', '£10,000 to £25,000'],
        ['25-50k', '£25,000 to £50,000'],
        ['50-100k', '£50,000 to £100,000'],
        ['100k-plus', 'More than £100,000'],
        ['unsure', 'Not sure yet — we would like guidance'],
      ),
    },
  },
  services: [
    {
      slug: 'full-planning',
      name: 'Full planning',
      summary: 'From the first idea to the last carriage: the venue, the suppliers, the budget, the look and the running order of the day.',
      description:
        'We start where you are — often with nothing more than a feeling and a rough guest list — and stay until the last guest has gone. Full planning covers the venue search, the suppliers, the budget and how it is spent, the look of the room and the running order of the day, which we then run.\n\nYou make the decisions; we bring you a short list for each one, keep the plan and the budget written down and up to date, and make sure every supplier knows where to be and when.\n\n- A plan and a budget, written down and kept current\n- Venue search and visits\n- Suppliers chosen with you, briefed by us\n- Design and styling of the room\n- The running order, written and run on the day',
      priceNote: 'A written proposal after a first conversation',
      questions: ['event_type', 'guest_band', 'event_format', 'event_when', 'event_date', 'date_flex', 'venue_status', 'venue_name', 'budget_band'],
    },
    {
      slug: 'partial-planning',
      name: 'Partial planning',
      summary: 'You have started; we pick up the threads — the suppliers still to find, the plan to pull together, and the day itself.',
      description:
        'For hosts who have made a good start — usually a venue and a few suppliers — and want someone to take the rest. We read everything you have, find what is missing, write the plan and the running order, and run the day.\n\n- A review of what is booked and what is not\n- The suppliers still to find, chosen with you\n- One plan that every supplier works from\n- The running order, written and run on the day',
      priceNote: 'A written proposal after a first conversation',
      questions: ['event_type', 'guest_band', 'event_when', 'event_date', 'date_flex', 'venue_status', 'venue_name', 'planning_stage', 'help_with', 'budget_band'],
    },
    {
      slug: 'on-the-day',
      name: 'On-the-day coordination',
      summary: 'You plan it; we run it. We take over about six weeks before, write the running order and are there from set-up to pack-down.',
      description:
        'You have planned it yourselves and would like to be a guest at your own event. About six weeks before, we take over: we read your plans and contracts, confirm every supplier, visit the venue and write the running order. On the day we are there from the first delivery to the last van, so that nobody has to ask you where anything goes.\n\nIt is not a short version of planning: the suppliers and the decisions are yours; making them happen on time is ours.\n\n- A handover meeting and a venue visit\n- Every supplier confirmed and briefed\n- The running order, written with you\n- Set-up, the day itself and pack-down',
      priceNote: 'A fixed fee, set out in a written proposal',
      questions: ['event_type', 'guest_band', 'event_format', 'event_when', 'event_date', 'date_flex', 'venue_status', 'venue_name', 'booked_suppliers', 'budget_band'],
    },
    {
      slug: 'design-styling',
      name: 'Design and styling',
      summary: 'How the room looks and feels: the idea, the flowers, the tables, the light and the printed details — designed, sourced and set up.',
      description:
        'Design starts with a few words about how the evening should feel, and ends with a room that feels that way. We draw up the idea — colours, materials, flowers, light — show it to you as a moodboard and a table mock-up, source and hire what it needs, and set it up on the day.\n\n- An idea and a moodboard\n- Flowers and installations, with the florist\n- Tables: linen, tableware, glass and candles\n- Lighting and printed details\n- Set-up and clearing away on the day',
      priceNote: 'A written proposal once we know the room',
      questions: ['event_type', 'guest_band', 'event_when', 'event_date', 'date_flex', 'venue_status', 'venue_name', 'design_elements', 'design_feeling', 'budget_band'],
    },
    {
      slug: 'venue-search',
      name: 'Venue search',
      summary: 'A short list of places that fit the numbers, the date and the feeling — with visits arranged, and nothing booked until you decide.',
      description:
        'Finding the place is the first decision and the one that shapes the rest. From your numbers, your dates and a few words about the feeling, we draw up a short list, check what each place allows — catering, music, finishing times — and arrange visits. You decide; nothing is booked on your behalf.\n\n- A short list from your brief\n- What each place allows, in writing\n- Visits arranged and attended with you\n- Help reading the venue’s contract',
      priceNote: 'A fixed fee, set out in a written proposal',
      questions: ['event_type', 'guest_band', 'event_format', 'event_when', 'event_date', 'date_flex', 'venue_kind', 'stay_overnight', 'budget_band'],
    },
    {
      slug: 'planning-session',
      name: 'A planning session',
      summary: 'Two hours with a planner, on a call or in person: your questions answered and a written plan of what to decide when.',
      description:
        'For hosts planning it themselves who want a second pair of eyes. We go through your ideas, your budget and your questions, then send a written note of what to decide and in what order.\n\n- Two hours, on a video call or in person\n- Your questions answered\n- A written note of what to decide when',
      priceNote: 'A fixed fee, agreed before we meet',
      questions: ['event_type', 'guest_band', 'event_when', 'event_date', 'date_flex', 'venue_status', 'consult_topics', 'consult_format'],
    },
  ],
});

export default niche;
