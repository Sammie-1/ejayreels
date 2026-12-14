import { byId, type Clip } from './clips';

// Samples for the services page, grouped the way the team grouped them. Each plays its own
// file from public/clips/ with the original sound. A clip longer than about a minute is cut
// to its first 30 seconds (excerpt: true) and links to the full video where it was posted.

interface Options {
  excerpt?: boolean;
  /** TikTok view count, shown only where it says something. Read on 14 Dec 2026. */
  views?: string;
}

const make = (source: Clip['source']) => (id: string, title: string, options: Options = {}): Clip => ({
  id,
  title,
  source,
  file: `/clips/${id}.mp4`,
  ...options,
});

const ig = make('instagram');
const tt = make(undefined);

/** Keyed by service slug in site.ts. */
export const serviceSamples: Record<string, Clip[]> = {
  wedding: [
    ig('DdVnb25Cj88', 'The couple, in purple and sky blue'),
    ig('DZ-jA3DCK8g', 'Oyinkansola, the bride'),
    ig('DeupmSlRRQB', 'Olajumoke and Olanrewaju'),
  ],
  celebration: [
    tt('7571746207425432839', 'Birthday reels for an Omo Oba', { views: '6,392' }),
    ig('DZPhekSi_hU', 'A family celebrates “their precious gift”', { excerpt: true }),
    ig('DfBp2L9IKlD', 'Cita Energies at 20: the anniversary party', { excerpt: true }),
  ],
  burial: [
    tt('7539171326225812752', 'A burial filmed across three venues in one day', { excerpt: true, views: '64,000' }),
    ig('DY6-NqsCLuf', 'Lying-in-state and wake-keep', { excerpt: true }),
    ig('Dcl4prHCnwp', 'A burial reception', { excerpt: true }),
  ],
  church: [
    ig('DeZwrz6iXcK', 'Worship and Praise Xperience, the UI edition', { excerpt: true }),
    tt('7540369254177066256', 'Final-year thanksgiving service, class of ’25', { excerpt: true, views: '7,124' }),
    ig('DbYZI4xC0PX', 'The Ebenezer Family dinner'),
  ],
  school: [
    ig('DaLmktPiM5r', 'Best graduating student at Dowen College, Lagos', { excerpt: true }),
    byId('7564723934340418823'),
    tt('7709777440444255509', 'Colour day: a JSS1 student’s outfit gets its own shoot', { views: '10,100' }),
  ],
  brand: [
    tt('7599936404189187349', 'D’House of Bees: the brand shoot', { excerpt: true, views: '10,700' }),
    tt('7602918697673461013', 'D’House of Bees: the store launch', { excerpt: true }),
    tt('7661164526905183508', 'Three friends, one lifestyle reel'),
  ],
  public: [ig('DeryebYxifw', 'An awareness programme on human trafficking and child abuse', { excerpt: true })],
};

/** Keyed by format slug in site.ts. */
export const formatSamples: Record<string, Clip[]> = {
  highlights: [
    ig('DZ73sTYiLif', 'Oyinkansola and Oladipupo’s traditional wedding'),
    byId('7637338093913263381'),
    byId('7681961104137899284'),
  ],
  reels: [
    ig('DaBDErnizno', 'The groomsmen'),
    ig('DdlQQCOCJiM', 'After-party ready'),
    tt('7686886411265379604', 'A Yoruba bride in her glory'),
  ],
  bts: [
    ig('DgKIds3x1wW', 'Who shoots the couple, holds the fan and fixes the pose'),
    ig('Dfj8xnPRWq1', 'Directing a couple’s shot'),
    ig('DS4QbPOAhQN', 'Wedding decor going up overnight, for Prime Decors'),
  ],
  transitions: [
    ig('De05WqyxBNF', 'From Miss to Mrs'),
    ig('Dfc6lAQx57A', 'Bridal transition: Ayooluwa'),
    ig('DUz0quigqRE', 'Bridal transition: Modupe'),
  ],
  decoration: [
    ig('De8qEwOxenl', 'Decor details at Zlatan and Davita’s wedding'),
    ig('DS9eexhgpQ-', 'Decor details for Prime Decors'),
    ig('DSnfkxojMMc', 'A set-up for Gifts Packaging and Events', { excerpt: true }),
  ],
  'brand-content': [
    ig('Dd3nWlsCz8z', '“Queen of her own dynasty”: a fashion reel'),
    tt('7671904391615483156', 'A fashion parade'),
    ig('DV-jjRAArSI', 'A beach lifestyle shoot'),
  ],
};

/** Review reels the team posted on Instagram: client messages and voice notes. */
export const reviewReels: Clip[] = [
  ig('DNP3NE3ibhP', 'Mrs Naomi’s voice note'),
  ig('DcnrZWEiJHO', 'Mrs Adaranijo’s voice note'),
  ig('DZxeBFCinHf', 'Messages after a bridal shower'),
  ig('DOoxsuDAtvt', 'Mirah’s Kitchen, on their content reel'),
];
