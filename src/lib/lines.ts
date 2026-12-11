// Line colors, shared by server-rendered chips and the browser (live arrivals).

/**
 * One color per line code. Chosen so lines that share a stop look clearly different,
 * and every color keeps white text at WCAG AA contrast (at least 4.5:1).
 */
const LINE_COLORS: Record<string, string> = {
  '01': '#0c4a6e',
  '02': '#1e3a8a',
  '03': '#3f6212',
  '04': '#2563eb',
  '05': '#6b7280',
  '06': '#854d0e',
  '07': '#b45309',
  '09': '#7c3aed',
  '10': '#a21caf',
  '11': '#581c87',
  '12': '#db2777',
  '14': '#b91c1c',
  '15': '#c2410c',
  '16': '#0f766e',
  '17': '#047857',
  '19': '#be123c',
  '20': '#0f172a',
  '21': '#57534e',
  '23': '#7c2d12',
  '31': '#7f1d1d',
  '50': '#831843',
  '91': '#0369a1',
  '92': '#4338ca',
  '93': '#134e4a',
};

/** Used for lines missing from LINE_COLORS (e.g. new lines from the live API). */
const FALLBACK_COLOR = '#334155';

/** Background color for a line's chip; always paired with white text. */
export function getLineColor(line: string): string {
  return LINE_COLORS[line] ?? FALLBACK_COLOR;
}

/** Material Symbols "directions_bus" (Apache 2.0), 24×24: reads well at small sizes. */
export const BUS_ICON_PATH =
  'M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z';
