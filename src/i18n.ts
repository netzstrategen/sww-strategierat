// Zweisprachigkeit: Deutsch ist die Hauptsprache, Englisch liegt unter /en/.
// Jede deutsche Seite hat genau eine englische Entsprechung. Die Tabelle steuert
// den Sprachumschalter im Kopf und die hreflang-Verweise.
export type Lang = 'de' | 'en';

export const ROUTES: [string, string][] = [
  ['/', '/en/'],
  ['/leitbild/', '/en/principles/'],
  ['/satzung/', '/en/statutes/'],
  ['/gremium/', '/en/members/'],
  ['/standort/', '/en/karlsruhe/'],
  ['/impressum/', '/en/legal-notice/'],
  ['/datenschutz/', '/en/privacy/'],
];

export const langOf = (path: string): Lang => (path === '/en/' || path.startsWith('/en/') ? 'en' : 'de');

/** Gegenstück einer Seite in der anderen Sprache, oder die Startseite, wenn es keins gibt. */
export function counterpart(path: string): string {
  const lang = langOf(path);
  const hit = ROUTES.find(([de, en]) => (lang === 'de' ? de : en) === path);
  if (hit) return lang === 'de' ? hit[1] : hit[0];
  return lang === 'de' ? '/en/' : '/';
}

export const href = (lang: Lang, dePath: string) =>
  lang === 'de' ? dePath : (ROUTES.find(([d]) => d === dePath)?.[1] ?? '/en/');

export const UI = {
  de: {
    site: 'Strategierat Karlsruhe',
    description:
      'Der Strategierat Wirtschaft & Wissenschaft Karlsruhe: 27 Entscheidungsträgerinnen und Entscheidungsträger aus Wirtschaft, Wissenschaft und gesellschaftlichen Institutionen beraten sich mit der Stadtverwaltung.',
    brandLabel: 'Strategierat Wirtschaft & Wissenschaft Karlsruhe, zur Startseite',
    nav: 'Hauptnavigation',
    langNav: 'Sprache',
    other: { code: 'EN', label: 'English version', lang: 'en' },
    items: [
      ['/', 'Der Rat'],
      ['/leitbild/', 'Leitbild'],
      ['/satzung/', 'Satzung'],
      ['/gremium/', 'Gremium'],
      ['/standort/', 'Standort'],
    ],
    footer: [
      ['/leitbild/', 'Leitbild'],
      ['/satzung/', 'Satzung'],
      ['/gremium/', 'Gremium'],
      ['/standort/', 'Standort'],
      ['/impressum/', 'Impressum'],
      ['/datenschutz/', 'Datenschutz'],
    ],
    stand: 'Stand',
    locale: 'de_DE',
  },
  en: {
    site: 'Strategy Council Karlsruhe',
    description:
      'The Strategierat Wirtschaft & Wissenschaft Karlsruhe: 27 decision-makers from business, science and civic institutions and the city administration advise each other.',
    brandLabel: 'Strategierat Wirtschaft & Wissenschaft Karlsruhe, to the English home page',
    nav: 'Main navigation',
    langNav: 'Language',
    other: { code: 'DE', label: 'Deutsche Fassung', lang: 'de' },
    items: [
      ['/', 'Council'],
      ['/leitbild/', 'Principles'],
      ['/satzung/', 'Statutes'],
      ['/gremium/', 'Members'],
      ['/standort/', 'Karlsruhe'],
    ],
    footer: [
      ['/leitbild/', 'Principles'],
      ['/satzung/', 'Statutes'],
      ['/gremium/', 'Members'],
      ['/standort/', 'Karlsruhe'],
      ['/impressum/', 'Legal notice'],
      ['/datenschutz/', 'Privacy'],
    ],
    stand: 'As of',
    locale: 'en_GB',
  },
} as const;

/** Datum im Format der Sprache: 29.11.2026 bzw. 29 November 2026. */
export function date(lang: Lang, d: string): string {
  if (lang === 'de') return d;
  const m = d.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  if (!m) return d;
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${Number(m[1])} ${months[Number(m[2]) - 1]} ${m[3]}`;
}

/** Zahlen: 1.234,5 auf Deutsch, 1,234.5 auf Englisch. */
export const num = (lang: Lang, n: number) => n.toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB');

/** Übersetzt einen Eintrag aus gremium.json; fehlt die Übersetzung, bleibt der deutsche Text. */
export function tr(lang: Lang, map: Record<string, string>, s: string | null | undefined): string {
  if (!s) return '';
  return lang === 'de' ? s : (map[s] ?? s);
}
