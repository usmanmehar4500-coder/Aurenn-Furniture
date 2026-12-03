export interface Product {
  id: string;
  name: string;
  category: 'Living' | 'Dining' | 'Bedroom' | 'Accent';
  categoryKey?: 'sofas' | 'chairs' | 'tables' | 'storage' | 'beds' | 'desks';
  room: 'Living Room' | 'Dining Room' | 'Bedroom' | 'Home Office';
  price?: number;
  priceFormatted?: string;
  material: string;
  finish: string;
  dimensions: string;
  description: string;
  provenance?: string;
  care?: string;
  leadTime?: string;
  image: string;
  secondaryImages?: string[];
  finishes?: string[];
  isBestseller?: boolean;
  isNew?: boolean;
  featured?: boolean;
}

export interface CollectionItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  category: 'Living' | 'Dining' | 'Bedroom' | 'Accent';
}

export interface RoomItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export const PRODUCTS: Product[] = [
  // 1. Sofas
  {
    id: 'solis-curved-sectional',
    name: 'Solis Curved Sectional',
    category: 'Living',
    categoryKey: 'sofas',
    room: 'Living Room',
    price: 4850,
    priceFormatted: '$4,850',
    material: 'Warm Oat Textured Bouclé & Solid Oak Frame',
    finish: 'Brushed Natural Wax Finish',
    dimensions: 'W 280cm · D 115cm · H 72cm (Seat H 42cm)',
    description: 'An organic, low-profile silhouette sculpted for open architectural living spaces. Deep-sprung cushioning wrapped in premium Italian bouclé offers supportive relaxation without sacrificing structural poise.',
    provenance: 'Hand-framed in Treviso, Italy using certified sustainable European white oak.',
    care: 'Professional upholstery care recommended. Vacuum regularly with soft brush attachment.',
    leadTime: '4–6 Weeks (Specialized Furniture Delivery)',
    image: '/src/assets/images/hero_luxury_interior_1791136718223.jpg',
    secondaryImages: [
      '/src/assets/images/hero_luxury_interior_1791136718223.jpg',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Warm Oat Bouclé', 'Alabaster Linen Weave', 'Charcoal Wool Melange'],
    isBestseller: true,
    isNew: false,
    featured: true
  },
  {
    id: 'valen-modular-sofa',
    name: 'Valen Low-Profile Modular Sofa',
    category: 'Living',
    categoryKey: 'sofas',
    room: 'Living Room',
    price: 5400,
    priceFormatted: '$5,400',
    material: 'Washed Belgian Heavy Linen & Oiled Oak Plinth',
    finish: 'Natural Smoked Oak Base',
    dimensions: 'W 320cm · D 120cm · H 68cm (Seat H 40cm)',
    description: 'Configurable deep-seat modular components resting upon a recessed solid oak shadow-line plinth. Down-filled envelope wrap delivers a relaxed yet tailored architectural presence.',
    provenance: 'Bench-made in Flanders, Belgium with sustainably harvested local timber.',
    care: 'Removable cushion slipcovers suitable for specialized dry cleaning.',
    leadTime: '5–7 Weeks (Specialized Furniture Delivery)',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Raw Ecru Linen', 'Chalk Bouclé', 'Smoked Pebble Twill'],
    isBestseller: false,
    isNew: true,
    featured: true
  },
  {
    id: 'elena-curved-chaise',
    name: 'Elena Sculptural Chaise Lounge',
    category: 'Living',
    categoryKey: 'sofas',
    room: 'Living Room',
    price: 3650,
    priceFormatted: '$3,650',
    material: 'Chalk Wool Melange & Brushed Gunmetal Feet',
    finish: 'Satin Gunmetal Hardware',
    dimensions: 'W 195cm · D 92cm · H 74cm (Seat H 41cm)',
    description: 'A singular organic daybed sculpted with asymmetric fluid contours. Designed to float effortlessly in living rooms, library nooks, or primary suites.',
    provenance: 'Crafted in Milan, Italy by master upholsterers.',
    care: 'Brush lightly with textile brush. Professional spot clean only.',
    leadTime: '4–6 Weeks (Specialized Furniture Delivery)',
    image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1512212621149-107ffe572d2f?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Chalk Wool Melange', 'Warm Sand Flannel', 'Espresso Velvet'],
    isBestseller: false,
    isNew: true,
    featured: false
  },

  // 2. Chairs
  {
    id: 'kova-sculptural-chair',
    name: 'Kova Sculptural Lounge Chair',
    category: 'Living',
    categoryKey: 'chairs',
    room: 'Living Room',
    price: 2450,
    priceFormatted: '$2,450',
    material: 'Textured Wool Melange & Honed Travertine Base',
    finish: 'Natural Matte Honed Stone',
    dimensions: 'W 88cm · D 84cm · H 76cm (Seat H 40cm)',
    description: 'A dialogue between soft tactile upholstery and monumental honed stone. Designed as a focal accent chair that balances comfort with architectural presence from every angle.',
    provenance: 'Individually honed Italian travertine plinth with custom tailored wool shell.',
    care: 'Wipe stone plinth with damp microfiber cloth. Seal stone annually.',
    leadTime: '3–4 Weeks (Specialized Furniture Delivery)',
    image: '/src/assets/images/collection_living_sculptural_1791136730628.jpg',
    secondaryImages: [
      '/src/assets/images/collection_living_sculptural_1791136730628.jpg',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Ivory Wool Melange', 'Oatmeal Heavy Weave', 'Anthracite Felt'],
    isBestseller: true,
    isNew: false,
    featured: true
  },
  {
    id: 'brun-reading-chair',
    name: 'Brun Sculptural Occasional Armchair',
    category: 'Living',
    categoryKey: 'chairs',
    room: 'Living Room',
    price: 2150,
    priceFormatted: '$2,150',
    material: 'Full-Grain Saddle Leather & Solid Oiled Oak Frame',
    finish: 'Natural Matte Oiled Oak',
    dimensions: 'W 82cm · D 86cm · H 78cm',
    description: 'A low-slung occasional chair featuring hand-stitched aniline leather cradled in a cantilevered solid oak frame with visible mortise joinery.',
    provenance: 'Handcrafted in Småland, Sweden by hereditary carpenters.',
    care: 'Treat leather with natural wax balsam twice yearly. Dust frame with dry cloth.',
    leadTime: '3–5 Weeks (Specialized Furniture Delivery)',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/hero_luxury_interior_1791136718223.jpg'
    ],
    finishes: ['Cognac Saddle Leather', 'Espresso Aniline Leather', 'Warm Sand Suede'],
    isBestseller: false,
    isNew: true,
    featured: false
  },
  {
    id: 'sorrento-rattan-lounge',
    name: 'Sorrento Teak & Braided Leather Lounge Chair',
    category: 'Living',
    categoryKey: 'chairs',
    room: 'Living Room',
    price: 1980,
    priceFormatted: '$1,980',
    material: 'Sustainably Harvested Plantation Teak & Hand-Braided Leather',
    finish: 'Raw Matte Oil',
    dimensions: 'W 76cm · D 80cm · H 72cm (Seat H 38cm)',
    description: 'A warm, light-refracting occasional chair combining organic teak frames with hand-tensioned saddle leather strap weaving.',
    provenance: 'Handmade in Central Java in small certified batches.',
    care: 'Condition leather strapping annually. Avoid direct radiant heating elements.',
    leadTime: '3–4 Weeks (Specialized Furniture Delivery)',
    image: 'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/collection_living_sculptural_1791136730628.jpg'
    ],
    finishes: ['Natural Teak & Tan Leather', 'Smoked Teak & Black Harness'],
    isBestseller: false,
    isNew: true,
    featured: false
  },
  {
    id: 'aethel-dining-chair',
    name: 'Aethel Architectural Dining Chair (Pair)',
    category: 'Dining',
    categoryKey: 'chairs',
    room: 'Dining Room',
    price: 1850,
    priceFormatted: '$1,850',
    material: 'Solid Steamed Ash & Belgian Flax Linen Cushion',
    finish: 'Smoked Matte Ash',
    dimensions: 'W 54cm · D 56cm · H 77cm (Seat H 46cm)',
    description: 'Supplied as a matched pair. Curved steam-bent timber backrests seamlessly join tapered cylindrical legs, creating ergonomic support for extended dinner conversations.',
    provenance: 'Steam-bent and assembled in Udine, Italy.',
    care: 'Spot clean linen seat pad. Wipe wood with damp lint-free cloth.',
    leadTime: '2–4 Weeks (Specialized Furniture Delivery)',
    image: '/src/assets/images/room_dining_architectural_1791136757816.jpg',
    secondaryImages: [
      '/src/assets/images/room_dining_architectural_1791136757816.jpg',
      'https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Smoked Matte Ash', 'Bleached Natural Oak', 'Ebonized Black Walnut'],
    isBestseller: false,
    isNew: false,
    featured: false
  },

  // 3. Tables
  {
    id: 'maru-dining-table',
    name: 'Maru Smoked Oak Dining Table',
    category: 'Dining',
    categoryKey: 'tables',
    room: 'Dining Room',
    price: 5200,
    priceFormatted: '$5,200',
    material: 'Solid Smoked European Oak with Brushed Bronze Inlay',
    finish: 'Hand-Rubbed Organic Oil',
    dimensions: 'L 260cm · W 105cm · H 75cm',
    description: 'Carved from sustainably harvested European white oak, smoked to reveal the deep rhythmic grain. The subtle chamfered edge and understated bronze inlays showcase artisan joinery at its most restrained.',
    provenance: 'Milled and hand-finished in the Black Forest, Germany.',
    care: 'Apply food-safe hardwax oil once every 12 months. Wipe spills immediately.',
    leadTime: '4–6 Weeks (Specialized Furniture Delivery)',
    image: '/src/assets/images/room_dining_architectural_1791136757816.jpg',
    secondaryImages: [
      '/src/assets/images/room_dining_architectural_1791136757816.jpg',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Smoked European Oak', 'Natural White Oak', 'Fumed Dark Walnut'],
    isBestseller: true,
    isNew: false,
    featured: true
  },
  {
    id: 'palais-pedestal-table',
    name: 'Palais Travertine Round Dining Table',
    category: 'Dining',
    categoryKey: 'tables',
    room: 'Dining Room',
    price: 5800,
    priceFormatted: '$5,800',
    material: 'Honed Tivoli Travertine Fluted Pedestal',
    finish: 'Matte Sealed Stone',
    dimensions: 'Diameter 150cm · H 75cm',
    description: 'A monolithic round dining table with a gently bullnosed edge resting upon a substantial fluted travertine pedestal base. Comfortably seats six guests in an intimate conversational arrangement.',
    provenance: 'Quarried and fabricated in Tivoli, Italy.',
    care: 'Clean with non-abrasive pH-neutral stone wash. Re-apply penetrating sealer annually.',
    leadTime: '6–9 Weeks (Specialized Furniture Delivery)',
    image: '/src/assets/images/product_travertine_table_1791136809845.jpg',
    secondaryImages: [
      '/src/assets/images/product_travertine_table_1791136809845.jpg',
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/room_dining_architectural_1791136757816.jpg'
    ],
    finishes: ['Honed Warm Travertine', 'Silver Cloud Travertine'],
    isBestseller: false,
    isNew: true,
    featured: true
  },
  {
    id: 'monolith-travertine-table',
    name: 'Monolith Travertine Coffee Table',
    category: 'Living',
    categoryKey: 'tables',
    room: 'Living Room',
    price: 2950,
    priceFormatted: '$2,950',
    material: 'Honed Italian Silver Vein Travertine',
    finish: 'Low-Luster Penetrating Seal',
    dimensions: 'L 140cm · W 75cm · H 32cm',
    description: 'Carved from a continuous block of Italian travertine, featuring organic veining and an unadorned cubist form that grounds any open living room arrangement.',
    provenance: 'Sourced from Roman quarries; finished in Pietrasanta, Italy.',
    care: 'Coasters recommended for acidic beverages. Wipe immediately with clean damp cloth.',
    leadTime: '3–5 Weeks (Specialized Furniture Delivery)',
    image: '/src/assets/images/product_travertine_table_1791136809845.jpg',
    secondaryImages: [
      '/src/assets/images/product_travertine_table_1791136809845.jpg',
      '/src/assets/images/hero_luxury_interior_1791136718223.jpg',
      'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/collection_living_sculptural_1791136730628.jpg'
    ],
    finishes: ['Silver Vein Travertine', 'Classic Warm Roman Travertine'],
    isBestseller: true,
    isNew: false,
    featured: true
  },
  {
    id: 'kyoto-ash-dining-table',
    name: 'Kyoto Floating Ash Dining Table',
    category: 'Dining',
    categoryKey: 'tables',
    room: 'Dining Room',
    price: 4600,
    priceFormatted: '$4,600',
    material: 'Solid Japanese Tamo Ash with Exposed Corner Tenons',
    finish: 'Silk Matte Soap Finish',
    dimensions: 'L 240cm · W 100cm · H 74cm',
    description: 'Inspired by minimalist joinery traditions. The table top appears to float above inset corner legs, providing unobstructed legroom while displaying interlocking wood grain.',
    provenance: 'Crafted in Nagano, Japan by master joiners.',
    care: 'Maintain soap finish with mild vegetable soap solution every 6 months.',
    leadTime: '5–8 Weeks (Specialized Furniture Delivery)',
    image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Soap Finish Bleached Ash', 'Charcoal Smoked Ash'],
    isBestseller: false,
    isNew: true,
    featured: false
  },

  // 4. Storage & Credenzas
  {
    id: 'vesper-monolithic-credenza',
    name: 'Vesper Monolithic Credenza',
    category: 'Accent',
    categoryKey: 'storage',
    room: 'Living Room',
    price: 3900,
    priceFormatted: '$3,900',
    material: 'Dark European Walnut & Patinated Bronze Accents',
    finish: 'Satin Matte Lacquer',
    dimensions: 'W 220cm · D 50cm · H 78cm',
    description: 'Continuous grain wrapping across soft-close fluted doors. Concealed internal cable management and adjustable solid wood shelving accommodate audio-visual pieces or dinnerware seamlessly.',
    provenance: 'Individually bench-made in northern Italy.',
    care: 'Wipe with damp cloth and dry immediately. Keep away from excessive dampness.',
    leadTime: '4–6 Weeks (Specialized Furniture Delivery)',
    image: '/src/assets/images/editorial_showcase_furniture_1791136747094.jpg',
    secondaryImages: [
      '/src/assets/images/editorial_showcase_furniture_1791136747094.jpg',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/hero_luxury_interior_1791136718223.jpg'
    ],
    finishes: ['Dark European Walnut', 'Bleached Smoked Oak', 'Charcoal Ebonized Oak'],
    isBestseller: true,
    isNew: false,
    featured: true
  },
  {
    id: 'sylvan-accent-cabinet',
    name: 'Sylvan Ribbed Tall Cabinet',
    category: 'Accent',
    categoryKey: 'storage',
    room: 'Dining Room',
    price: 3450,
    priceFormatted: '$3,450',
    material: 'Ribbed Smoked European Oak & Cast Bronze Latches',
    finish: 'Low-Sheen Natural Wax',
    dimensions: 'W 110cm · D 48cm · H 175cm',
    description: 'An architectural vertical statement piece. Slender tambour doors glide smoothly along solid brass tracks to reveal stemware storage, mirrored backplate, and cedar drawers.',
    provenance: 'Handcrafted in the Alpine timber workshops of Austria.',
    care: 'Condition tambour timber slats with pure mineral oil annually.',
    leadTime: '5–7 Weeks (Specialized Furniture Delivery)',
    image: '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
    secondaryImages: [
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/editorial_showcase_furniture_1791136747094.jpg',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Ribbed Smoked Oak', 'Natural Bleached Oak', 'Dark Walnut'],
    isBestseller: false,
    isNew: true,
    featured: false
  },
  {
    id: 'nocturne-wardrobe',
    name: 'Nocturne Fluted Armoire & Wardrobe',
    category: 'Bedroom',
    categoryKey: 'storage',
    room: 'Bedroom',
    price: 6200,
    priceFormatted: '$6,200',
    material: 'Fluted American Black Walnut & Leather-Lined Shelves',
    finish: 'Hand-Waxed Natural Walnut',
    dimensions: 'W 140cm · D 62cm · H 210cm',
    description: 'A masterwork of quiet bedroom architecture. Dual fluted doors open silently to reveal sensor-activated warm recessed illumination, solid timber garment hangers, and soft-closing cedar drawers.',
    provenance: 'Individually bench-made in northern Italy.',
    care: 'Wipe with damp cloth and dry immediately. Keep away from excessive dampness.',
    leadTime: '6–8 Weeks (Specialized Furniture Delivery)',
    image: '/src/assets/images/room_bedroom_minimalist_1791136788538.jpg',
    secondaryImages: [
      '/src/assets/images/room_bedroom_minimalist_1791136788538.jpg',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Hand-Waxed Natural Walnut', 'Smoked European Oak'],
    isBestseller: false,
    isNew: true,
    featured: false
  },
  {
    id: 'coda-media-credenza',
    name: 'Coda Low Media Console & Credenza',
    category: 'Accent',
    categoryKey: 'storage',
    room: 'Living Room',
    price: 3250,
    priceFormatted: '$3,250',
    material: 'Smoked Oak Veneer, Solid Oak Ribbing & Travertine Inset',
    finish: 'Satin Organic Matte Oil',
    dimensions: 'W 200cm · D 45cm · H 48cm',
    description: 'A low architectural console engineered specifically for discreet media storage. Perforated acoustic speaker panels behind wood slats allow sound and remote signals to pass effortlessly.',
    provenance: 'Manufactured in Copenhagen, Denmark.',
    care: 'Dust weekly with electrostatic feather duster.',
    leadTime: '3–5 Weeks (Specialized Furniture Delivery)',
    image: 'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/product_travertine_table_1791136809845.jpg',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      '/src/assets/images/hero_luxury_interior_1791136718223.jpg'
    ],
    finishes: ['Smoked Oak & Travertine', 'Natural White Oak'],
    isBestseller: false,
    isNew: true,
    featured: false
  },

  // 5. Beds & Bedroom
  {
    id: 'lyra-platform-bed',
    name: 'Lyra Fluted Platform Bed',
    category: 'Bedroom',
    categoryKey: 'beds',
    room: 'Bedroom',
    price: 4200,
    priceFormatted: '$4,200',
    material: 'Solid Fluted European White Oak with Floating Ledges',
    finish: 'Clear Matte Protective Organic Oil',
    dimensions: 'King: W 215cm · L 225cm · H 105cm (Platform H 28cm)',
    description: 'An architectural focal point designed to ground the primary bedroom suite. The fluted timber headboard extends outwards to integrate cantilevered floating bedside plinths.',
    provenance: 'Crafted by master joiners in the Black Forest, Germany.',
    care: 'Dust fluting with soft bristle attachment. Natural timber will age gracefully.',
    leadTime: '5–7 Weeks (Specialized Furniture Delivery)',
    image: '/src/assets/images/room_bedroom_minimalist_1791136788538.jpg',
    secondaryImages: [
      '/src/assets/images/room_bedroom_minimalist_1791136788538.jpg',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Natural White Oak', 'Smoked Charcoal Oak', 'Warm American Walnut'],
    isBestseller: true,
    isNew: false,
    featured: true
  },
  {
    id: 'meridian-canopy-bed',
    name: 'Meridian Architectural Canopy Bed',
    category: 'Bedroom',
    categoryKey: 'beds',
    room: 'Bedroom',
    price: 4950,
    priceFormatted: '$4,950',
    material: 'Matte Blackened Steel Frame & American Walnut Headboard',
    finish: 'Oil-Rubbed Gunmetal & Walnut',
    dimensions: 'King: W 205cm · L 220cm · H 215cm',
    description: 'Slender architectural steel profile enclosing a serene sleeping sanctuary. Features suspended Belgian linen headboard cushions and precision hidden corner fastenings.',
    provenance: 'Fabricated in Lyon, France with hand-forged steel accents.',
    care: 'Wipe frame with dry microfiber cloth. Hand-wash cushion covers.',
    leadTime: '6–8 Weeks (Specialized Furniture Delivery)',
    image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Blackened Steel & Walnut', 'Brushed Bronze & Natural Oak'],
    isBestseller: false,
    isNew: true,
    featured: true
  },
  {
    id: 'haven-boucle-bed',
    name: 'Haven Curved Bouclé Upholstered Bed',
    category: 'Bedroom',
    categoryKey: 'beds',
    room: 'Bedroom',
    price: 3850,
    priceFormatted: '$3,850',
    material: 'Tactile Oat Bouclé & Solid Padded Beech Subframe',
    finish: 'Stain-Resistant Nano-Treated Bouclé',
    dimensions: 'King: W 210cm · L 228cm · H 112cm',
    description: 'Curved winged headboard enveloping you in soothing tactile luxury. Deep rounded base rails sit flush to the floor, creating a grounding centerpiece for peaceful slumber.',
    provenance: 'Tailored in Florence, Italy.',
    care: 'Spot clean with distilled water and mild upholstery foam.',
    leadTime: '4–6 Weeks (Specialized Furniture Delivery)',
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1505409859467-3a796fd5798e?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Oatmeal Heavy Bouclé', 'Warm Sand Velvet', 'Pearl Linen'],
    isBestseller: false,
    isNew: true,
    featured: false
  },

  // 6. Desks & Workspace
  {
    id: 'arcus-executive-desk',
    name: 'Arcus Cantilever Executive Desk',
    category: 'Accent',
    categoryKey: 'desks',
    room: 'Home Office',
    price: 3800,
    priceFormatted: '$3,800',
    material: 'Smoked American Walnut & Brushed Patinated Bronze',
    finish: 'Hand-Rubbed Organic Oil',
    dimensions: 'L 190cm · W 85cm · H 75cm',
    description: 'Engineered for executive focus and tactile pleasure. A floating drawer module with custom bronze drawer pulls hovers beside a substantial cantilevered slab leg with integrated invisible power routing.',
    provenance: 'Hand-built in Munich, Germany.',
    care: 'Wipe clean with soft microfiber cloth; nourish timber with beeswax annually.',
    leadTime: '4–6 Weeks (Specialized Furniture Delivery)',
    image: '/src/assets/images/room_office_architectural_1791136799998.jpg',
    secondaryImages: [
      '/src/assets/images/room_office_architectural_1791136799998.jpg',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Smoked American Walnut', 'Bleached Natural Oak'],
    isBestseller: true,
    isNew: false,
    featured: true
  },
  {
    id: 'nord-trestle-desk',
    name: 'Nord Minimalist Trestle Desk',
    category: 'Accent',
    categoryKey: 'desks',
    room: 'Home Office',
    price: 2650,
    priceFormatted: '$2,650',
    material: 'Bleached Nordic Oak with Mitered Shadow-Line Border',
    finish: 'Ultramatte Protective Shield',
    dimensions: 'L 170cm · W 78cm · H 74cm',
    description: 'Clean lines that foster calm concentration. A streamlined solid timber desktop resting upon architectural A-frame trestles, featuring an integrated hidden cable channel and soft-closing pen tray.',
    provenance: 'Crafted in Aarhus, Denmark.',
    care: 'Clean surface with damp cotton cloth. Resists tea and coffee rings.',
    leadTime: '3–4 Weeks (Specialized Furniture Delivery)',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['Bleached Nordic Oak', 'Smoked Charcoal Oak'],
    isBestseller: false,
    isNew: true,
    featured: false
  },
  {
    id: 'atelier-writing-bureau',
    name: 'Atelier Compact Fluted Bureau',
    category: 'Accent',
    categoryKey: 'desks',
    room: 'Home Office',
    price: 2950,
    priceFormatted: '$2,950',
    material: 'American Walnut with Solid Cast Brass Tambour Pulls',
    finish: 'Low-Sheen Organic Wax Finish',
    dimensions: 'W 120cm · D 60cm · H 92cm (Desktop H 74cm)',
    description: 'A compact writing desk featuring a gliding fluted tambour cover that closes over laptops and papers to restore visual calm at the end of the day. Internal compartments lined in saddlery leather.',
    provenance: 'Bench-crafted in Zurich, Switzerland.',
    care: 'Dust brass hardware with dry flannel. Condition walnut twice yearly.',
    leadTime: '4–6 Weeks (Specialized Furniture Delivery)',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1600&q=80',
    secondaryImages: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1600&q=80',
      '/src/assets/images/craftsmanship_detail_wood_1791136769050.jpg',
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1600&q=80'
    ],
    finishes: ['American Walnut & Brass', 'Ebonized Oak & Gunmetal'],
    isBestseller: false,
    isNew: true,
    featured: false
  }
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'col-living',
    name: 'Living Collection',
    tagline: 'Curved silhouettes & tactile bouclé',
    description: 'Low-slung modular seating, sculptural armchairs, and organic stone tables curated for effortless gatherings and repose.',
    image: '/src/assets/images/hero_luxury_interior_1791136718223.jpg',
    category: 'Living'
  },
  {
    id: 'col-dining',
    name: 'Dining Collection',
    tagline: 'Monolithic woods & quiet hospitality',
    description: 'Substantial solid oak dining tables paired with cushioned chairs crafted for long, memorable shared meals.',
    image: '/src/assets/images/room_dining_architectural_1791136757816.jpg',
    category: 'Dining'
  },
  {
    id: 'col-bedroom',
    name: 'Bedroom Sanctuary',
    tagline: 'Calm lines & natural linens',
    description: 'Low-profile platform beds with fluted timber headboards and tactile linen bedding that foster restorative rest.',
    image: '/src/assets/images/room_bedroom_minimalist_1791136788538.jpg',
    category: 'Bedroom'
  },
  {
    id: 'col-accent',
    name: 'Accent & Occasional',
    tagline: 'Singular statement pieces',
    description: 'Architectural credenzas, honed travertine tables, and sculpted lighting designed to punctuate timeless interiors.',
    image: '/src/assets/images/collection_living_sculptural_1791136730628.jpg',
    category: 'Accent'
  }
];

export const ROOMS: RoomItem[] = [
  {
    id: 'room-living',
    name: 'Living Room',
    category: 'Living',
    description: 'Sanctuaries of warmth and proportion where sculptural silhouettes anchor everyday life.',
    image: '/src/assets/images/hero_luxury_interior_1791136718223.jpg'
  },
  {
    id: 'room-dining',
    name: 'Dining Room',
    category: 'Dining',
    description: 'Sculptural tables and upholstered seating that foster intimate evening conversations.',
    image: '/src/assets/images/room_dining_architectural_1791136757816.jpg'
  },
  {
    id: 'room-bedroom',
    name: 'Bedroom',
    category: 'Bedroom',
    description: 'Serene sanctuaries designed around quiet tones, soft textiles, and grounding timber.',
    image: '/src/assets/images/room_bedroom_minimalist_1791136788538.jpg'
  },
  {
    id: 'room-office',
    name: 'Home Office',
    category: 'Home Office',
    description: 'Distraction-free executive desks and tailored leather armchairs built for deep focus.',
    image: '/src/assets/images/room_office_architectural_1791136799998.jpg'
  }
];

export const INSPIRATION_GALLERY: GalleryItem[] = [
  {
    id: 'insp-1',
    title: 'The Atrium Residence',
    subtitle: 'Milan, Italy · Solis Curved Sectional & Travertine Table',
    image: '/src/assets/images/hero_luxury_interior_1791136718223.jpg',
    aspect: 'landscape'
  },
  {
    id: 'insp-2',
    title: 'The Courtyard Villa',
    subtitle: 'Kyoto, Japan · Maru Smoked Oak Dining Table',
    image: '/src/assets/images/room_dining_architectural_1791136757816.jpg',
    aspect: 'portrait'
  },
  {
    id: 'insp-3',
    title: 'The Loft Pavillion',
    subtitle: 'Copenhagen, Denmark · Vesper Credenza & Studio Objects',
    image: '/src/assets/images/editorial_showcase_furniture_1791136747094.jpg',
    aspect: 'square'
  },
  {
    id: 'insp-4',
    title: 'Sanctuary Suite',
    subtitle: 'Geneva, Switzerland · Minimalist Bedding & Fluted Oak',
    image: '/src/assets/images/room_bedroom_minimalist_1791136788538.jpg',
    aspect: 'landscape'
  },
  {
    id: 'insp-5',
    title: 'Executive Study',
    subtitle: 'Zurich, Switzerland · Floating Desk & Leather Accent',
    image: '/src/assets/images/room_office_architectural_1791136799998.jpg',
    aspect: 'portrait'
  }
];
