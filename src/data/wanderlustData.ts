import type { DestinationItem, DispatchStory, TravelPackageItem, TravelStyle } from '../types';

export const IMAGES = {
  heroDaylight: '/src/assets/images/wanderlust_hero_1797899403398.jpg',
  switzerland: '/src/assets/images/zermatt_matterhorn_1797899403878.jpg',
  bali: '/src/assets/images/ubud_bali_terraces_1797899404739.jpg',
  dubai:
    'https://lh3.googleusercontent.com/aida/ALJJyrBaLYEbWbGNZUfF4um81mJ2r--s3HpwMX8E8RfrM_CF9YmlcIPcr1bgBQ5L6PKOnO_yBNRNNAIy5VAPMBMYfeCm_T9TDLKXuhFn6_LYLA7bf1UaMIQ4uhcwYgzylOrlLk83vgSOoPe2CJxi4eoPNo2gN6FA2ga838d11XnpCVMkdzxyMUXxoQK88BDpU8LxGaQvemrnWbyy1dl6aEbbL2OvcODEdulhEYruTAApc9v2fBVc',
  maldives: '/src/assets/images/maldives_overwater_1797899403148.jpg',
  japan: '/src/assets/images/kyoto_fuji_dusk_1797899402073.jpg',
  italy: '/src/assets/images/amalfi_positano_1797899405898.jpg',
  expMountains:
    'https://lh3.googleusercontent.com/aida/ALJJyrB4TMFZURMNRfIdOBi5c4X2eX4A-prdHQnuRY-sKhJrlWfWCV47fSzKzTOVyBcS9elcPRY7YZIJVrtBRYZkmgtVIuJOvfgC325T4SRD_hjjXW8aIXRHxX9rxr1whVrwgxMkLdt8t9FsQssCaL9zCwcaQiLfXIMEhH7XJn6CUOriPCfsrcK-szxHieMU0Q7BZkbUookvBAtMmCDy1EpzvGRHIwvfk3jdAf0VhrxlNiMpTEy82I0BjQ',
  expTropical:
    'https://lh3.googleusercontent.com/aida/ALJJyrAK64YzFtZhcJ6XN-k5pMTSiV9IOdoCFyn3So8E4OUEjnkzgm18728sJUgHwjk3VBawoVZFdeQV05kKFZ-ixLE-g03BMByHTdtwE9km2jkUDMiWGFOShSFdPUSpEvaX5QZBplIGYUYUvUkf7FwX5Tx-WpCBzep-pxZ0d7_Cc2gmeW3N841hOuMpJXxT5C9vowbgoJudTeGtD74kYweAOAn-_CG8lBSOq8EGpC_DmjvjUkwbGaI',
  expCultural:
    'https://lh3.googleusercontent.com/aida/ALJJyrD08t9dV-IGZus19LneUIjgvVaQznJAuQO1lAxBVt1tMkHhUtF8d9zbU4jFCE5jvSncvO12V1Mjkbsy7Q9vI6Nya7gmmyzJb48CqizljZ_ozJxvf_mUr-XQzLq6BhIAjVHb7K06dzbG0lgv6FFA8jtFaeXmRp6x8IurFkky0j4Eri5p2uG09eGl5Kw0ogeiWAYu8oe0sHGvt9KkPDB_Takpyp_9uA80vRPZj6CEGdUSOG3QDkXV',
  expLuxury:
    'https://lh3.googleusercontent.com/aida/ALJJyrDHYbLFODKjeYcTZqTLRoFGwsBRE0nrJ_eyt56xyKz5o6yumnAN0vCd-EqGY36XszKpTz_YSebBGfBbBqRH5xHTkl7hHGvRaivcdFh57fQnaLaEh8cNHWxF8JYmyO-Jp20RmvK0lyPguGXRA89PA9aBLcqZQImyw_XUfN7a7L8PhJNgEYyW-ASP0xxzK2mmbObFhVpn3Ekzv43NSU4B2pZntNqhmE53uX0I9wE43QWJdiurKQ',
} as const;

export const IMAGE_FALLBACKS: Partial<Record<string, string>> = {
  [IMAGES.dubai]: IMAGES.italy,
  [IMAGES.expMountains]: IMAGES.switzerland,
  [IMAGES.expTropical]: IMAGES.bali,
  [IMAGES.expCultural]: IMAGES.japan,
  [IMAGES.expLuxury]: IMAGES.maldives,
};

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'switzerland',
    name: 'Switzerland',
    region: 'alpine',
    coordinates: '46.8182° N, 8.2275° E',
    coordsColorClass: 'text-dark-secondary border-turquoise/40',
    tag: 'Alpine Luxury',
    tagClasses: 'border-lavender/50 text-lavender',
    peakSeason: 'PEAK SEASON · JUN – SEP & DEC – MAR',
    peakColorClass: 'text-dark-tertiary',
    shortDescription: 'Glacier-carved valleys, panoramic rail ridges, and lantern-lit chalets.',
    atlasDescription:
      'Glacier-carved valleys, panoramic rail ridges, private helicopter Matterhorn passes, and lantern-lit chalets.',
    priceFrom: 'From $3,850',
    duration: '8 Days',
    packageId: 'switzerland',
    featuredWide: true,
    image: IMAGES.switzerland,
    imageAlt:
      'Matterhorn peak with coral alpenglow mirrored in a still alpine lake with wildflowers in Zermatt, Switzerland',
    styles: ['Adventure', 'Luxury', 'Honeymoon'],
  },
  {
    id: 'bali',
    name: 'Bali',
    region: 'island',
    coordinates: '8.3405° S, 115.0920° E',
    coordsColorClass: 'text-dark-tertiary border-sunset-orange/40',
    tag: 'Tropical Soul',
    tagClasses: 'border-sunset-orange/50 text-dark-tertiary',
    peakSeason: 'PEAK SEASON · APR – OCT',
    peakColorClass: 'text-dark-secondary',
    shortDescription: 'Volcanic sunrises, emerald Ubud canopies, and sacred cliffside waters.',
    atlasDescription:
      'Volcanic sunrises above Mount Batur, emerald Ubud bamboo pavilions, and sacred Nusa Penida cliffside reefs.',
    priceFrom: 'From $2,690',
    duration: '9 Days',
    packageId: 'bali',
    featuredWide: false,
    image: IMAGES.bali,
    imageAlt:
      'Emerald terraced subak rice paddies and weathered Balinese stone temple surrounded by golden morning mist in Ubud, Bali',
    styles: ['Adventure', 'Family', 'Solo'],
  },
  {
    id: 'dubai',
    name: 'Dubai',
    region: 'cultural',
    coordinates: '25.2048° N, 55.2708° E',
    coordsColorClass: 'text-dark-primary border-turquoise/40',
    tag: 'Future Oasis',
    tagClasses: 'border-turquoise/50 text-turquoise',
    peakSeason: 'PEAK SEASON · NOV – MAR',
    peakColorClass: 'text-dark-tertiary',
    shortDescription: 'Soaring architectural horizons meeting golden desert dunes and turquoise coves.',
    atlasDescription:
      'Soaring architectural horizons meeting private desert conservation dunes and turquoise Arabian Gulf coves.',
    priceFrom: 'From $3,400',
    duration: '6 Days',
    packageId: 'maldives',
    featuredWide: false,
    image: IMAGES.dubai,
    imageAlt: 'Illuminated futuristic Dubai skyline rising beside turquoise Arabian Gulf waters at twilight',
    styles: ['Luxury', 'Family'],
  },
  {
    id: 'maldives',
    name: 'Maldives',
    region: 'island',
    coordinates: '3.2028° N, 73.2207° E',
    coordsColorClass: 'text-dark-secondary border-turquoise/40',
    tag: 'Atoll Sanctuary',
    tagClasses: 'border-coral/50 text-dark-tertiary',
    peakSeason: 'PEAK SEASON · DEC – APR',
    peakColorClass: 'text-dark-secondary',
    shortDescription: 'Bioluminescent lagoons, private coral reefs, and overwater sunset decks.',
    atlasDescription:
      'Bioluminescent lagoons, private coral reefs, seaplane atoll hops, and overwater sunset decks.',
    priceFrom: 'From $4,290',
    duration: '7 Days',
    packageId: 'maldives',
    featuredWide: true,
    image: IMAGES.maldives,
    imageAlt:
      'Overwater villas with wooden walkway and infinity plunge pools above a turquoise Maldives lagoon at sunset',
    styles: ['Luxury', 'Honeymoon'],
  },
  {
    id: 'japan',
    name: 'Japan',
    region: 'cultural',
    coordinates: '35.0116° N, 135.7681° E',
    coordsColorClass: 'text-lavender border-lavender/40',
    tag: 'Timeless Craft',
    tagClasses: 'border-lavender/50 text-lavender',
    peakSeason: 'PEAK SEASON · MAR – MAY & OCT – NOV',
    peakColorClass: 'text-dark-tertiary',
    shortDescription: 'Blossom-framed pagodas, cedar forest shrines, and snow-crowned Mount Fuji.',
    atlasDescription:
      'Blossom-framed pagodas, cedar forest shrines, private Hakone ryokan onsen, and snow-crowned Mount Fuji.',
    priceFrom: 'From $4,540',
    duration: '10 Days',
    packageId: 'japan',
    featuredWide: false,
    image: IMAGES.japan,
    imageAlt:
      'Tiered wooden Kyoto pagoda framed by spring cherry blossoms and glowing paper lanterns with Mount Fuji at twilight',
    styles: ['Luxury', 'Solo', 'Family'],
  },
  {
    id: 'italy',
    name: 'Italy',
    region: 'alpine',
    coordinates: '40.6281° N, 14.4850° E',
    coordsColorClass: 'text-dark-tertiary border-sunset-orange/40',
    tag: 'Coastal Dolce',
    tagClasses: 'border-sunset-orange/50 text-dark-tertiary',
    peakSeason: 'PEAK SEASON · MAY – SEP',
    peakColorClass: 'text-dark-secondary',
    shortDescription: 'Terraced Amalfi cliffs, Riva boat crossings, and golden Mediterranean dusks.',
    atlasDescription:
      'Terraced Amalfi cliffs, private Riva boat crossings, Dolomites ridge refuges, and golden Mediterranean dusks.',
    priceFrom: 'From $3,620',
    duration: '7 Days',
    packageId: 'switzerland',
    featuredWide: true,
    image: IMAGES.italy,
    imageAlt:
      'Pastel cliffside village of Positano with bougainvillea above the Mediterranean on the Amalfi Coast at sunset',
    styles: ['Honeymoon', 'Luxury', 'Adventure'],
  },
];

export const TRAVEL_PACKAGES: TravelPackageItem[] = [
  {
    id: 'maldives',
    title: 'Maldives Atoll Escape',
    selectValue: 'Maldives Atoll Escape ($4,290)',
    destination: 'Maldives',
    duration: '7 Days · 6 Nights',
    price: '$4,290',
    category: 'luxury',
    badgeText: 'Honeymoon · Luxury',
    badgeColorClass: 'text-light-tertiary',
    shortSummary: 'Overwater lagoon villa, private seaplane transfer, and twilight reef diving.',
    detailedSummary:
      'Overwater lagoon villa with private infinity pool, seaplane transfer from Malé, twilight reef diving, and sandbank starlight dining.',
    inclusions: [
      'Private Seaplane',
      'Overwater Sunrise Suite',
      'Marine Biologist Dive',
      'Reef-Safe Offset Included',
    ],
    image: IMAGES.maldives,
    imageAlt:
      'Overwater villas along a wooden pier above a turquoise lagoon for the 7-day Maldives Atoll Escape package',
  },
  {
    id: 'switzerland',
    title: 'Swiss Glacier Grandeur',
    selectValue: 'Swiss Glacier Grandeur ($3,850)',
    destination: 'Switzerland',
    duration: '8 Days · 7 Nights',
    price: '$3,850',
    category: 'adventure',
    badgeText: 'Adventure · Luxury',
    badgeColorClass: 'text-light-primary',
    shortSummary: 'First-class Glacier Express, Zermatt helicopter ridge tour, and thermal spa retreat.',
    detailedSummary:
      'First-class Glacier Express panoramic carriages, Zermatt helicopter ridge tour, private alpine guide, and thermal spa sanctuary.',
    inclusions: [
      'Glacier Express 1st Class',
      'Matterhorn Heli-Pass',
      'Zermatt Timber Chalet',
      'Thermal Spa Access',
    ],
    image: IMAGES.switzerland,
    imageAlt:
      'Matterhorn peak reflected in a calm alpine lake with wildflowers featured on the 8-day Swiss Glacier Grandeur tour',
  },
  {
    id: 'bali',
    title: 'Bali Emerald Odyssey',
    selectValue: 'Bali Emerald Odyssey ($2,690)',
    destination: 'Bali',
    duration: '9 Days · 8 Nights',
    price: '$2,690',
    category: 'adventure',
    badgeText: 'Solo · Family',
    badgeColorClass: 'text-light-secondary',
    shortSummary: 'Ubud jungle pavilion, Mount Batur sunrise trek, and Nusa Penida private yacht.',
    detailedSummary:
      'Ubud jungle bamboo pavilion, Mount Batur guided sunrise trek, temple water purification, and Nusa Penida private yacht charter.',
    inclusions: [
      'Ubud Jungle Pavilion',
      'Mount Batur Sunrise',
      'Nusa Penida Yacht',
      'Private Driver & Host',
    ],
    image: IMAGES.bali,
    imageAlt:
      'Emerald Ubud terraced rice paddies and stone temple in morning mist featured on the 9-day Bali Emerald Odyssey',
  },
  {
    id: 'japan',
    title: 'Kyoto & Fuji Horizons',
    selectValue: 'Kyoto & Fuji Horizons ($4,540)',
    destination: 'Japan',
    duration: '10 Days · 9 Nights',
    price: '$4,540',
    category: 'luxury',
    badgeText: 'Cultural · Luxury',
    badgeColorClass: 'text-light-tertiary',
    shortSummary: 'Shinkansen green car, private Hakone ryokan onsen, and Kyoto tea ceremony.',
    detailedSummary:
      'Shinkansen Green Car rail pass, private Hakone cedar ryokan onsen overlooking Mount Fuji, and after-hours Kyoto tea ceremony.',
    inclusions: [
      'Shinkansen Green Car',
      'Hakone Onsen Ryokan',
      'Private Tea Master',
      'Kaiseki Tasting Dinners',
    ],
    image: IMAGES.japan,
    imageAlt:
      'Lantern-lit Kyoto pagoda, cherry blossoms, and Mount Fuji for the 10-day Kyoto & Fuji Horizons journey',
  },
];

export const TRAVEL_STYLES: {
  id: TravelStyle;
  icon: string;
  title: string;
  description: string;
  accentBg: string;
  accentText: string;
  hoverBorder: string;
  highlightNote: string;
  recommendedPackageIds: string[];
}[] = [
  {
    id: 'Adventure',
    icon: 'hiking',
    title: 'Adventure',
    description: 'Glacier treks, volcanic ridges, and wild sea crossings.',
    accentBg: 'bg-light-secondary/10',
    accentText: 'text-light-secondary',
    hoverBorder: 'border-light-secondary/50',
    highlightNote: 'High-altitude traverses in Zermatt and sunrise volcano climbs across Mount Batur.',
    recommendedPackageIds: ['switzerland', 'bali'],
  },
  {
    id: 'Luxury',
    icon: 'diamond',
    title: 'Luxury',
    description: 'Private charters, architectural villas, and Michelin tables.',
    accentBg: 'bg-light-primary/10',
    accentText: 'text-light-primary',
    hoverBorder: 'hover:border-light-primary',
    highlightNote: 'Seaplane atoll suites, Shinkansen Green Car rail, and private alpine chalets.',
    recommendedPackageIds: ['maldives', 'japan', 'switzerland'],
  },
  {
    id: 'Honeymoon',
    icon: 'favorite',
    title: 'Honeymoon',
    description: 'Secluded overwater sunsets and candlelit cliffside dinners.',
    accentBg: 'bg-light-tertiary/10',
    accentText: 'text-light-tertiary',
    hoverBorder: 'hover:border-light-tertiary',
    highlightNote: 'Starlight sandbank dining in the Maldives and private thermal soaks in Zermatt.',
    recommendedPackageIds: ['maldives', 'switzerland'],
  },
  {
    id: 'Family',
    icon: 'family_restroom',
    title: 'Family',
    description: 'Interactive wildlife safaris, gentle lagoons, and multi-villa stays.',
    accentBg: 'bg-light-tertiary/10',
    accentText: 'text-light-tertiary',
    hoverBorder: 'hover:border-light-tertiary',
    highlightNote: 'Spacious bamboo estates in Ubud, manta snorkeling, and slow cultural rail across Japan.',
    recommendedPackageIds: ['bali', 'japan'],
  },
  {
    id: 'Solo',
    icon: 'explore',
    title: 'Solo',
    description: 'Mindful cultural immersions and small-group photography trails.',
    accentBg: 'bg-light-primary/10',
    accentText: 'text-light-primary',
    hoverBorder: 'hover:border-light-primary',
    highlightNote: 'Dawn walks through Higashiyama alleys, Uji tea tastings, and Ubud wellness retreats.',
    recommendedPackageIds: ['bali', 'japan'],
  },
];

export const DISPATCH_STORIES: DispatchStory[] = [
  {
    id: 'zermatt',
    route: 'dispatch-zermatt',
    country: 'SWITZERLAND',
    readTime: '6 MIN READ',
    tagColorClass: 'text-light-primary',
    coordinates: '46.0207° N, 7.7491° E',
    title: 'Above the Snowline: Silence & Steel in Zermatt',
    excerpt:
      'Before the first funicular climbs out of the valley, the Matterhorn catches a band of coral light while glacial meltwater mirrors the deep navy sky. Our field notes cover secret ridge trails, wood-fired alpine kitchens, and timing the golden hour train crossing across the Gornergrat spine.',
    secondaryExcerpt:
      'By 7:15 AM, the Stellisee lake is completely windless—offering a mirror reflection of the east face before day hikers arrive. Pair the descent with a late-afternoon thermal soak overlooking the Findeln valley.',
    author: 'Lukas Meier',
    authorInitials: 'LM',
    authorAvatarClasses: 'bg-turquoise/20 border-turquoise/50 text-dark-secondary',
    authorRole: 'Alpine Editor',
    dispatchNumber: 'Field Dispatch No. 14',
    image: IMAGES.switzerland,
    imageAlt:
      'Golden-hour coral alpenglow on the Matterhorn mirrored in a windless alpine lake with wildflowers above Zermatt, Switzerland',
    pairedPackageId: 'switzerland',
  },
  {
    id: 'bali',
    route: 'dispatch-bali',
    country: 'BALI',
    readTime: '7 MIN READ',
    tagColorClass: 'text-light-tertiary',
    coordinates: '8.5069° S, 115.2625° E',
    title: 'Emerald Steps: Morning Rituals in Central Ubud',
    excerpt:
      "At 5:45 AM, mist lifts off the subak irrigation terraces to reveal volcanic ridges and temple silhouettes. Discover how to pair quiet bamboo architecture stays with coastal cliffside dives along Nusa Penida's turquoise reefs.",
    secondaryExcerpt:
      'After a single-origin Kintamani pour-over overlooking the Ayung gorge, follow stone pathways down to hidden waterfall shrines before sailing south across the Badung Strait for afternoon manta sightings.',
    author: 'Maya Lin',
    authorInitials: 'ML',
    authorAvatarClasses: 'bg-sunset-orange/20 border-sunset-orange/50 text-dark-tertiary',
    authorRole: 'Cultural Correspondent',
    dispatchNumber: 'Field Dispatch No. 15',
    image: IMAGES.bali,
    imageAlt:
      'Golden morning mist rising over emerald subak rice terraces and a stone temple pavilion in central Ubud, Bali at sunrise',
    pairedPackageId: 'bali',
  },
  {
    id: 'japan',
    route: 'dispatch-japan',
    country: 'JAPAN',
    readTime: '8 MIN READ',
    tagColorClass: 'text-light-tertiary',
    coordinates: '35.0116° N, 135.7681° E',
    title: 'Lanterns & Cedar: A Slow Week Between Kyoto and Fuji',
    excerpt:
      "From twilight walks through Higashiyama's stone alleys to soaking in mineral-rich Hakone cedar baths overlooking snow-dusted Mount Fuji, this guide maps the quietest hours of Japan's spring bloom.",
    secondaryExcerpt:
      "We trace a slow rail route from Uji's centuries-old matcha estates up to Lake Kawaguchiko, stopping at family-run ceramic kilns and Michelin-starred kaiseki counters tucked behind unmarked cedar doors.",
    author: 'Kenji Sato',
    authorInitials: 'KS',
    authorAvatarClasses: 'bg-lavender/20 border-lavender/50 text-lavender',
    authorRole: 'Architecture & Craft',
    dispatchNumber: 'Field Dispatch No. 16',
    image: IMAGES.japan,
    imageAlt:
      'Historic wooden pagoda in Kyoto framed by cherry blossoms, glowing paper lanterns, and distant Mount Fuji at dusk',
    pairedPackageId: 'japan',
  },
];

export const GALLERY_ITEMS = [
  {
    src: IMAGES.italy,
    alt: 'Cliffside houses and bougainvillea overlooking Positano cove on Italy’s Amalfi Coast at sunset',
    caption: 'Positano cliffside dusk · 40.6281° N, 14.4850° E',
    offsetClass: '',
  },
  {
    src: IMAGES.dubai,
    alt: 'Illuminated futuristic Dubai skyline glowing beside Arabian Gulf waters at twilight',
    caption: 'Arabian Gulf twilight horizon · 25.2048° N, 55.2708° E',
    offsetClass: 'mt-gutter-lg',
  },
  {
    src: IMAGES.maldives,
    alt: 'Minimalist Maldives overwater villas with plunge pools extending over a turquoise coral lagoon at golden hour',
    caption: 'Atoll overwater lagoon · 3.2028° N, 73.2207° E',
    offsetClass: '-mt-gutter-md',
  },
  {
    src: IMAGES.expLuxury,
    alt: 'Cliffside ocean infinity pool overlooking turquoise coastal waters at sunset near Nusa Penida, Bali',
    caption: 'Nusa Penida cliffside sanctuary · 8.7278° S, 115.5444° E',
    offsetClass: '',
  },
];
