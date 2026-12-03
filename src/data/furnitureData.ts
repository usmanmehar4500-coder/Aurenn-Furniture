export interface Product {
  id: string;
  name: string;
  category: 'Living' | 'Dining' | 'Bedroom' | 'Accent' | 'Office';
  room: 'Living Room' | 'Dining Room' | 'Bedroom' | 'Home Office';
  material: string;
  finish: string;
  dimensions: string;
  description: string;
  image: string;
  secondaryImages?: string[];
  price?: number;
  priceFormatted?: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  secondaryImages?: string[];
  category: 'Living' | 'Dining' | 'Bedroom' | 'Accent' | 'Office';
}

export interface RoomItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  vignetteImages?: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
  room?: string;
  category?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'solis-sofa',
    name: 'Solis Curved Sectional',
    category: 'Living',
    room: 'Living Room',
    material: 'Warm Oat Textured Bouclé & Solid Oak Frame',
    finish: 'Brushed Natural Wax Finish',
    dimensions: 'W 280cm · D 115cm · H 72cm (Seat H 42cm)',
    description: 'An organic, low-profile silhouette sculpted for open architectural living spaces. Deep-sprung cushioning wrapped in premium Italian bouclé offers supportive relaxation without sacrificing structural poise.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80'
    ],
    price: 1358000,
    priceFormatted: 'PKR 1,358,000'
  },
  {
    id: 'elysian-sectional',
    name: 'Elysian Deep Modular Sectional',
    category: 'Living',
    room: 'Living Room',
    material: 'Belgian Heavyweight Slub Linen & Pocket-Sprung Core',
    finish: 'Pure Natural Unbleached Flax',
    dimensions: 'W 320cm · D 125cm · H 70cm (Seat H 41cm)',
    description: 'Generous deep seating tailored in masterfully woven Belgian linen. Engineered with layered natural latex and pocket springs for an enveloping, cloud-like experience anchored by a low solid ash base.',
    image: 'https://images.unsplash.com/photo-1540518614846-7ede433c4ef3?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef3?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1600&q=80'
    ],
    price: 1456000,
    priceFormatted: 'PKR 1,456,000'
  },
  {
    id: 'kova-armchair',
    name: 'Kova Sculptural Lounge Chair',
    category: 'Living',
    room: 'Living Room',
    material: 'Textured Wool Melange & Honed Travertine Base',
    finish: 'Natural Matte Honed Stone',
    dimensions: 'W 88cm · D 84cm · H 76cm (Seat H 40cm)',
    description: 'A dialogue between soft tactile upholstery and monumental stone. Designed as a focal accent chair that balances comfort with architectural presence from every angle.',
    image: 'https://images.unsplash.com/photo-1580481077111-2e650d0a7a37?auto=format&fit=crop&w=1400&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1580481077111-2e650d0a7a37?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80'
    ],
    price: 686000,
    priceFormatted: 'PKR 686,000'
  },
  {
    id: 'brun-armchair',
    name: 'Brun Sculptural Occasional Armchair',
    category: 'Living',
    room: 'Living Room',
    material: 'Sculptural Solid Ash Plinth & Heavyweight Bouclé',
    finish: 'Deep Espresso Ash & Cream Bouclé',
    dimensions: 'W 82cm · D 80cm · H 74cm (Seat H 41cm)',
    description: 'A compact statement armchair distinguished by rounded envelope arms and an architectural ash plinth base.',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=1400&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1580481077111-2e650d0a7a37?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80'
    ],
    price: 602000,
    priceFormatted: 'PKR 602,000'
  },
  {
    id: 'maru-dining-table',
    name: 'Maru Smoked Oak Dining Table',
    category: 'Dining',
    room: 'Dining Room',
    material: 'Solid Smoked European Oak with Brushed Bronze Inlay',
    finish: 'Hand-Rubbed Organic Oil',
    dimensions: 'L 260cm · W 105cm · H 75cm',
    description: 'Carved from sustainably harvested European white oak, smoked to reveal the deep rhythmic grain. The subtle chamfered edge and understated bronze inlays showcase artisan joinery at its most restrained.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1400&q=80'
    ],
    price: 1568000,
    priceFormatted: 'PKR 1,568,000'
  },
  {
    id: 'palais-dining-table',
    name: 'Palais Travertine Round Dining Table',
    category: 'Dining',
    room: 'Dining Room',
    material: 'Honed Tivoli Travertine Fluted Pedestal',
    finish: 'Matte Sealed Stone',
    dimensions: 'Diameter 150cm · H 75cm',
    description: 'A monolithic round dining table with a gently bullnosed edge resting upon a substantial fluted travertine pedestal base.',
    image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1400&q=80'
    ],
    price: 1624000,
    priceFormatted: 'PKR 1,624,000'
  },
  {
    id: 'vesper-credenza',
    name: 'Vesper Monolithic Credenza',
    category: 'Accent',
    room: 'Living Room',
    material: 'Dark European Walnut & Patinated Bronze Accents',
    finish: 'Satin Matte Lacquer',
    dimensions: 'W 220cm · D 50cm · H 78cm',
    description: 'Continuous grain wrapping across soft-close fluted doors. Concealed internal cable management and adjustable solid wood shelving accommodate audio-visual pieces or dinnerware seamlessly.',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80'
    ],
    price: 1176000,
    priceFormatted: 'PKR 1,176,000'
  },
  {
    id: 'sylvan-cabinet',
    name: 'Sylvan Ribbed Tall Cabinet',
    category: 'Accent',
    room: 'Living Room',
    material: 'Fumed European Oak & Satin Brass Hardware',
    finish: 'Natural Matte Organic Wax',
    dimensions: 'W 110cm · D 48cm · H 165cm',
    description: 'An elegant vertical storage solution showcasing hand-turned vertical fluting along twin doors with interior fitted shelving.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1600&q=80'
    ],
    price: 1064000,
    priceFormatted: 'PKR 1,064,000'
  },
  {
    id: 'lyra-bed',
    name: 'Lyra Fluted Platform Bed',
    category: 'Bedroom',
    room: 'Bedroom',
    material: 'Solid Fluted White Oak & Belgian Upholstered Linen',
    finish: 'Matte Honey Oak & Pure Oatmeal Linen',
    dimensions: 'W 210cm · L 225cm · Headboard H 110cm',
    description: 'A calming architectural centerpiece featuring a fluted solid timber surround with an integrated recessed plinth and floating side pedestals.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef3?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1600&q=80'
    ],
    price: 1456000,
    priceFormatted: 'PKR 1,456,000'
  },
  {
    id: 'arcus-desk',
    name: 'Arcus Cantilever Executive Desk',
    category: 'Office',
    room: 'Home Office',
    material: 'Solid Walnut, Saddle Leather & Concealed Power Ports',
    finish: 'Hand-Burnished Oil & Cognac Leather Inset',
    dimensions: 'W 210cm · D 90cm · H 75cm',
    description: 'Engineered for clarity of thought. The monolithic cantilevered worktop features flush concealed cable conduits, an inset Italian saddle leather desk blotter, and soft-closing drawers.',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80'
    ],
    price: 1386000,
    priceFormatted: 'PKR 1,386,000'
  }
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'col-living',
    name: 'Living Collection',
    tagline: 'Curved silhouettes & tactile bouclé',
    description: 'Low-slung modular seating, sculptural armchairs, and organic stone tables curated for effortless gatherings and repose.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1580481077111-2e650d0a7a37?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80'
    ],
    category: 'Living'
  },
  {
    id: 'col-dining',
    name: 'Dining Collection',
    tagline: 'Monolithic woods & quiet hospitality',
    description: 'Substantial solid oak dining tables paired with cushioned chairs crafted for long, memorable shared meals.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1400&q=80'
    ],
    category: 'Dining'
  },
  {
    id: 'col-bedroom',
    name: 'Bedroom Sanctuary',
    tagline: 'Calm lines & natural linens',
    description: 'Low-profile platform beds with fluted timber headboards and tactile linen bedding that foster restorative rest.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=1600&q=80'
    ],
    category: 'Bedroom'
  },
  {
    id: 'col-accent',
    name: 'Accent & Occasional',
    tagline: 'Singular statement pieces',
    description: 'Architectural credenzas, honed travertine tables, and sculpted plinths designed to punctuate timeless interiors.',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1600&q=80'
    ],
    category: 'Accent'
  }
];

export const ROOMS: RoomItem[] = [
  {
    id: 'room-living',
    name: 'Living Room',
    category: 'Living',
    description: 'Sanctuaries of warmth and proportion where sculptural silhouettes anchor everyday life.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
    vignetteImages: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1580481077111-2e650d0a7a37?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1400&q=80'
    ]
  },
  {
    id: 'room-dining',
    name: 'Dining Room',
    category: 'Dining',
    description: 'Sculptural tables and upholstered seating that foster intimate evening conversations.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=80',
    vignetteImages: [
      'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1400&q=80'
    ]
  },
  {
    id: 'room-bedroom',
    name: 'Bedroom',
    category: 'Bedroom',
    description: 'Serene sanctuaries designed around quiet tones, soft textiles, and grounding timber.',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80',
    vignetteImages: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=1400&q=80'
    ]
  },
  {
    id: 'room-office',
    name: 'Home Office',
    category: 'Home Office',
    description: 'Distraction-free executive desks and tailored leather armchairs built for deep focus.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80',
    vignetteImages: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80'
    ]
  }
];

export const INSPIRATION_GALLERY: GalleryItem[] = [
  {
    id: 'insp-1',
    title: 'The Atrium Residence',
    subtitle: 'Milan, Italy · Solis Curved Sectional & Honed Travertine',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
    aspect: 'landscape',
    room: 'Living Room',
    category: 'Living'
  },
  {
    id: 'insp-2',
    title: 'The Courtyard Villa',
    subtitle: 'Kyoto, Japan · Maru Smoked Oak Dining Table & Aethel Chairs',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=80',
    aspect: 'portrait',
    room: 'Dining Room',
    category: 'Dining'
  },
  {
    id: 'insp-3',
    title: 'The Loft Pavilion',
    subtitle: 'Copenhagen, Denmark · Vesper Credenza & Studio Objects',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1400&q=80',
    aspect: 'square',
    room: 'Living Room',
    category: 'Accent'
  },
  {
    id: 'insp-4',
    title: 'Sanctuary Suite',
    subtitle: 'Geneva, Switzerland · Lyra Fluted Platform Bed & Belgian Linen',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80',
    aspect: 'landscape',
    room: 'Bedroom',
    category: 'Bedroom'
  },
  {
    id: 'insp-5',
    title: 'Executive Study',
    subtitle: 'Zurich, Switzerland · Arcus Cantilever Desk & Cognac Leather',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1400&q=80',
    aspect: 'portrait',
    room: 'Home Office',
    category: 'Office'
  },
  {
    id: 'insp-6',
    title: 'The Stone Gallery',
    subtitle: 'Tivoli, Italy · Palais Round Pedestal Travertine Table',
    image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=1400&q=80',
    aspect: 'square',
    room: 'Dining Room',
    category: 'Dining'
  },
  {
    id: 'insp-7',
    title: 'The Sunlit Perch',
    subtitle: 'Stockholm, Sweden · Kova Sculptural Armchair & Oak Fluting',
    image: 'https://images.unsplash.com/photo-1580481077111-2e650d0a7a37?auto=format&fit=crop&w=1400&q=80',
    aspect: 'portrait',
    room: 'Living Room',
    category: 'Living'
  },
  {
    id: 'insp-8',
    title: 'Minimalist Rest Chamber',
    subtitle: 'Antwerp, Belgium · Kanso Low Oak Platform Bed',
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1600&q=80',
    aspect: 'landscape',
    room: 'Bedroom',
    category: 'Bedroom'
  }
];
