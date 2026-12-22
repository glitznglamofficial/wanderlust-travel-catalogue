export type PageRoute =
  | 'home'
  | 'destinations'
  | 'stories'
  | 'packages'
  | 'dispatch-zermatt'
  | 'dispatch-bali'
  | 'dispatch-japan';

export type RegionFilter = 'all' | 'alpine' | 'island' | 'cultural';
export type PackageFilter = 'all' | 'luxury' | 'adventure';
export type TravelStyle = 'Adventure' | 'Luxury' | 'Honeymoon' | 'Family' | 'Solo';

export interface DestinationItem {
  id: string;
  name: string;
  region: Exclude<RegionFilter, 'all'>;
  coordinates: string;
  coordsColorClass: string;
  tag: string;
  tagClasses: string;
  peakSeason: string;
  peakColorClass: string;
  shortDescription: string;
  atlasDescription: string;
  priceFrom: string;
  duration: string;
  packageId: string;
  featuredWide?: boolean;
  image: string;
  imageAlt: string;
  styles: TravelStyle[];
}

export interface TravelPackageItem {
  id: string;
  title: string;
  selectValue: string;
  destination: string;
  duration: string;
  price: string;
  category: Exclude<PackageFilter, 'all'>;
  badgeText: string;
  badgeColorClass: string;
  shortSummary: string;
  detailedSummary: string;
  inclusions: string[];
  image: string;
  imageAlt: string;
}

export interface DispatchStory {
  id: 'zermatt' | 'bali' | 'japan';
  route: 'dispatch-zermatt' | 'dispatch-bali' | 'dispatch-japan';
  country: string;
  readTime: string;
  tagColorClass: string;
  coordinates: string;
  title: string;
  excerpt: string;
  secondaryExcerpt: string;
  author: string;
  authorInitials: string;
  authorAvatarClasses: string;
  authorRole: string;
  dispatchNumber: string;
  image: string;
  imageAlt: string;
  pairedPackageId: string;
}
