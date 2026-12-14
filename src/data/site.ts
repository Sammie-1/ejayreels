export const site = {
  name: 'ejayreels',
  description:
    'Wedding and event content videographers covering Lagos, Ibadan, Oyo, Ilorin, Ogbomosho and Osun. Tell the team your date on WhatsApp and get a quote.',
  whatsapp: '2349046725927',
  phoneDisplay: '0904 672 5927',
  phoneHref: 'tel:+2349046725927',
  tiktok: 'https://www.tiktok.com/@ejayreels',
  instagram: 'https://www.instagram.com/ejayreels/',
  cities: ['Lagos', 'Ibadan', 'Oyo', 'Ilorin', 'Ogbomosho', 'Osun'],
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
    slug: 'church-school',
    name: 'Church and school events',
    brief: 'Church or school event coverage',
    summary:
      'Dinner nights, final-year week, anniversaries and class reunions. One set from 1995 booked a highlight of their 30th anniversary; 84,500 people have watched it.',
    covers: ['Church programmes and dinner nights', 'Final-year week and jersey day', 'Reunions and anniversaries'],
  },
  {
    slug: 'brand',
    name: 'Brand, fashion and lifestyle',
    brief: 'Brand or fashion content',
    summary:
      'Store openings, lookbooks and product days, shot vertical for Instagram and TikTok so the footage is ready to post.',
    covers: ['Store openings', 'Fashion and lookbook shoots', 'Lifestyle content days'],
  },
  {
    slug: 'burial',
    name: 'Burials and memorials',
    brief: 'Burial or memorial coverage',
    summary:
      'Quiet, respectful coverage of a service and reception, so the family has something to keep and to send to relatives abroad.',
    covers: ['Service of songs', 'Funeral service', 'Reception'],
  },
  {
    slug: 'public',
    name: 'Public events',
    brief: 'Public event coverage',
    summary:
      'Concerts, community gatherings, rallies and large outdoor programmes where one camera is not enough and the crowd is part of the story.',
    covers: ['Concerts and shows', 'Community and civic gatherings', 'Large outdoor programmes'],
  },
];

export const consultation = {
  slug: 'consultation',
  name: 'Free consultation call',
  brief: 'A free consultation call',
};
