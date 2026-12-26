/**
 * Centralized, editable content configuration for Nikoms Event Centre.
 *
 * All 12 original uploaded Nikoms Event Centre photographs live together in the
 * central Gallery section (no separate category filters or duplicate collections).
 */

export interface BrandConfig {
  name: string;
  shortName: string;
  tagline: string;
  heroHeadline: string;
  heroSubline: string;
  address: string;
  shortLocation: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsappNumber: string; // International format without + or spaces
  maxCapacity: number;
  googleMapsUrl: string;
  /** Official Nikoms Event Centre circular logo emblem */
  logoSrc: string;
  socialLinks: {
    label: string;
    href: string;
    handle: string;
  }[];
}

export interface VenueSpace {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
}

export interface EventCategory {
  id: string;
  number: string;
  title: string;
  description: string;
  setupNote: string;
}

export interface AmenityItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  fit?: 'cover' | 'contain';
  bgTone?: string;
}

export const BRAND: BrandConfig = {
  name: 'Nikoms Event Centre',
  shortName: 'Nikoms',
  tagline: 'Where Celebrations Come Alive.',
  heroHeadline: 'Every Great Celebration Deserves an Extraordinary Setting.',
  heroSubline:
    'A versatile 1,000-guest event venue at 1, Taylor Off Edmund Crescent, Yaba, Lagos — built for unforgettable weddings, milestone celebrations, corporate gatherings, and more.',
  address: '1, Taylor Off Edmund Crescent, Behind Presbyterian Church, Yaba, Lagos',
  shortLocation: 'Yaba, Lagos',
  phoneDisplay: '08166873941',
  phoneTel: '+2348166873941',
  whatsappNumber: '2348166873941',
  maxCapacity: 1000,
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nikoms+Events+Centre+1+Taylor+Drive+Off+Edmund+Crescent+Yaba+Lagos+Nigeria',
  logoSrc: '/assets/nikoms-logo-crest.png',
  socialLinks: [
    { label: 'Instagram', href: '#', handle: '@nikomseventcentre' },
    { label: 'Facebook', href: '#', handle: 'Nikoms Event Centre' },
    { label: 'X (Twitter)', href: '#', handle: '@nikomsevents' },
  ],
};

export const HERO_IMAGE = '/assets/nikoms-hall-gold.jpg';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Event Spaces', href: '#venue' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Make Reservation', href: '#reserve' },
  { label: 'Contact', href: '#location' },
];

export const VENUE_SPACES: VenueSpace[] = [
  {
    id: 'event-hall',
    number: '01',
    title: 'The Grand Event Hall',
    subtitle: 'Air-conditioned indoor hall · Up to 1,000 guests',
    description:
      'Gleaming tiled floors, sweeping draped ceilings, standing air conditioners, and generous round-table capacity adapt smoothly to any celebration palette.',
    details: ['Climate-controlled interior', 'Custom ceiling drapery & lighting', 'Full standing AC coverage'],
  },
  {
    id: 'stage-area',
    number: '02',
    title: 'Elevated Stage & Lighting Rig',
    subtitle: 'Wide focal platform · Dual side steps',
    description:
      'An elevated white stage framed by an overhead lighting truss and central aisle sightlines for keynotes, couples, live bands, and award presentations.',
    details: ['Overhead truss lighting ready', 'Central procession aisle view', 'Ideal for live music & AV setups'],
  },
  {
    id: 'banquet-layouts',
    number: '03',
    title: 'Flexible Banquet Arrangements',
    subtitle: 'Round tables · Custom theme colours',
    description:
      'From champagne gold drapery and clear chiavari chairs to botanical emerald or royal purple themes, the neutral hall interior transforms cleanly for every occasion.',
    details: ['Banquet, cocktail, or theatre seating', 'Spacious catering & guest flow', 'Chandelier ceiling ambience'],
  },
  {
    id: 'dance-floor',
    number: '04',
    title: 'Central Dance Floor',
    subtitle: 'Live bands · DJs · Special-effects ready',
    description:
      'Room at the heart of the hall for spirited receptions, low-lying cloud effects, cold sparks, and live entertainment under high draped ceilings.',
    details: ['Spacious centre floor plan', 'Band & DJ equipment space', 'Memorable couple & guest entrances'],
  },
  {
    id: 'outdoor-canopy',
    number: '05',
    title: 'Outdoor Canopy Space',
    subtitle: 'Paved forecourt · White tent ready',
    description:
      'Dedicated paved outdoor area right beside the hall building supporting white canopy tents for guest reception, overflow seating, and vendor staging.',
    details: ['Direct adjacency to main hall', 'Supports white canopy tents', 'Convenient catering load-in'],
  },
  {
    id: 'parking-access',
    number: '06',
    title: 'On-Site & Accessible Parking',
    subtitle: 'Ground-level arrival · Taylor Drive, Yaba',
    description:
      'Convenient vehicle parking right on the premises beside the hall entrance, making arrivals smooth for elders, guests, and event vendors.',
    details: ['On-site paved parking lot', 'Ground-level accessible entry', 'Straightforward Yaba access'],
  },
];

export const EVENT_CATEGORIES: EventCategory[] = [
  {
    id: 'weddings',
    number: '01',
    title: 'Weddings & Receptions',
    description: 'Traditional engagements, white wedding receptions, and unforgettable first dances staged inside our draped hall.',
    setupNote: 'Banquet layout · Dance floor · Bridal stage',
  },
  {
    id: 'birthdays',
    number: '02',
    title: 'Birthday Celebrations',
    description: 'Milestone birthdays, anniversaries, and packed family banquets dressed in your chosen colours and lighting.',
    setupNote: 'Seated dining · Live DJ & entertainment space',
  },
  {
    id: 'corporate',
    number: '03',
    title: 'Corporate Events',
    description: 'Seminars, AGMs, product launches, and executive dinners supported by backup power and air conditioning.',
    setupNote: 'Stage & lighting rig · Standby generator',
  },
  {
    id: 'conferences',
    number: '04',
    title: 'Conferences',
    description: 'Full-day summits, workshops, and seminars with uninterrupted air conditioning and accessible parking.',
    setupNote: 'Theatre or round-table seating · Up to 1,000 guests',
  },
  {
    id: 'religious',
    number: '05',
    title: 'Religious Gatherings',
    description: 'Thanksgiving services, church conventions, and fellowship retreats welcoming large congregations comfortably.',
    setupNote: 'Wide seating spans · Elevated pulpit stage',
  },
  {
    id: 'galas',
    number: '06',
    title: 'Gala Dinners & Awards',
    description: 'Formal banquets, fundraising dinners, and award ceremonies with an elevated stage and glowing décor.',
    setupNote: 'Round-table service · Overhead truss lighting',
  },
  {
    id: 'concerts',
    number: '07',
    title: 'Concerts & Exhibitions',
    description: 'Live performances, cultural showcases, trade fairs, and exhibitions with open-floor flexibility.',
    setupNote: 'Open-floor versatility · Load-in friendly',
  },
  {
    id: 'burials',
    number: '08',
    title: 'Burial Ceremonies',
    description: 'Dignified, spacious celebration-of-life receptions offering comfortable seating, running water, and on-site parking.',
    setupNote: 'Respectful aisle & banquet setup · Ample parking',
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'capacity',
    number: '01',
    title: 'Capacity for Up to 1,000 Guests',
    description: 'Generous floor proportions accommodate grand Lagos celebrations and conventions.',
  },
  {
    id: 'air-conditioning',
    number: '02',
    title: 'Air Conditioning',
    description: 'Standing indoor air-conditioning units keep guests comfortable throughout the event.',
  },
  {
    id: 'backup-power',
    number: '03',
    title: 'Generator & Backup Power',
    description: 'Dedicated standby generation ensures uninterrupted lighting, sound, and cooling.',
  },
  {
    id: 'parking',
    number: '04',
    title: 'On-Site Parking',
    description: 'Convenient vehicle parking space directly beside the hall for guests and vendors.',
  },
  {
    id: 'water',
    number: '05',
    title: 'Borehole & Running Water',
    description: 'Reliable on-site borehole and steady running water supply supporting the venue.',
  },
  {
    id: 'indoor-hall',
    number: '06',
    title: 'Indoor Event Hall',
    description: 'Weather-proof, elegantly draped enclosed hall ready for any celebration theme.',
  },
  {
    id: 'accessible-parking',
    number: '07',
    title: 'Accessible Parking',
    description: 'Ground-level parking access beside the entrance supporting elders and mobility needs.',
  },
];

/**
 * All 12 original uploaded Nikoms Event Centre photographs displayed together
 * in one unified central Gallery grid (no category divisions or filters).
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'photo-01',
    title: 'Champagne Gold Grand Hall',
    caption: 'Sweeping gold ceiling drapery, clear chiavari chairs, and stage LED screen inside Nikoms.',
    image: '/assets/nikoms-hall-gold.jpg',
    alt: 'Nikoms Event Centre grand hall styled with champagne gold drapes and clear chiavari chairs',
  },
  {
    id: 'photo-02',
    title: 'First Dance & Cold Sparks',
    caption: 'A real wedding reception first dance captured under the draped Nikoms ceiling.',
    image: '/assets/nikoms-wedding-sparks.jpg',
    alt: 'Real bride and groom first dance with cold sparks at Nikoms Event Centre',
  },
  {
    id: 'photo-03',
    title: 'Ivory & Gold Floral Banquet',
    caption: 'Feathered white floral towers, chandeliers, and ivory-and-gold banquet seating.',
    image: '/assets/aistudio/image_a26832bf.png',
    alt: 'Ivory and gold banquet dining hall setup with chandeliers and floral towers',
  },
  {
    id: 'photo-04',
    title: 'Royal Purple Celebration',
    caption: 'Packed guest seating with purple ceiling swags, gold chiavari chairs, and floral arch.',
    image: '/assets/nikoms-purple-celebration.jpg',
    alt: 'Guests seated inside Nikoms Event Centre decorated with purple and white drapery',
  },
  {
    id: 'photo-05',
    title: 'Elevated Stage & Lighting Rig',
    caption: 'Wide stage platform, overhead lighting truss, and red-carpet aisle sightlines.',
    image: '/assets/aistudio/image_5def3616.png',
    alt: 'Wide view of the elevated stage and overhead lighting truss inside Nikoms Event Centre',
  },
  {
    id: 'photo-06',
    title: 'Botanical Emerald Reception',
    caption: 'Emerald round-table linens, wooden cross-back chairs, and hanging greenery canopy.',
    image: '/assets/aistudio/image_a597944f.png',
    alt: 'Emerald green botanical banquet reception setup inside Nikoms Event Centre',
  },
  {
    id: 'photo-07',
    title: 'Evening Greenery & Beam Lighting',
    caption: 'Hanging foliage with woven pendants and moving beam lights during an evening celebration.',
    image: '/assets/aistudio/image_fc955096.png',
    alt: 'Hanging greenery canopy and moving beam lights during a real celebration at Nikoms Event Centre',
    fit: 'contain',
    bgTone: 'bg-[#211517]',
  },
  {
    id: 'photo-08',
    title: 'Celebration of Life Walkway',
    caption: 'Ivory carpet aisle lined with white geometric floral stands and golden banquet seating.',
    image: '/assets/aistudio/image_94d9c831.png',
    alt: 'Ivory aisle walkway and floral stands arranged for a celebration-of-life reception at Nikoms',
  },
  {
    id: 'photo-09',
    title: 'Chandelier Hall & Green Aisle',
    caption: 'Wide draped interior featuring chandelier lighting, green carpet aisle, and round banquet tables.',
    image: '/assets/aistudio/image_df5a1c9c.png',
    alt: 'Wide view of Nikoms Event Centre with draped ceiling, chandeliers, and green aisle carpet',
  },
  {
    id: 'photo-10',
    title: 'Gold Charger Table Setting',
    caption: 'Close-up banquet table arrangement with gold charger plates, folded napkins, and floral centrepiece.',
    image: '/assets/aistudio/image_931cd9d1.png',
    alt: 'Square banquet table dressed with gold charger plates and white floral centrepiece',
  },
  {
    id: 'photo-11',
    title: 'On-Site Parking & Canopies',
    caption: 'Paved parking forecourt with white outdoor canopy tents beside the main event hall.',
    image: '/assets/aistudio/image_06bc75f1.png',
    alt: 'On-site vehicle parking and white canopy tents beside the Nikoms Event Centre building',
  },
  {
    id: 'photo-12',
    title: 'Official Venue Signboard',
    caption: '1, Taylor Off Edmund Crescent, Behind Presbyterian Church, Yaba, Lagos.',
    image: '/assets/nikoms-signboard.png',
    alt: 'Official Nikoms Events Centre signboard displaying the crest and Yaba Lagos address',
    fit: 'contain',
    bgTone: 'bg-[#E6EFF8]',
  },
];
