export type Category = 'Weddings' | 'Celebrity weddings' | 'School and reunions';

export interface Clip {
  /** TikTok video id, or the Instagram reel code when source is 'instagram'. */
  id: string;
  title: string;
  /** Where the original is posted. TikTok unless stated. */
  source?: 'instagram';
  /** Reel wall filter. Samples on the services page have none. */
  category?: Category;
  /** View count on TikTok, read on 13 Dec 2026. Instagram does not publish one. */
  views?: string;
  /** True when the site's file is the opening of a longer video. */
  excerpt?: boolean;
  /** Optional local MP4 in public/clips/. When set, the site plays it instead of TikTok's player. */
  file?: string;
}

export const categories: Category[] = ['Weddings', 'Celebrity weddings', 'School and reunions'];

/** Ordered by TikTok views, highest first. Each plays its own file from public/clips/, sound included. */
export const clips: Clip[] = ([
  { id: '7547428364466916615', title: 'The groomsmen take on the MC', category: 'Weddings', views: '2.6 million' },
  { id: '7700494662208933140', title: 'Zlatan and Davita’s wedding party', category: 'Celebrity weddings', views: '1.2 million' },
  { id: '7700484763194297621', title: 'On the floor at #DDTheUnion', category: 'Celebrity weddings', views: '612,700' },
  { id: '7681961104137899284', title: 'A sister flies in from the UK to surprise the groom', category: 'Weddings', views: '168,600' },
  { id: '7700547639716154644', title: 'Zlatan and Davita’s first dance', category: 'Celebrity weddings', views: '131,300' },
  { id: '7564723934340418823', title: 'FGGC Oyo class of ’95 at their 30th anniversary', category: 'School and reunions', views: '84,500' },
  { id: '7525035460146564358', title: 'Ojúde Aláṣà with LAUTECH Anatomy class of ’25', category: 'School and reunions', views: '45,900' },
  { id: '7552064261455973650', title: 'Deyemi Okanlawon walks in on the prep shoot', category: 'Weddings', views: '40,400' },
  { id: '7522785844206275845', title: 'Jersey day with LAUTECH Anatomy class of ’25', category: 'School and reunions', views: '23,400' },
  { id: '7637338093913263381', title: 'Peace and Olumide’s civil wedding', category: 'Weddings', views: '9,884' },
] as Clip[]).map((clip) => ({ ...clip, file: `/clips/${clip.id}.mp4` }));

export const poster = (clip: Clip) => `/covers/${clip.id}.webp`;
export const sourceName = (clip: Clip) => (clip.source === 'instagram' ? 'Instagram' : 'TikTok');
export const sourceUrl = (clip: Clip) =>
  clip.source === 'instagram'
    ? `https://www.instagram.com/reel/${clip.id}/`
    : `https://www.tiktok.com/@ejayreels/video/${clip.id}`;

export const byId = (id: string) => clips.find((c) => c.id === id)!;
