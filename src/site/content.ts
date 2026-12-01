// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any event planner:
// no business name, no town, no claim (the demo's Halfpast-and-London words
// are in demo.ts). Bounded on purpose: the owner changes content, never the
// layout. Field ids are permanent — rename a label, never an id.
// See CUSTOMIZE.md for what each section controls.
import { defineSiteContent, type ContentField, type ContentItemField } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT } from './palette';
import { OCCASIONS, SCOPES, type OccasionId } from './running-order';

/**
 * One cue of a running order. `flags` says which kinds of help carry it:
 * f = full planning, p = partial planning, d = on-the-day coordination,
 * s = design and styling (a cue no flag names is the host's own).
 */
const cue = (time: string, title: string, note: string, flags: string) => ({
  time,
  cue: title,
  note,
  full: flags.includes('f'),
  partial: flags.includes('p'),
  day: flags.includes('d'),
  styling: flags.includes('s'),
});

const DEFAULT_CUES: Record<OccasionId, Array<ReturnType<typeof cue>>> = {
  wedding: [
    cue('A year or more before', 'The venue and the date', 'Visits, what each place allows, and a date that is only held once you sign the venue’s own contract.', 'f'),
    cue('Ten months before', 'The guest list', 'Who comes is yours to decide. We keep track of the replies and the dietary notes.', ''),
    cue('Nine months before', 'The suppliers', 'Caterer, florist, music, photographs — a short list for each; you choose and you sign.', 'fp'),
    cue('Six months before', 'The look of the room', 'An idea, a moodboard and a table mock-up.', 'fs'),
    cue('Six weeks before', 'The handover and the running order', 'Every supplier confirmed and briefed, and one timetable they all work from.', 'fpd'),
    cue('The week before', 'Final numbers and the seating plan', 'The guest list is yours; we turn it into tables, place cards and numbers for the kitchen.', 'fpd'),
    cue('11:00', 'Deliveries, and the room is set', 'Everything checked against the plan as it arrives; tables laid and dressed.', 'fpds'),
    cue('14:00', 'The ceremony', 'Music cues, readings and the aisle. The registrar or officiant leads it; we make sure everyone is where they should be.', 'fpd'),
    cue('15:00', 'Drinks and photographs', 'Guests moved gently from one place to the next.', 'fpd'),
    cue('17:00', 'The wedding breakfast', 'Courses called with the kitchen.', 'fpd'),
    cue('18:30', 'Speeches', 'The words are yours. The order, the microphone and the timing are ours.', 'fpd'),
    cue('20:00', 'First dance and evening guests', 'The band or DJ cued, the room turned round for dancing.', 'fpd'),
    cue('23:45', 'Last song and carriages', 'Taxis called, gifts and flowers packed, the room handed back.', 'fpds'),
  ],
  celebration: [
    cue('Three months before', 'The place', 'A short list that fits the numbers and the feeling; visits if you want them.', 'f'),
    cue('Two months before', 'Food, drink and music', 'Suppliers chosen with you and booked by you.', 'fp'),
    cue('Six weeks before', 'The look and the invitations', 'The room’s idea, flowers and printed details.', 'fps'),
    cue('Two weeks before', 'The running order', 'One timetable, sent to every supplier.', 'fpd'),
    cue('16:00', 'The room is set', 'Tables, flowers, candles and light.', 'fpds'),
    cue('19:00', 'Guests arrive', 'A drink in hand within a minute of the door.', 'fpd'),
    cue('20:00', 'Dinner', 'Seated, or food that comes round — called with the kitchen.', 'fpd'),
    cue('21:30', 'A toast, and the cake', 'Your words; the glasses filled in time for them.', 'fpd'),
    cue('22:00', 'Dancing', 'The music cued and the room turned round.', 'fpd'),
    cue('00:30', 'Carriages and clearing away', 'Taxis, coats, and the room handed back.', 'fpds'),
  ],
  dinner: [
    cue('Six weeks before', 'The room and the menu', 'A private room or a house, and a menu tasted with the cook.', 'f'),
    cue('Three weeks before', 'The table', 'Linen, flowers, candles and the printed menu.', 'fps'),
    cue('The week before', 'Seating and timings', 'Who sits where is yours; when each course comes is ours.', 'fpd'),
    cue('15:00', 'The table is laid', 'Laid, dressed and lit before anyone arrives.', 'fpds'),
    cue('19:30', 'Arrivals and a drink', 'Coats taken, glasses filled.', 'fpd'),
    cue('20:15', 'Dinner', 'Courses called with the kitchen, at the table’s own pace.', 'fpd'),
    cue('22:30', 'Coffee, and a few words', 'If anyone is speaking, the room is ready for it.', 'fpd'),
    cue('00:00', 'Carriages', 'Taxis called; the table cleared once the last guest has gone.', 'fpds'),
  ],
  company: [
    cue('Four months before', 'The brief, the budget and the venue', 'What the evening is for, who it is for, and a place that fits.', 'f'),
    cue('Three months before', 'Suppliers and entertainment', 'A short list for each; contracts reviewed with you.', 'fp'),
    cue('Six weeks before', 'Invitations, replies and dietary needs', 'Your guest list; we keep track of the answers.', 'fp'),
    cue('Two weeks before', 'The running order and the briefing', 'One timetable, and a call with every supplier.', 'fpd'),
    cue('14:00', 'Production and set-up', 'Staging, sound, light and tables, in the order the venue allows.', 'fpds'),
    cue('18:30', 'Doors and a welcome drink', 'A clear welcome and a cloakroom that keeps moving.', 'fpd'),
    cue('19:30', 'Dinner', 'Courses called with the kitchen.', 'fpd'),
    cue('21:00', 'A few words from the top table', 'Your words; the microphone and the timing are ours.', 'fpd'),
    cue('21:30', 'The party', 'The music cued, the bar kept open as agreed.', 'fpd'),
    cue('00:00', 'Carriages and the get-out', 'Taxis, then everything out by the time the venue asks.', 'fpds'),
  ],
  launch: [
    cue('Three months before', 'The idea and the space', 'What guests should see and remember, and a room that can hold it.', 'fs'),
    cue('Two months before', 'The build and the suppliers', 'Drawings for the build; suppliers booked by you.', 'fp'),
    cue('Six weeks before', 'Invitations and replies', 'Your guest list; we keep track of the answers.', 'fp'),
    cue('The week before', 'A run-through on paper', 'Every minute of the day, read through with you.', 'fpd'),
    cue('09:00', 'Build and install', 'The set, the light and the signs, in the order the room allows.', 'fpds'),
    cue('16:00', 'Rehearsal', 'Walk-through, sound check, the reveal timed.', 'fpd'),
    cue('18:30', 'Doors', 'A welcome and a drink.', 'fpd'),
    cue('19:15', 'The reveal, and a few words', 'Your words; the lights, the music and the moment are cued.', 'fpd'),
    cue('21:00', 'Last drinks', 'The room winds down on time.', 'fpd'),
    cue('22:00', 'The get-out', 'Everything struck and cleared by the time the venue asks.', 'fpds'),
  ],
};

const cueFields: ContentItemField[] = [
  { id: 'time', type: 'text', label: 'When', default: '', maxLength: 30, required: true, help: 'A clock time such as 18:30 for the day itself; anything else (“Six weeks before”) is listed under “Before the day”.' },
  { id: 'cue', type: 'text', label: 'What happens', default: '', maxLength: 60, required: true },
  { id: 'note', type: 'longText', label: 'A note', default: '', maxLength: 200 },
  { id: 'full', type: 'toggle', label: 'We carry it — full planning', default: false },
  { id: 'partial', type: 'toggle', label: 'We carry it — partial planning', default: false },
  { id: 'day', type: 'toggle', label: 'We carry it — on-the-day coordination', default: false },
  { id: 'styling', type: 'toggle', label: 'We carry it — design and styling', default: false },
];

const occasionFields: ContentField[] = OCCASIONS.flatMap((o) => [
  { id: `run.${o.id}.label`, type: 'text', label: `${o.name}: name`, default: o.label, maxLength: 40, help: 'The occasion’s button. Leave the cues empty to leave this occasion off.' },
  {
    id: `run.${o.id}.cues`,
    type: 'list',
    label: `${o.name}: the cues`,
    itemLabel: 'Cue',
    maxItems: 14,
    fields: cueFields,
    default: DEFAULT_CUES[o.id],
  },
]) as ContentField[];

const joinFields: ContentField[] = SCOPES.map((s) => ({
  id: `run.join.${s.id}`,
  type: 'text',
  label: `When we come in — ${s.name.toLowerCase()}`,
  default: s.join,
  maxLength: 120,
})) as ContentField[];

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons and links. The business name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, at least 400 px wide. Without one, the business name is set as the wordmark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons and links on the light parts of the page. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Events, planned and run', maxLength: 40, required: true, help: 'Shown beside your name in the header.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — top',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Event planning and design', maxLength: 60, help: 'For example what you do and where.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'Every good evening has a *running order.*', maxLength: 70, required: true, help: 'Put a word or two between *asterisks* to set them in the accent style.' },
        { id: 'home.intro', type: 'longText', label: 'Introduction', default: 'Weddings, celebrations, dinners and company evenings — planned from the first idea, designed down to the candles, and run to the minute on the night, so the hosts can be guests.', maxLength: 300 },
        { id: 'home.heroImage', type: 'image', label: 'Main photo', default: null, aspect: '16:9, landscape', help: 'Landscape, at least 2000 px wide: a room or a table you dressed. Without one, the bundled demonstration photograph is shown.' },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Plan an event', maxLength: 30, required: true, help: 'Opens the request form.' },
        { id: 'home.secondaryLabel', type: 'text', label: 'Second link', default: 'See a running order', maxLength: 30 },
        { id: 'home.secondaryLink', type: 'link', label: 'Second link goes to', default: '#running-order', allow: ['path', 'anchor'] },
        { id: 'home.arrivalsTitle', type: 'text', label: 'First section: title', default: 'We plan the evening, then we run it.', maxLength: 80 },
        {
          id: 'home.arrivalsBody',
          type: 'longText',
          label: 'First section: text',
          default:
            'An event is a hundred small decisions and one evening that has to go right. We make the decisions easy — a short list for each, a budget that is written down, a plan everyone can read — and then we are there on the night, so that the people hosting it get to enjoy it.\n\nEvery event ends up as a running order: one page, minute by minute, that every supplier works from. It is the most useful thing we make.',
          maxLength: 900,
        },
      ],
    },
    {
      id: 'run',
      label: 'The Running Order',
      description: 'The minute-by-minute evening on the home page and the service pages. Visitors choose an occasion and a kind of help, and see which cues you carry and which stay theirs. The layout is fixed; the cues, words and who carries what are yours.',
      fields: [
        { id: 'run.show', type: 'toggle', label: 'Show the Running Order', default: true },
        { id: 'run.title', type: 'text', label: 'Title', default: 'The running order', maxLength: 60 },
        { id: 'run.intro', type: 'longText', label: 'Introduction', default: 'Choose an occasion, then the kind of help. The cues we carry are marked; the rest stay yours — with the plan to work from.', maxLength: 300 },
        { id: 'run.disclaimer', type: 'text', label: 'Small print', default: 'A typical shape, not a timetable or a booking: every running order is written for its own event.', maxLength: 140 },
        ...joinFields,
        ...occasionFields,
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.servicesTitle', type: 'text', label: 'Services: title', default: 'The menu', maxLength: 60 },
        { id: 'home.servicesIntro', type: 'longText', label: 'Services: introduction', default: 'Six ways to work with us, from a single planning session to every minute of the day.', maxLength: 300 },
        { id: 'home.workTitle', type: 'text', label: 'Examples: title', default: 'Rooms, laid and lit', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Examples: introduction', default: 'Tables, flowers and light — the kind of evenings we plan and dress.', maxLength: 300 },
        { id: 'process.title', type: 'text', label: 'How it works: title', default: 'From a first message to the morning after', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'How it works: steps',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'You tell us about the evening', body: 'The occasion, roughly how many, roughly when, and the help you would like. A few minutes; it commits you to nothing.' },
            { title: 'A first conversation', body: 'On a call or over coffee: what matters most, what the budget has to cover, what you have already.' },
            { title: 'A written proposal', body: 'What we would do, when, and our fee — to read in your own time. Nothing is booked until you accept it.' },
            { title: 'The plan, then the night', body: 'The decisions made together, the running order written, and the evening run from it.' },
          ],
        },
        { id: 'home.plainTitle', type: 'text', label: 'Plain words: title', default: 'Plainly', maxLength: 60 },
        {
          id: 'home.plainItems',
          type: 'list',
          label: 'Plain words',
          itemLabel: 'Note',
          maxItems: 6,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'A preferred date is not a booking', body: 'Telling us a date holds nothing — not us, not a venue. Dates are confirmed in writing, once you have accepted a proposal and the venue has confirmed its own.' },
            { title: 'Nothing is paid through this website', body: 'The form asks for a proposal. Fees and payments are agreed in writing, never taken here.' },
            { title: 'You choose and sign', body: 'We bring a short list for each supplier and venue; you decide, and you see every contract before anyone signs it.' },
            { title: 'Licences and permissions', body: 'Some venues need a temporary licence for alcohol or music, and some ceremonies have legal rules of their own. We tell you when one applies; the venue, the licence holder or the registrar arranges it.' },
          ],
        },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'Tell us about the evening you have in mind.', maxLength: 80 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A request is not a booking. It starts a conversation; you decide once you have read the proposal.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'Planners who would rather you enjoyed your own party.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We plan, design and run weddings, celebrations, private dinners and company evenings — and help people who are planning their own.', maxLength: 400 },
        {
          id: 'about.body',
          type: 'longText',
          label: 'Text',
          default:
            'Most of an event happens long before anyone arrives: the place, the people who will feed and light and play for it, the budget and the hundred decisions in between. We take those on with you, one short list at a time, and write everything down so that nothing depends on anyone’s memory.\n\nOn the night we are the people with the running order — at the door before the first delivery, and the last to leave.',
          maxLength: 2000,
        },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '4:5, portrait', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Written down', body: 'The plan, the budget and the running order live on paper you can read, not in our heads.' },
            { title: 'Your decisions', body: 'We bring a short list and an opinion; you choose, and you see every contract before it is signed.' },
            { title: 'There on the night', body: 'The people who planned it are the people running it.' },
          ],
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we work', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'These are the areas we plan most events in. Somewhere else in mind? Ask anyway — we will say straight away whether we can help.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '2:1, landscape', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The quickest way to a proposal is the request form. For anything else — a question, a date you are holding with a venue — call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Friday, 9 am to 6 pm”. Leave empty to hide it.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'If I give you a date, is it booked?', answer: 'No. A preferred date tells us what you have in mind; it holds nothing. A date is confirmed in writing once you have accepted our proposal, and a venue’s date only once you have signed the venue’s own contract.' },
            { question: 'What is the difference between full planning, partial planning and on-the-day coordination?', answer: 'Full planning starts at the first idea and covers everything, including the day. Partial planning picks up where you are. On-the-day coordination starts about six weeks before: you have planned it, and we take over the running of it. The Running Order on the home page shows which parts each one carries.' },
            { question: 'How far ahead should we get in touch?', answer: 'For full planning of a wedding, often a year or more; for a party or a dinner, a few months is usually enough. On-the-day coordination needs about six weeks. Ask anyway — if a date is close, we will say honestly what is still possible.' },
            { question: 'Do you charge a percentage or a fixed fee?', answer: 'Every proposal sets out our fee in writing before you agree to anything. Ask us how we charge for the kind of help you need.' },
            { question: 'Can you find us a venue?', answer: 'Yes — from your numbers, your date and the feeling you want, we draw up a short list, check what each place allows and arrange visits. We never book a venue on your behalf without your say-so.' },
            { question: 'Are you insured?', answer: 'Ask us for the details of our cover in writing with your proposal. Venues usually ask for every supplier’s insurance, and we keep those documents together for you.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a request through this website, we receive what you enter: your name, your email address and/or phone number, where the event might be, your answers about it (the occasion, roughly how many guests, a preferred date, the venue and a budget band) and any notes. We use them only to reply to you and to prepare a proposal.\n\nWe do not ask for payment details, ID documents, or the names and details of your guests — please do not put them in the notes.\n\nYour request is stored in this website’s own database, which only the owners of the business can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the request form does not save what you type in your browser.\n\nWe keep requests for as long as we need them to reply, to prepare a proposal and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Events, planned from the first idea to the last carriage.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional, e.g. your company name and registration number. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        { id: 'seo.description', type: 'longText', label: 'Home page description', default: 'Event planning and design: full and partial planning, on-the-day coordination, design and styling, venue search and planning sessions for weddings, celebrations, dinners and company events.', maxLength: 300, help: 'What search results show under your name: one or two plain sentences.' },
      ],
    },
  ],
});

export default siteContent;
