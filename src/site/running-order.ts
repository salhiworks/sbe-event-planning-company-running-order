// The Running Order — Halfpast's signature: an occasion's evening as a cue
// sheet, and for each kind of help (a service) which cues the planner carries
// and which stay the host's. The occasions and the kinds of help are fixed
// here (they map to the request form's event types and to service slugs);
// the cues, their words and who carries what are the owner's (content.ts,
// "The Running Order"). Pure functions: rendered the same at build time and in
// the browser.

export type OccasionId = 'wedding' | 'celebration' | 'dinner' | 'company' | 'launch';
export type ScopeId = 'full' | 'partial' | 'day' | 'styling';

export interface Occasion {
  id: OccasionId;
  /** The editor's name for the occasion (dashboard labels). */
  name: string;
  /** The default button label (owner-editable: `run.<id>.label`). */
  label: string;
  /** The request form's event_type option this occasion opens the form with. */
  eventType: string;
}

export const OCCASIONS: readonly Occasion[] = [
  { id: 'wedding', name: 'Wedding', label: 'A wedding', eventType: 'wedding' },
  { id: 'celebration', name: 'Celebration', label: 'A celebration', eventType: 'celebration' },
  { id: 'dinner', name: 'Private dinner', label: 'A private dinner', eventType: 'dinner' },
  { id: 'company', name: 'Company evening', label: 'A company evening', eventType: 'company-party' },
  { id: 'launch', name: 'Launch', label: 'A launch', eventType: 'launch' },
];

export interface Scope {
  id: ScopeId;
  /** Short name on the switch. */
  name: string;
  /** The service this kind of help is (a service the owner switched off hides its switch). */
  service: string;
  /** The default "when we come in" line (owner-editable: `run.join.<id>`). */
  join: string;
}

export const SCOPES: readonly Scope[] = [
  { id: 'full', name: 'Full planning', service: 'full-planning', join: 'From the first idea — often a year or more before a wedding, a few months before a party.' },
  { id: 'partial', name: 'Partial planning', service: 'partial-planning', join: 'Wherever you have got to — usually a few months before.' },
  { id: 'day', name: 'On the day', service: 'on-the-day', join: 'About six weeks before, with a handover of everything you have planned.' },
  { id: 'styling', name: 'Design and styling', service: 'design-styling', join: 'Once the date and the room are known.' },
];

export const scopeOfService = (slug: string): ScopeId | null => SCOPES.find((s) => s.service === slug)?.id ?? null;

export interface Cue {
  time: string;
  cue: string;
  note: string;
  /** Which kinds of help carry this cue. */
  carried: Record<ScopeId, boolean>;
  /** A clock time (18:30): the day itself; anything else is before the day. */
  onTheDay: boolean;
}

const CLOCK = /^\s*([01]?\d|2[0-3])[:.][0-5]\d\s*$/;

/** The occasion's cues from the resolved content values (empty items dropped). */
export function cuesOf(values: Record<string, unknown>, occasion: OccasionId): Cue[] {
  const raw = values[`run.${occasion}.cues`];
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => item as Record<string, unknown>)
    .filter((item) => typeof item.time === 'string' && typeof item.cue === 'string' && item.time.trim() && item.cue.trim())
    .map((item) => ({
      time: String(item.time).trim(),
      cue: String(item.cue).trim(),
      note: typeof item.note === 'string' ? item.note.trim() : '',
      carried: { full: item.full === true, partial: item.partial === true, day: item.day === true, styling: item.styling === true },
      onTheDay: CLOCK.test(String(item.time)),
    }));
}

export function occasionLabel(values: Record<string, unknown>, occasion: Occasion): string {
  const v = values[`run.${occasion.id}.label`];
  return typeof v === 'string' && v.trim() ? v.trim() : occasion.label;
}

/** The occasions that have cues, in order. */
export function occasionsWithCues(values: Record<string, unknown>): Occasion[] {
  return OCCASIONS.filter((o) => cuesOf(values, o.id).length > 0);
}

/** The kinds of help whose service is offered (published and active). */
export function offeredScopes(serviceSlugs: string[]): Scope[] {
  return SCOPES.filter((s) => serviceSlugs.includes(s.service));
}

/** "a wedding" → "wedding" (for "Ask about full planning for a wedding"). */
export const lowerFirst = (value: string) => value.charAt(0).toLowerCase() + value.slice(1);
