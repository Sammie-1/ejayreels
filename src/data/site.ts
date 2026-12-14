export const site = {
  name: 'ejayreels',
  description:
    'Wedding and event content videographers covering Lagos, Ibadan, Oyo, Ilorin, Ogbomosho, Ogun and Osun. Tell the team your date on WhatsApp and get a quote.',
  whatsapp: '2349046725927',
  phoneDisplay: '0904 672 5927',
  phoneHref: 'tel:+2349046725927',
  tiktok: 'https://www.tiktok.com/@ejayreels',
  instagram: 'https://www.instagram.com/ejayreels/',
  cities: ['Lagos', 'Ibadan', 'Oyo', 'Ilorin', 'Ogbomosho', 'Ogun', 'Osun'],
};

export const nav = [
  { href: '/work/', label: 'Work' },
  { href: '/services/', label: 'Services' },
  { href: '/about/', label: 'About' },
];

export interface Service {
  slug: string;
  name: string;
  /** How the service is named inside the WhatsApp message. */
  brief: string;
  summary: string;
  covers: string[];
}

export const services: Service[] = [
  {
    slug: 'wedding',
    name: 'Weddings',
    brief: 'Wedding coverage',
    summary:
      'Traditional, white and civil ceremonies, from the prep shoot to the last dance. The clips people replay come from here: the groomsmen, the first dance, the guest nobody expected.',
    covers: ['Traditional engagement', 'White wedding', 'Civil wedding', 'Prep shoot', 'Reception and after-party'],
  },
  {
    slug: 'celebration',
    name: 'Celebrations',
    brief: 'Celebration coverage',
    summary:
      'Birthdays, naming ceremonies, bridal showers, picnics and get-togethers, filmed for the people who were there and the ones who missed it.',
    covers: ['Birthdays', 'Naming ceremonies', 'Bridal showers', 'Picnics and get-togethers'],
  },
  {
    slug: 'burial',
    name: 'Burials and memorials',
    brief: 'Burial or memorial coverage',
    summary:
      'Quiet, respectful coverage from the lying-in-state and wake-keep to the service and reception, so the family has something to keep and to send to relatives abroad. One burial highlight was filmed across three programmes and three venues in a single day.',
    covers: ['Lying-in-state and wake-keep', 'Service of songs', 'Funeral service and interment', 'Reception'],
  },
  {
    slug: 'church',
    name: 'Church concerts and programmes',
    brief: 'Church concert or programme coverage',
    summary:
      'Worship concerts, thanksgiving services and fellowship dinners, filmed from the floor and the stage so the reel carries the sound of the room as well as the sight of it.',
    covers: ['Worship and praise concerts', 'Thanksgiving services', 'Fellowship dinners', 'Anniversaries and special programmes'],
  },
  {
    slug: 'school',
    name: 'School events',
    brief: 'School event coverage',
    summary:
      'Graduations, final-year week, jersey day and class reunions. One set from 1995 booked a highlight of their 30th anniversary; 84,500 people have watched it.',
    covers: ['Graduation and prize-giving', 'Final-year week and jersey day', 'Dinner nights', 'Reunions and anniversaries'],
  },
  {
    slug: 'brand',
    name: 'Brand, fashion and lifestyle',
    brief: 'Brand, fashion or lifestyle content',
    summary:
      'Store openings, lookbooks and content days, shot vertical for Instagram and TikTok so the footage is ready to post the day it lands.',
    covers: ['Store openings and launches', 'Fashion and lookbook shoots', 'Lifestyle content days', 'Product and showroom walk-throughs'],
  },
  {
    slug: 'public',
    name: 'Public events',
    brief: 'Public event coverage',
    summary:
      'Awareness programmes, concerts, community gatherings and large outdoor events, where the crowd is part of the story and the reel has to explain what the day was for.',
    covers: ['Awareness and outreach programmes', 'Concerts and shows', 'Community and civic gatherings'],
  },
];

/** What a booking produces: the kinds of video the team makes from an event. */
export interface Format {
  slug: string;
  name: string;
  summary: string;
}

export const formats: Format[] = [
  {
    slug: 'highlights',
    name: 'Event highlights',
    summary:
      'The day told in order, in a minute or three: arrivals, the ceremony, the speeches, the dance floor. Someone who missed it can follow what happened.',
  },
  {
    slug: 'reels',
    name: 'Short-form reels',
    summary:
      'Single moments cut for Instagram, TikTok and WhatsApp status: an entrance, a spray, a line from the MC. These are the clips that travel. One has passed 2.6 million views.',
  },
  {
    slug: 'bts',
    name: 'Behind-the-scenes content',
    summary:
      'The part guests never see: the prep, the set-up and the crew at work. It shows how the day came together, and couples and vendors both post it.',
  },
  {
    slug: 'transitions',
    name: 'Transitions and trending wedding content',
    summary:
      'Outfit changes, reveals and the sounds everyone is using that month, planned with you beforehand and shot on the day between the main moments.',
  },
  {
    slug: 'decoration',
    name: 'Venue and decoration cinematics',
    summary:
      'Slow passes through the hall before the guests arrive: the stage, the tables, the lights, the details. For decorators and planners as much as for the couple.',
  },
  {
    slug: 'brand-content',
    name: 'Brand and lifestyle content',
    summary:
      'Vertical content for a shop, a label or a personal page: launch reels, lookbooks and day-in-the-life pieces, delivered ready to post.',
  },
];

export const consultation = {
  slug: 'consultation',
  name: 'Free consultation call',
  brief: 'A free consultation call',
};
