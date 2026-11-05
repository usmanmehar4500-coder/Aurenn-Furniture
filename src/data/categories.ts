import { CategoryInfo, CollectionInfo } from '../types';
import { IMAGES } from './images';

export const ROOM_CATEGORIES: CategoryInfo[] = [
  {
    id: 'living-room',
    title: 'Living Room',
    subtitle: 'Curved silhouettes, bouclé textures, and solid oak tables designed for everyday gathering.',
    image: IMAGES.livingRoom,
    productCount: 24,
    slug: 'living-room',
  },
  {
    id: 'dining-room',
    title: 'Dining Room',
    subtitle: 'Substantial solid wood tables and sculpted seating crafted for memorable shared meals.',
    image: IMAGES.diningRoom,
    productCount: 18,
    slug: 'dining-room',
  },
  {
    id: 'bedroom',
    title: 'Bedroom',
    subtitle: 'Low-profile upholstered beds and serene nightstands that foster calm and restorative sleep.',
    image: IMAGES.bedroom,
    productCount: 16,
    slug: 'bedroom',
  },
  {
    id: 'home-office',
    title: 'Home Office',
    subtitle: 'Minimalist writing desks, ergonomic design, and tactile storage for thoughtful focus.',
    image: IMAGES.homeOffice,
    productCount: 12,
    slug: 'home-office',
  },
  {
    id: 'outdoor',
    title: 'Outdoor',
    subtitle: 'All-weather teak, sun-bleached rope, and quick-dry cushions for seamless alfresco living.',
    image: IMAGES.outdoor,
    productCount: 14,
    slug: 'outdoor',
  },
];

export const FEATURED_COLLECTIONS: CollectionInfo[] = [
  {
    id: 'the-natural-collection',
    title: 'The Natural Collection',
    subtitle: 'Honest Woods & Raw Textures',
    description: 'Sculpted from European White Oak, organic Belgian linens, and hand-finished lime plaster.',
    image: IMAGES.collectionNatural,
    room: 'living-room',
  },
  {
    id: 'modern-classics',
    title: 'Modern Classics',
    subtitle: 'Architectural Silhouettes',
    description: 'Clean geometry balanced with tactile bouclé, polished travertine, and warm antique bronze.',
    image: IMAGES.collectionModernClassics,
    room: 'dining-room',
  },
  {
    id: 'outdoor-living',
    title: 'Outdoor Sanctuary',
    subtitle: 'Alfresco Longevity',
    description: 'Responsibly harvested teak wood and weather-resilient woven textiles built to age gracefully.',
    image: IMAGES.collectionOutdoorLiving,
    room: 'outdoor',
  },
];
