import { Product } from '../types';
import { IMAGES } from './images';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    name: 'Arden Curved Bouclé Sofa',
    slug: 'arden-curved-boucle-sofa',
    category: 'sofas',
    room: 'living-room',
    price: 1890,
    originalPrice: 2150,
    rating: 4.9,
    reviewCount: 48,
    isBestseller: true,
    isNew: false,
    featured: true,
    tagline: 'Sculptural organic profile wrapped in rich Italian bouclé.',
    description: 'The Arden 3-Seater Sofa harmonizes fluid architectural contours with generous deep cushioning. Hand-crafted over a kiln-dried FSC-certified European hardwood frame, it features multi-density high-resilience foam wrapped in feather-down blend ticking for plush yet structured comfort.',
    dimensions: {
      width: '94" W (238 cm)',
      depth: '39" D (99 cm)',
      height: '31" H (78 cm)',
      seatHeight: '17.5" SH (44 cm)',
      weight: '168 lbs (76 kg)'
    },
    materials: [
      'Heavyweight Italian wool-blend bouclé (92% wool, 8% poly)',
      'Kiln-dried FSC-certified solid beech & hardwood core',
      'High-resilience foam core with hypoallergenic goose down feather topper',
      'Concealed matte black powder-coated steel glides'
    ],
    careInstructions: [
      'Vacuum regularly with a soft upholstery brush attachment',
      'Blot spills immediately with a clean, undyed absorbent cloth',
      'Professional cleaning recommended for deeper maintenance',
      'Keep away from prolonged direct harsh sunlight to preserve fiber texture'
    ],
    colors: [
      { name: 'Warm Ivory Bouclé', hex: '#F3EFEA' },
      { name: 'Oatmeal Tweed', hex: '#D7CABE' },
      { name: 'Charcoal Texture', hex: '#3B3835' }
    ],
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'Leaves warehouse in 3-5 business days',
    reviews: [
      {
        id: 'rev-01',
        author: 'Elena Vance',
        rating: 5,
        date: '2 weeks ago',
        title: 'Centerpiece of our living room',
        comment: 'The craftsmanship is exceptional. The bouclé fabric feels extraordinarily soft yet holds its architectural shape beautifully. Delivery was prompt and white-glove setup was flawless.',
        verified: true
      },
      {
        id: 'rev-02',
        author: 'Marcus Sterling',
        rating: 5,
        date: '1 month ago',
        title: 'Worth every single penny',
        comment: 'We spent months searching for a curved sofa that did not sacrifice seating ergonomics. The Arden is both sculptural art and genuinely comfortable for long evenings of conversation.',
        verified: true
      }
    ]
  },
  {
    id: 'prod-02',
    name: 'Rowan Solid Oak Dining Table',
    slug: 'rowan-solid-oak-dining-table',
    category: 'tables',
    room: 'dining-room',
    price: 1450,
    originalPrice: 1650,
    rating: 4.9,
    reviewCount: 36,
    isBestseller: true,
    isNew: false,
    featured: true,
    tagline: 'Hand-rubbed white oak with pillared trestle architecture.',
    description: 'Designed as the anchor for quiet family breakfasts and lively dinner gatherings alike. The Rowan Dining Table features a substantial 1.75-inch solid European White Oak tabletop set above sculptural column pillars, finished with an organic matte UV-cured oil.',
    dimensions: {
      width: '86" W (218 cm)',
      depth: '40" D (101 cm)',
      height: '30" H (76 cm)',
      weight: '210 lbs (95 kg)'
    },
    materials: [
      'Solid European White Oak (FSC Certified)',
      'Traditional mortise and tenon joinery',
      'Low-VOC non-toxic plant-based matte lacquer finish'
    ],
    careInstructions: [
      'Wipe with a damp microfiber cloth and mild natural soap',
      'Always use trivets or placemats under high-heat cookery',
      'Apply natural beeswax conditioning oil once per year'
    ],
    colors: [
      { name: 'Natural White Oak', hex: '#D8C5A5' },
      { name: 'Smoked Oak', hex: '#635345' },
      { name: 'Ebonized Black Oak', hex: '#2A2826' }
    ],
    images: [
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'In Stock - Ready to ship',
    reviews: [
      {
        id: 'rev-03',
        author: 'Julian Croft',
        rating: 5,
        date: '3 weeks ago',
        title: 'Timeless heirloom quality',
        comment: 'The wood grain is stunning in natural daylight. Sturdy enough for our 3 children while remaining visually airy and sophisticated.',
        verified: true
      }
    ]
  },
  {
    id: 'prod-03',
    name: 'Milo Sculptural Lounge Chair',
    slug: 'milo-sculptural-lounge-chair',
    category: 'chairs',
    room: 'living-room',
    price: 780,
    rating: 4.8,
    reviewCount: 52,
    isBestseller: true,
    isNew: false,
    featured: true,
    tagline: 'Curved walnut silhouette paired with sheared merino wool.',
    description: 'A study in mid-century Scandinavian simplicity reimagined for the modern sanctuary. Milo embraces the seated form with an ergonomically contoured backrest, solid American Walnut arms, and tactile textured shearling.',
    dimensions: {
      width: '32" W (81 cm)',
      depth: '34" D (86 cm)',
      height: '31" H (79 cm)',
      seatHeight: '16.5" SH (42 cm)',
      weight: '44 lbs (20 kg)'
    },
    materials: [
      'Solid kiln-dried American Walnut wood frame',
      'Plush faux-shearling bouclé weave (stain resistant)',
      'Reinforced webbed internal seat suspension'
    ],
    careInstructions: [
      'Spot clean with lukewarm distilled water and natural soap',
      'Brush gently with a dry soft bristle brush'
    ],
    colors: [
      { name: 'Cream Shearling', hex: '#F2ECE1' },
      { name: 'Camel Wool', hex: '#C6A98B' },
      { name: 'Olive Felt', hex: '#636756' }
    ],
    images: [
      'https://images.unsplash.com/photo-1580481077195-c3a821a5060f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'Leaves warehouse in 2 business days',
    reviews: [
      {
        id: 'rev-04',
        author: 'Sophia Chen',
        rating: 5,
        date: '2 months ago',
        title: 'My favorite reading nook chair',
        comment: 'So comfortable and the walnut finish has a warm, silky feel. Everyone who visits immediately sits here.',
        verified: true
      }
    ]
  },
  {
    id: 'prod-04',
    name: 'Elara Fluted Walnut Sideboard',
    slug: 'elara-fluted-walnut-sideboard',
    category: 'storage',
    room: 'living-room',
    price: 1290,
    originalPrice: 1450,
    rating: 4.9,
    reviewCount: 29,
    isBestseller: true,
    isNew: true,
    featured: true,
    tagline: 'Tambour fluted detailing with integrated soft-close drawers.',
    description: 'Defined by precision rhythmic fluting across continuous sliding door panels, the Elara Sideboard offers generous concealed storage with adjustable internal shelving and discrete rear cord routing for entertainment systems.',
    dimensions: {
      width: '72" W (182 cm)',
      depth: '19" D (48 cm)',
      height: '32" H (81 cm)',
      weight: '145 lbs (65 kg)'
    },
    materials: [
      'Solid Walnut tambour slats on flexible fabric backing',
      'Warm Walnut veneer casing with solid wood edge banding',
      'Austrian Blum soft-close push-to-open hardware',
      'Brass accent leveler feet'
    ],
    careInstructions: [
      'Dust with a dry lint-free cloth',
      'Do not place in direct line of intense air conditioning or heating vents'
    ],
    colors: [
      { name: 'Natural American Walnut', hex: '#634938' },
      { name: 'Bleached Ash', hex: '#D2C4B1' }
    ],
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'In Stock - Ready to ship'
  },
  {
    id: 'prod-05',
    name: 'Sora Upholstered Linen Bed',
    slug: 'sora-upholstered-linen-bed',
    category: 'beds',
    room: 'bedroom',
    price: 1650,
    rating: 4.9,
    reviewCount: 41,
    isBestseller: false,
    isNew: true,
    featured: true,
    tagline: 'Floating low-profile platform in breathable Belgian linen.',
    description: 'An architectural shelter bed designed to create an immediate feeling of serenity. The Sora Bed combines an elongated pillowed headboard with an integrated recessed base that creates a gentle hovering effect.',
    dimensions: {
      width: '82" W (208 cm)',
      depth: '89" L (226 cm)',
      height: '42" H (106 cm)',
      weight: '185 lbs (84 kg)'
    },
    materials: [
      '100% Belgian Flax Linen upholstery (pre-washed for soft hand-feel)',
      'Solid birch slat platform system — no box spring required',
      'Kiln-dried pine inner structure with padded foam rails'
    ],
    careInstructions: [
      'Slipcover removable and dry-cleanable',
      'Steam lightly to refresh linen drape'
    ],
    colors: [
      { name: 'Unbleached Natural Linen', hex: '#E2D9CB' },
      { name: 'Charcoal Slate', hex: '#3E3B38' },
      { name: 'Sage Mist', hex: '#878C7E' }
    ],
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef2?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'Leaves warehouse in 5-7 business days'
  },
  {
    id: 'prod-06',
    name: 'Vesper Travertine Coffee Table',
    slug: 'vesper-travertine-coffee-table',
    category: 'tables',
    room: 'living-room',
    price: 620,
    originalPrice: 720,
    rating: 4.8,
    reviewCount: 22,
    isBestseller: false,
    isNew: false,
    featured: true,
    tagline: 'Honed Italian travertine stone with organic rounded edges.',
    description: 'Celebrating the natural geologic porosity and warm cream veining of authentic Italian travertine. Each Vesper table is quarried in Tivoli and hand-honed to a smooth, matte finish that highlights the unique character of the stone.',
    dimensions: {
      width: '48" W (122 cm)',
      depth: '28" D (71 cm)',
      height: '14" H (35 cm)',
      weight: '115 lbs (52 kg)'
    },
    materials: [
      'Genuine Italian Roman Travertine',
      'Porous surface sealed with breathable food-safe matte sealant'
    ],
    careInstructions: [
      'Clean immediately with pH-neutral stone cleaner or warm water',
      'Avoid acidic substances like vinegar, citrus, or wine'
    ],
    colors: [
      { name: 'Honed Warm Travertine', hex: '#E7DDD0' },
      { name: 'Nero Marquina Black', hex: '#201F1E' }
    ],
    images: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'In Stock - Ready to ship'
  },
  {
    id: 'prod-07',
    name: 'Kanso Minimalist Writing Desk',
    slug: 'kanso-minimalist-writing-desk',
    category: 'office',
    room: 'home-office',
    price: 890,
    rating: 4.9,
    reviewCount: 19,
    isBestseller: false,
    isNew: true,
    featured: true,
    tagline: 'Solid white oak desk with discrete integrated cable trough.',
    description: 'An antidote to clutter in the work environment. Kanso offers a generous, seamless surface with a concealed magnetic cable drop and a velvet-lined single drawer for architectural notes and work essentials.',
    dimensions: {
      width: '58" W (147 cm)',
      depth: '26" D (66 cm)',
      height: '30" H (76 cm)',
      weight: '78 lbs (35 kg)'
    },
    materials: [
      'Solid White Oak top and turned legs',
      'Concealed anodized aluminum cable canal',
      'Soft-close undermount drawer glides'
    ],
    careInstructions: [
      'Wipe down with soft cloth',
      'Use leather desk pad for prolonged ballpoint pen pressure'
    ],
    colors: [
      { name: 'Natural White Oak', hex: '#D8C5A5' },
      { name: 'Smoked Walnut', hex: '#584435' }
    ],
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'Leaves warehouse in 2 business days'
  },
  {
    id: 'prod-08',
    name: 'Nura Outdoor Teak Lounge Set',
    slug: 'nura-outdoor-teak-lounge-set',
    category: 'outdoor',
    room: 'outdoor',
    price: 1950,
    originalPrice: 2200,
    rating: 4.9,
    reviewCount: 15,
    isBestseller: true,
    isNew: true,
    featured: true,
    tagline: 'Grade-A SVLK Indonesian teak with weather-resistant rope.',
    description: 'Engineered to withstand sun, rain, and coastal air without compromising on interior-grade aesthetic. Includes 1 lounge sofa and 2 matching armchairs with reticulated dry-fast foam cushions wrapped in Sunbrella® performance linen.',
    dimensions: {
      width: '78" W (Sofa) / 32" W (Chair)',
      depth: '35" D (89 cm)',
      height: '29" H (74 cm)',
      weight: '140 lbs set (63 kg)'
    },
    materials: [
      'Sustainably harvested Grade-A Plantation Teak (high natural oil content)',
      'Solution-dyed Sunbrella® acrylic fabric (fade, stain & mildew proof)',
      'UV-stabilized olefin rope weave'
    ],
    careInstructions: [
      'Teak will develop a distinguished silver-gray patina over time',
      'Store cushions in dry storage during severe winter freezes'
    ],
    colors: [
      { name: 'Golden Teak / Sand Cushion', hex: '#BE9A6E' },
      { name: 'Weathered Teak / Charcoal', hex: '#877B70' }
    ],
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'In Stock - Ready to ship'
  },
  {
    id: 'prod-09',
    name: 'Koto Cane Dining Chair (Pair of 2)',
    slug: 'koto-cane-dining-chair',
    category: 'chairs',
    room: 'dining-room',
    price: 580,
    rating: 4.7,
    reviewCount: 38,
    isBestseller: false,
    isNew: false,
    featured: false,
    tagline: 'Bentwood solid beech frame with hand-woven French cane.',
    description: 'An enduring modernist icon, the Koto Dining Chair offers an airy aesthetic with supple woven rattan webbing and a solid steam-bent wood frame. Ergonomically reclined for prolonged dinner conversations.',
    dimensions: {
      width: '20" W (51 cm)',
      depth: '22" D (56 cm)',
      height: '32" H (81 cm)',
      seatHeight: '18" SH (46 cm)',
      weight: '16 lbs each (7 kg)'
    },
    materials: [
      'Solid steam-bent European Beech',
      'Natural hand-woven French rattan cane weave'
    ],
    careInstructions: [
      'Wipe down with damp cloth',
      'Caning benefits from seasonal moisture; avoid dry radiator blasts'
    ],
    colors: [
      { name: 'Natural Beech Cane', hex: '#DFCBB5' },
      { name: 'Matte Ebonized Black', hex: '#262422' }
    ],
    images: [
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'In Stock - Ready to ship'
  },
  {
    id: 'prod-10',
    name: 'Kallan Fluted Oak Console Table',
    slug: 'kallan-fluted-oak-console-table',
    category: 'tables',
    room: 'living-room',
    price: 1120,
    rating: 4.9,
    reviewCount: 29,
    isBestseller: false,
    isNew: true,
    featured: true,
    tagline: 'Sculptural curved console in solid white oak with honed travertine inlay.',
    description: 'An architectural focal point for gallery corridors, entry foyers, and living spaces. The Kallan Console Table features soft pillowed perimeter curves, fluted solid oak pillars, and an integrated honed Roman travertine surface with organic edge detailing.',
    dimensions: {
      width: '64" W (162 cm)',
      depth: '16" D (41 cm)',
      height: '32" H (81 cm)',
      weight: '98 lbs (44 kg)'
    },
    materials: [
      'Solid FSC-certified European White Oak',
      'Honed natural Roman travertine marble top',
      'Hand-applied matte organic wax oil finish',
      'Concealed anti-tip wall anchoring hardware'
    ],
    careInstructions: [
      'Wipe timber and stone surfaces with a damp microfiber cloth',
      'Reapply natural botanical stone balm annually',
      'Use felt coasters under ceramic or metallic vessels'
    ],
    colors: [
      { name: 'Natural White Oak / Travertine', hex: '#D8C5A5' },
      { name: 'Smoked Walnut Finish', hex: '#584435' }
    ],
    images: [
      IMAGES.consoleTable,
      'https://images.unsplash.com/photo-1533090161767-e6ffed986b88?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'Crafted to Order (2-3 weeks)'
  },
  {
    id: 'prod-11',
    name: 'Oren Swivel Wool Armchair',
    slug: 'oren-swivel-wool-armchair',
    category: 'chairs',
    room: 'living-room',
    price: 850,
    originalPrice: 950,
    rating: 4.8,
    reviewCount: 31,
    isBestseller: false,
    isNew: true,
    featured: false,
    tagline: 'Cocooning tub silhouette with hidden 360-degree silent swivel.',
    description: 'Engineered for seamless conversation flow in open living concepts. Oren wraps the body in a continuous curved wing that gently curves inward, resting atop a concealed heavy steel bearing mechanism.',
    dimensions: {
      width: '33" W (84 cm)',
      depth: '33" D (84 cm)',
      height: '30" H (76 cm)',
      seatHeight: '17" SH (43 cm)',
      weight: '58 lbs (26 kg)'
    },
    materials: [
      'Danish wool felt weave (80% wool, 20% recycled fiber)',
      'Molded cold-cure foam over welded steel inner armature',
      'Silent ball-bearing 360-degree swivel plate'
    ],
    careInstructions: [
      'Vacuum with soft brush',
      'Wool naturally repels moisture and stains'
    ],
    colors: [
      { name: 'Oatmeal Wool', hex: '#DED3C4' },
      { name: 'Muted Forest Green', hex: '#52594D' },
      { name: 'Espresso Melange', hex: '#3B322B' }
    ],
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'Leaves warehouse in 3 business days'
  },
  {
    id: 'prod-12',
    name: 'Linden Oak Nightstand',
    slug: 'linden-oak-nightstand',
    category: 'storage',
    room: 'bedroom',
    price: 420,
    rating: 4.9,
    reviewCount: 24,
    isBestseller: false,
    isNew: false,
    featured: false,
    tagline: 'Cantilevered solid oak drawer with open lower shelf.',
    description: 'The companion to our Sora Bed, Linden provides a soft tactile bedside presence. Featuring a seamless mitred solid wood casing, one spacious soft-close drawer with solid brass pulls, and a lower shelf for books.',
    dimensions: {
      width: '22" W (56 cm)',
      depth: '18" D (46 cm)',
      height: '21" H (53 cm)',
      weight: '38 lbs (17 kg)'
    },
    materials: [
      'Solid White Oak and oak veneer',
      'Dovetail joinery on solid oak drawer box',
      'Hand-finished brushed brass button pull'
    ],
    careInstructions: [
      'Wipe with soft lint-free cloth',
      'Use coasters under bedtime water carafes'
    ],
    colors: [
      { name: 'Natural White Oak', hex: '#D8C5A5' },
      { name: 'Smoked Walnut', hex: '#584435' }
    ],
    images: [
      'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'In Stock - Ready to ship'
  },
  {
    id: 'prod-13',
    name: 'Kyoto Slatted Low Media Console',
    slug: 'kyoto-slatted-low-media-console',
    category: 'storage',
    room: 'living-room',
    price: 980,
    originalPrice: 1150,
    rating: 4.8,
    reviewCount: 18,
    isBestseller: false,
    isNew: false,
    featured: false,
    tagline: 'Japandi slatted sliding doors with acoustic and infrared transparency.',
    description: 'Designed with continuous horizontal wood slats that allow remote control IR signals and ventilation to pass through seamlessly while concealing consoles, speakers, and cables.',
    dimensions: {
      width: '68" W (173 cm)',
      depth: '18" D (46 cm)',
      height: '20" H (51 cm)',
      weight: '92 lbs (42 kg)'
    },
    materials: [
      'Solid White Oak slats and casing',
      'Rear perforated steel cable access panel'
    ],
    careInstructions: [
      'Dust between slats with a microfiber wand'
    ],
    colors: [
      { name: 'Natural White Oak', hex: '#D8C5A5' },
      { name: 'Ebonized Black', hex: '#262422' }
    ],
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'Leaves warehouse in 3-5 business days'
  },
  {
    id: 'prod-14',
    name: 'Vance Ergonomic Leather Desk Chair',
    slug: 'vance-ergonomic-leather-desk-chair',
    category: 'office',
    room: 'home-office',
    price: 890,
    rating: 4.9,
    reviewCount: 35,
    isBestseller: false,
    isNew: true,
    featured: false,
    tagline: 'Sculpted American walnut framing top-grain Italian saddlery leather.',
    description: 'Conceived for uncompromised lumbar support and executive composure. The Vance Desk Chair unites continuous steam-bent solid American walnut with supple, hand-stitched Italian saddlery leather, a pneumatic height mechanism, and a silent 360-degree swivel bronze star base.',
    dimensions: {
      width: '26" W (66 cm)',
      depth: '27" D (68 cm)',
      height: '36-39" H (91-99 cm)',
      seatHeight: '18-21" SH (46-53 cm)',
      weight: '42 lbs (19 kg)'
    },
    materials: [
      'Top-grain full-aniline Italian saddlery leather',
      'Steam-bent kiln-dried American Walnut frame',
      'Solid cast bronze and high-tensile steel swivel base',
      'High-resilience dual-density memory foam core'
    ],
    careInstructions: [
      'Condition leather twice yearly with natural beeswax balm',
      'Wipe walnut arms with dry lint-free cloth',
      'Avoid placing directly against intense radiant heat sources'
    ],
    colors: [
      { name: 'Cognac Saddle Leather', hex: '#9E5D34' },
      { name: 'Espresso Black Leather', hex: '#262322' }
    ],
    images: [
      IMAGES.officeChair,
      'https://images.unsplash.com/photo-1580481077195-c3a821a506cb?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'In Stock - Ready to dispatch'
  },
  {
    id: 'prod-15',
    name: 'Bala Bouclé Ottoman Bench',
    slug: 'bala-boucle-ottoman-bench',
    category: 'chairs',
    room: 'bedroom',
    price: 460,
    rating: 4.8,
    reviewCount: 26,
    isBestseller: false,
    isNew: false,
    featured: false,
    tagline: 'Pill-shaped upholstered bench with solid oak reveal base.',
    description: 'An adaptable accent at the foot of the bed or in the entryway. Bala features gentle curved edges upholstered in soft bouclé, resting on a recessed solid oak shadow-line base.',
    dimensions: {
      width: '52" W (132 cm)',
      depth: '18" D (46 cm)',
      height: '18" H (46 cm)',
      weight: '36 lbs (16 kg)'
    },
    materials: [
      'Heavyweight Italian bouclé wool weave',
      'FSC solid oak plinth',
      'Ultra high-density commercial resilience foam'
    ],
    careInstructions: [
      'Vacuum regularly',
      'Spot clean with gentle foam upholstery cleaner'
    ],
    colors: [
      { name: 'Warm Cream Bouclé', hex: '#F3EFEA' },
      { name: 'Camel Tan', hex: '#C2A383' }
    ],
    images: [
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'Leaves warehouse in 2 business days'
  },
  {
    id: 'prod-16',
    name: 'Talia Woven Rattan Bookcase',
    slug: 'talia-woven-rattan-bookcase',
    category: 'storage',
    room: 'living-room',
    price: 1150,
    rating: 4.7,
    reviewCount: 14,
    isBestseller: false,
    isNew: false,
    featured: false,
    tagline: 'Arched solid ash framework with natural cane backing.',
    description: 'An architectural statement piece combining a grand Romanesque arch with hand-woven French cane paneling. Four deep shelves provide elegant open display for ceramics, art monographs, and treasured objects.',
    dimensions: {
      width: '38" W (97 cm)',
      depth: '16" D (41 cm)',
      height: '76" H (193 cm)',
      weight: '86 lbs (39 kg)'
    },
    materials: [
      'Solid European Ash wood frame',
      'Natural hand-woven cane back panel',
      'Wall anti-tip safety hardware included'
    ],
    careInstructions: [
      'Dust shelves regularly with clean cloth',
      'Secure to wall studs with provided bracket kit'
    ],
    colors: [
      { name: 'Natural Bleached Ash', hex: '#DDD2C3' },
      { name: 'Dark Smoked Ash', hex: '#443B33' }
    ],
    images: [
      'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=1000&q=80'
    ],
    inStock: true,
    leadTime: 'Leaves warehouse in 4-6 business days'
  }
];
