import type { PageRoute } from '../types';
import { IMAGES } from './wanderlustData';

export const SITE_NAME = 'WANDERLUST';
export const SITE_ORIGIN = 'https://wanderlust.travel';
export const DEFAULT_OG_IMAGE = IMAGES.heroDaylight;
export const DEFAULT_OG_IMAGE_ALT =
  'Aerial view of an emerald tropical archipelago with misty peaks and turquoise coral lagoons at sunrise';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface ArticleSeoMeta {
  authorName: string;
  authorRole: string;
  datePublished: string;
  dateModified: string;
  section: string;
  readingTimeMinutes: number;
  locationName: string;
  geo: { lat: number; lng: number };
}

export interface RouteSeoConfig {
  route: PageRoute;
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  breadcrumbs: BreadcrumbItem[];
  faqs: FaqItem[];
  article?: ArticleSeoMeta;
}

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  destinations: '/destinations',
  stories: '/stories',
  packages: '/packages',
  'dispatch-zermatt': '/stories/zermatt',
  'dispatch-bali': '/stories/bali',
  'dispatch-japan': '/stories/japan',
};

/**
 * Legacy and alias paths mapped to clean, lowercase, hyphenated canonical routes.
 * Used with history.replaceState on SPA entry and mirrored in /public/_redirects for 301 HTTP redirects.
 */
export const LEGACY_REDIRECTS: Record<string, PageRoute> = {
  '/home': 'home',
  '/index.html': 'home',
  '/explore': 'destinations',
  '/explore-destinations': 'destinations',
  '/blogs': 'stories',
  '/blog': 'stories',
  '/journal': 'stories',
  '/travel-packages': 'packages',
  '/packages/all': 'packages',
  '/blog/switzerland': 'dispatch-zermatt',
  '/blog/zermatt': 'dispatch-zermatt',
  '/stories/switzerland': 'dispatch-zermatt',
  '/blog/bali': 'dispatch-bali',
  '/blog/ubud': 'dispatch-bali',
  '/stories/ubud': 'dispatch-bali',
  '/blog/japan': 'dispatch-japan',
  '/blog/kyoto': 'dispatch-japan',
  '/stories/kyoto': 'dispatch-japan',
  '/WANDERLUST___Daylight_Coastal_Variant.html': 'home',
  '/WANDERLUST___Explore_Destinations.html': 'destinations',
  '/WANDERLUST___Destination_Blogs.html': 'stories',
  '/WANDERLUST___Travel_Packages.html': 'packages',
  '/WANDERLUST___Zermatt_Alpine_Dispatch.html': 'dispatch-zermatt',
  '/WANDERLUST___Ubud___Nusa_Penida_Dispatch.html': 'dispatch-bali',
  '/WANDERLUST___Kyoto___Fuji_Dispatch.html': 'dispatch-japan',
};

export const TRUSTED_EXTERNAL_RESOURCES: Record<
  'switzerland' | 'bali' | 'japan' | 'maldives' | 'italy' | 'dubai',
  { label: string; url: string }
> = {
  switzerland: {
    label: 'Official Switzerland Tourism',
    url: 'https://www.myswitzerland.com/en-us/',
  },
  bali: {
    label: 'UNESCO Subak Cultural Landscape',
    url: 'https://whc.unesco.org/en/list/1194/',
  },
  japan: {
    label: 'Japan National Tourism Organization',
    url: 'https://www.japan.travel/en/',
  },
  maldives: {
    label: 'Official Visit Maldives Guide',
    url: 'https://visitmaldives.com/en',
  },
  italy: {
    label: 'Official Italia Tourism Portal',
    url: 'https://www.italia.it/en',
  },
  dubai: {
    label: 'Official Visit Dubai Guide',
    url: 'https://www.visitdubai.com/en',
  },
};

export const ROUTE_SEO: Record<PageRoute, RouteSeoConfig> = {
  home: {
    route: 'home',
    path: '/',
    title: 'Luxury Travel Guides & Bespoke Expeditions | WANDERLUST',
    description:
      'Plan bespoke luxury travel across Switzerland, Bali, Japan, Maldives, Dubai, and Italy. Compare curated itineraries, travel styles, and field dispatches.',
    keywords:
      'luxury travel planner, bespoke expeditions, curated travel packages, Switzerland tours, Bali retreats, Kyoto Fuji travel guide, Maldives overwater villas',
    ogType: 'website',
    ogImage: IMAGES.heroDaylight,
    ogImageAlt: DEFAULT_OG_IMAGE_ALT,
    breadcrumbs: [{ name: 'Home', path: '/' }],
    faqs: [
      {
        question: 'What does a bespoke WANDERLUST travel package include?',
        answer:
          'Every WANDERLUST itinerary includes private airport or seaplane transfers, curated architectural accommodations, local expedition hosts, and reef-safe or trail-conservation offsets.',
      },
      {
        question: 'Which destinations does WANDERLUST specialize in?',
        answer:
          'Our flagship atlas focuses on Switzerland, Bali, Japan, the Maldives, Dubai, and Italy, alongside partner routes covering more than 48 countries worldwide.',
      },
      {
        question: 'How far in advance should I reserve a seasonal journey?',
        answer:
          'For peak cherry blossom weeks in Kyoto, summer alpine rail in Zermatt, or winter overwater villas in the Maldives, we recommend reserving three to six months ahead.',
      },
    ],
  },
  destinations: {
    route: 'destinations',
    path: '/destinations',
    title: 'Explore Luxury Destinations Worldwide | WANDERLUST Atlas',
    description:
      'Browse our curated world atlas of Switzerland, Bali, Dubai, Maldives, Japan, and Italy. Filter by terrain, peak travel season, coordinates, and starting rates.',
    keywords:
      'explore destinations, world travel atlas, best time to visit Switzerland, Bali peak season, Maldives best months, Kyoto travel season, Amalfi Coast guide',
    ogType: 'website',
    ogImage: IMAGES.switzerland,
    ogImageAlt:
      'Matterhorn peak with coral alpenglow mirrored in a calm alpine lake with wildflowers in Zermatt, Switzerland',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Explore Destinations', path: '/destinations' },
    ],
    faqs: [
      {
        question: 'When is the best time to visit Switzerland, Japan, and Bali?',
        answer:
          'Switzerland shines in June to September for hiking and December to March for snow. Japan peaks in March to May and October to November, while Bali enjoys dry skies from April to October.',
      },
      {
        question: 'Can I filter WANDERLUST destinations by terrain type?',
        answer:
          'Yes. Use the region filter above the atlas to compare Alpine & Peaks, Islands & Lagoons, and Heritage & Cities with live pricing, trip lengths, and peak-season dates.',
      },
      {
        question: 'How are starting expedition prices calculated?',
        answer:
          'Listed starting rates reflect curated multi-day itineraries per traveler, covering boutique accommodations, flagship rail or sea transfers, and guided local experiences.',
      },
    ],
  },
  stories: {
    route: 'stories',
    path: '/stories',
    title: 'Travel Journal & Field Dispatches Worldwide | WANDERLUST',
    description:
      'Read long-form travel guides and field dispatches from Switzerland, Bali, and Japan. Practical dawn routes, architectural stays, and dining notes from editors.',
    keywords:
      'travel journal, luxury travel blog, field dispatches, Zermatt itinerary, Ubud morning rituals, Kyoto and Mount Fuji guide, slow travel stories',
    ogType: 'website',
    ogImage: IMAGES.japan,
    ogImageAlt:
      'Tiered wooden Kyoto pagoda framed by spring cherry blossoms and glowing paper lanterns with Mount Fuji at twilight',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Travel Journal', path: '/stories' },
    ],
    faqs: [
      {
        question: 'Who writes the WANDERLUST field dispatches?',
        answer:
          'Every dispatch is reported on location by our alpine editors, cultural correspondents, and architecture writers using firsthand timing notes and verified routes.',
      },
      {
        question: 'Can I book an itinerary featured inside a travel story?',
        answer:
          'Yes. Each field dispatch pairs directly with a curated WANDERLUST travel package so you can move from editorial research to a tailored concierge proposal.',
      },
    ],
  },
  packages: {
    route: 'packages',
    path: '/packages',
    title: 'All-Inclusive Luxury Travel Packages 2027 | WANDERLUST',
    description:
      'Compare all-inclusive luxury travel packages for Maldives, Switzerland, Bali, and Japan. Private transfers, boutique villas, and 24-hour bespoke proposals.',
    keywords:
      'luxury travel packages, all inclusive honeymoon packages, Maldives villa package, Swiss Glacier Express tour, Bali private yacht package, Kyoto Fuji luxury tour',
    ogType: 'website',
    ogImage: IMAGES.maldives,
    ogImageAlt:
      'Overwater villas with wooden walkway and plunge pools above a turquoise Maldives lagoon at sunset',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Travel Packages', path: '/packages' },
    ],
    faqs: [
      {
        question: 'How much do WANDERLUST travel packages cost?',
        answer:
          'Signature journeys currently range from $2,690 for the 9-day Bali Emerald Odyssey to $4,540 for the 10-day Kyoto & Fuji Horizons rail and ryokan itinerary.',
      },
      {
        question: 'Can I customize dates or combine two destinations?',
        answer:
          'Yes. Enter your preferred package and email in the reservation panel to receive a tailored proposal within 24 hours covering custom travel dates and multi-country links.',
      },
      {
        question: 'Are transfers and sustainability offsets included?',
        answer:
          'All four signature packages bundle flagship transfers—such as private seaplanes, Glacier Express first-class seats, or Shinkansen Green Car passes—plus conservation offsets.',
      },
    ],
  },
  'dispatch-zermatt': {
    route: 'dispatch-zermatt',
    path: '/stories/zermatt',
    title: 'Zermatt Travel Guide: Matterhorn & Alps | WANDERLUST',
    description:
      'Read our Zermatt travel guide covering early Gornergrat train rides, windless Riffelsee reflections, Findeln mountain kitchens, and alpine thermal pools.',
    keywords:
      'Zermatt travel guide, Matterhorn sunrise viewpoint, Gornergrat cogwheel railway, Riffelsee reflection timing, Findeln restaurants, Switzerland alpine itinerary',
    ogType: 'article',
    ogImage: IMAGES.switzerland,
    ogImageAlt:
      'Matterhorn east face with coral alpenglow reflected in a calm alpine lake in Zermatt, Switzerland',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Travel Journal', path: '/stories' },
      { name: 'Zermatt Alpine Dispatch', path: '/stories/zermatt' },
    ],
    article: {
      authorName: 'Lukas Meier',
      authorRole: 'Alpine Editor',
      datePublished: '2026-09-14',
      dateModified: '2026-12-01',
      section: 'Alpine Travel Guides',
      readingTimeMinutes: 6,
      locationName: 'Zermatt, Switzerland',
      geo: { lat: 46.0207, lng: 7.7491 },
    },
    faqs: [
      {
        question: 'What is the best time to see the Matterhorn reflection at Riffelsee?',
        answer:
          'Arrive around 7:15 AM via an early Gornergrat cogwheel train before alpine breezes ripple the water. Sunrise clears the Monte Rosa massif near 7:42 AM for warm golden light.',
      },
      {
        question: 'How do you reach Zermatt and its high-altitude trails?',
        answer:
          'Zermatt is a car-free alpine village reached by rail, including the Glacier Express panoramic route. From town, cogwheel trains and cableways connect directly to Rotenboden and Findeln.',
      },
    ],
  },
  'dispatch-bali': {
    route: 'dispatch-bali',
    path: '/stories/bali',
    title: 'Ubud & Nusa Penida Bali Field Guide | WANDERLUST Journal',
    description:
      'Explore Ubud and Nusa Penida with our Bali field guide: dawn walks along subak rice terraces, bamboo villas, sacred springs, and manta reef crossings.',
    keywords:
      'Ubud travel guide, Nusa Penida day trip, Tegallalang rice terraces sunrise, Bali bamboo villas, subak irrigation system, Manta Point snorkeling',
    ogType: 'article',
    ogImage: IMAGES.bali,
    ogImageAlt:
      'Emerald terraced subak rice paddies and Balinese stone temple surrounded by golden morning mist in central Ubud, Bali',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Travel Journal', path: '/stories' },
      { name: 'Ubud & Nusa Penida Dispatch', path: '/stories/bali' },
    ],
    article: {
      authorName: 'Maya Lin',
      authorRole: 'Cultural Correspondent',
      datePublished: '2026-10-08',
      dateModified: '2026-12-04',
      section: 'Island Travel Guides',
      readingTimeMinutes: 7,
      locationName: 'Ubud & Nusa Penida, Bali',
      geo: { lat: -8.5069, lng: 115.2625 },
    },
    faqs: [
      {
        question: 'What is the best month to visit Ubud and Nusa Penida?',
        answer:
          'The dry season from April through October delivers crisp sunrise visibility over Bali’s rice terraces and calmer Badung Strait crossings for snorkeling around Nusa Penida.',
      },
      {
        question: 'How long does the sea crossing from Sanur to Nusa Penida take?',
        answer:
          'A morning charter boat or catamaran from Sanur reaches Nusa Penida in roughly 45 minutes, placing travelers at Crystal Bay and Manta Point ahead of midday swells.',
      },
    ],
  },
  'dispatch-japan': {
    route: 'dispatch-japan',
    path: '/stories/japan',
    title: 'Kyoto & Mount Fuji Slow Travel Guide | WANDERLUST Blog',
    description:
      'Plan a slow week between Kyoto, Uji, and Mount Fuji. Discover lantern-lit Higashiyama alleys, Arashiyama bamboo groves, matcha masters, and Hakone cedar onsen.',
    keywords:
      'Kyoto and Mount Fuji itinerary, Higashiyama dusk walk, Arashiyama bamboo grove early morning, Uji matcha tea houses, Hakone private onsen ryokan, Japan slow travel',
    ogType: 'article',
    ogImage: IMAGES.japan,
    ogImageAlt:
      'Kyoto wooden pagoda with cherry blossoms, glowing paper lanterns, and Mount Fuji at blue hour dusk',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Travel Journal', path: '/stories' },
      { name: 'Kyoto & Fuji Dispatch', path: '/stories/japan' },
    ],
    article: {
      authorName: 'Kenji Sato',
      authorRole: 'Architecture & Craft Editor',
      datePublished: '2026-11-02',
      dateModified: '2026-12-10',
      section: 'Cultural Travel Guides',
      readingTimeMinutes: 8,
      locationName: 'Kyoto & Hakone, Japan',
      geo: { lat: 35.0116, lng: 135.7681 },
    },
    faqs: [
      {
        question: 'How do you avoid crowds at Kyoto temples and Arashiyama?',
        answer:
          'Explore Arashiyama’s bamboo grove before 7:00 AM and walk Higashiyama’s Ninenzaka stone steps after dusk when tour buses depart and paper lanterns illuminate the timber lanes.',
      },
      {
        question: 'What is the smoothest rail route from Kyoto to Mount Fuji?',
        answer:
          'Stop first in Uji for shade-grown matcha tastings, then ride the Shinkansen Green Car east to Odawara before transferring to Hakone’s geothermal cedar ryokan overlooking Lake Ashi.',
      },
    ],
  },
};
