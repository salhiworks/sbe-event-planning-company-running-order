// Halfpast's colours: the light of one evening, from late afternoon to after
// midnight. The page steps through it section by section (linen → champagne →
// dusk → claret → midnight); DESIGN.md, "Palette".
//  - ACCENTS colour buttons and links on the light grounds. Each keeps white
//    text readable on it and stays readable as text on linen (#f6f1e9),
//    champagne (#eee3d2) and dusk (#e7d4ca) — WCAG AA, 4.5:1 or more. Measured
//    ratios beside each: as text on linen / champagne / dusk / white text on
//    the accent. The owner picks one in the dashboard and nothing else.
//  - On the claret and midnight grounds, buttons are candle gold with
//    midnight text (9.71:1) and links are candle gold, whatever the accent, so
//    no accent ever has to stand on a dark ground.

export const ACCENTS = [
  { value: '#8a2638', label: 'Claret' }, // 7.73 / 6.85 / 6.07 / 8.70
  { value: '#283a6b', label: 'Midnight blue' }, // 9.79 / 8.68 / 7.69 / 11.01
  { value: '#22513f', label: 'Bottle green' }, // 8.06 / 7.15 / 6.33 / 9.06
  { value: '#7a4a1c', label: 'Bronze' }, // 6.61 / 5.86 / 5.19 / 7.44
  { value: '#221d24', label: 'Ink' }, // 14.72 / 13.04 / 11.56 / 16.55
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** A darker shade of an approved accent for hover and pressed states. */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * 0.78);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}
