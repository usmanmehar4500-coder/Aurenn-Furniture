/**
 * Auren Living furniture catalog. Product IDs and listed prices are used by
 * the existing cart, wishlist, and product detail pages.
 */

window.AUREN_PRODUCTS = [
  // ==========================================
  // 1. SOFAS & SECTIONALS
  // ==========================================
  {
    id: "solis-curved-sectional",
    name: "Comfortable Living Room Sofa",
    category: "Sofas",
    categoryKey: "sofas",
    room: "Living Room",
    price: 1358000,
    priceFormatted: "PKR 1,358,000",
    material: "Soft upholstery and a solid wood frame",
    finish: "Warm neutral fabric and natural wood",
    dimensions: "W 280cm · D 115cm · H 72cm (Seat H 42cm)",
    description: "A roomy, comfortable sofa for relaxing and spending time together.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/curved_boucle_sofa_1793206840288.jpg",
    secondaryImages: [
      "/src/assets/images/curved_boucle_sofa_1793206840288.jpg",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    finishes: ["Light beige", "Natural cream", "Soft grey"],
    isBestseller: true,
    isNew: false,
    featured: true
  },
  {
    id: "elysian-linear-sectional",
    name: "Family Sofa Set",
    category: "Sofas",
    categoryKey: "sofas",
    room: "Living Room",
    price: 1456000,
    priceFormatted: "PKR 1,456,000",
    material: "Comfortable upholstery with a wooden base",
    finish: "Natural fabric and wood",
    dimensions: "W 320cm · D 125cm · H 70cm (Seat H 41cm)",
    description: "A spacious sofa set made for family gatherings and guests.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/auren_editorial_lounge_1789960768862.jpg",
    secondaryImages: [
      "https://images.unsplash.com/photo-1540518614846-7ede433c4ef3?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    finishes: ["Natural linen", "Soft beige", "Warm grey"],
    isBestseller: false,
    isNew: true,
    featured: true
  },
  {
    id: "valen-leather-sofa",
    name: "Leather Sofa",
    category: "Sofas",
    categoryKey: "sofas",
    room: "Living Room",
    price: 1526000,
    priceFormatted: "PKR 1,526,000",
    material: "Leather upholstery with a wooden frame",
    finish: "Warm brown leather and dark wood",
    dimensions: "W 240cm · D 98cm · H 74cm (Seat H 43cm)",
    description: "A comfortable sofa with a warm, easy-to-match look.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/auren_editorial_lounge_1789960768862.jpg",
    secondaryImages: [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    finishes: ["Tan leather", "Brown leather", "Dark wood"],
    isBestseller: true,
    isNew: false,
    featured: false
  },

  // ==========================================
  // 2. LOUNGE CHAIRS
  // ==========================================
  {
    id: "kova-sculptural-chair",
    name: "Comfortable Lounge Chair",
    category: "Chairs",
    categoryKey: "chairs",
    room: "Living Room",
    price: 686000,
    priceFormatted: "PKR 686,000",
    material: "Soft upholstery and a sturdy base",
    finish: "Natural fabric",
    dimensions: "W 88cm · D 84cm · H 76cm (Seat H 40cm)",
    description: "A supportive chair for relaxing in the living room.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/sculptural_armchair_1793206855896.jpg",
    secondaryImages: [
      "/src/assets/images/sculptural_armchair_1793206855896.jpg",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1580481077111-2e650d0a7a37?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    finishes: ["Natural cream", "Beige fabric", "Olive fabric"],
    isBestseller: true,
    isNew: false,
    featured: true
  },
  {
    id: "brun-reading-chair",
    name: "Wooden Armchair",
    category: "Chairs",
    categoryKey: "chairs",
    room: "Living Room",
    price: 602000,
    priceFormatted: "PKR 602,000",
    material: "Wood frame with comfortable upholstery",
    finish: "Dark wood and light fabric",
    dimensions: "W 82cm · D 80cm · H 74cm (Seat H 41cm)",
    description: "A simple wooden armchair with a comfortable seat.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/sculptural_armchair_1793206855896.jpg",
    secondaryImages: [
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1580481077111-2e650d0a7a37?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    finishes: ["Cream fabric", "Brown fabric", "Green fabric"],
    isBestseller: false,
    isNew: true,
    featured: false
  },
  {
    id: "aethel-dining-chair",
    name: "Wooden Dining Chairs",
    category: "Dining Chairs",
    categoryKey: "chairs",
    room: "Dining Room",
    price: 546000,
    priceFormatted: "PKR 546,000",
    material: "Wood frame with a comfortable seat",
    finish: "Natural wood finish",
    dimensions: "W 56cm · D 54cm · H 78cm (Seat H 46cm)",
    description: "Wooden chairs for your dining table and family meals.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/dining_table_wood_1793206869380.jpg",
    secondaryImages: [
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    finishes: ["Natural wood and tan seat", "Dark wood and grey seat", "Wood finish"],
    isBestseller: true,
    isNew: false,
    featured: false
  },
  {
    id: "soren-cane-chair",
    name: "Wooden Cane Chair",
    category: "Chairs",
    categoryKey: "chairs",
    room: "Living Room",
    price: 638400,
    priceFormatted: "PKR 638,400",
    material: "Wood frame with a woven cane back",
    finish: "Natural wood and cane",
    dimensions: "W 74cm · D 78cm · H 75cm (Seat H 41cm)",
    description: "A light, comfortable chair with a natural woven cane back.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/sculptural_armchair_1793206855896.jpg",
    secondaryImages: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1580481077111-2e650d0a7a37?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    finishes: ["Brown wood and natural cane", "Light wood and natural cane"],
    isBestseller: false,
    isNew: true,
    featured: false
  },

  // ==========================================
  // 3. DINING TABLES
  // ==========================================
  {
    id: "maru-dining-table",
    name: "Wooden Dining Table",
    category: "Dining Tables",
    categoryKey: "tables",
    room: "Dining Room",
    price: 1568000,
    priceFormatted: "PKR 1,568,000",
    material: "Quality wood with a natural finish",
    finish: "Warm natural wood finish",
    dimensions: "L 260cm · W 105cm · H 75cm",
    description: "A family-sized table for everyday meals and special occasions.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/dining_table_wood_1793206869380.jpg",
    secondaryImages: [
      "/src/assets/images/dining_table_wood_1793206869380.jpg",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    finishes: ["Natural wood", "Dark wood", "Light wood"],
    isBestseller: true,
    isNew: false,
    featured: true
  },
  {
    id: "palais-pedestal-table",
    name: "Round Dining Table",
    category: "Dining Tables",
    categoryKey: "tables",
    room: "Dining Room",
    price: 1624000,
    priceFormatted: "PKR 1,624,000",
    material: "Natural stone with a sturdy base",
    finish: "Smooth natural stone",
    dimensions: "Diameter 150cm · H 75cm",
    description: "A round table that makes it easy to gather around for meals.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/dining_table_wood_1793206869380.jpg",
    secondaryImages: [
      "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    finishes: ["Light stone", "Green stone"],
    isBestseller: false,
    isNew: true,
    featured: false
  },
  {
    id: "monolith-travertine-table",
    name: "Wooden Center Table",
    category: "Dining Tables",
    categoryKey: "tables",
    room: "Living Room",
    price: 812000,
    priceFormatted: "PKR 812,000",
    material: "Quality wood with a smooth finish",
    finish: "Natural wood finish",
    dimensions: "W 130cm · D 75cm · H 38cm",
    description: "A handy center table for your living room.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/product_travertine_table_1791136809845.jpg",
    secondaryImages: [
      "/src/assets/images/product_travertine_table_1791136809845.jpg",
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=75&auto=format",
      "/src/assets/images/product_travertine_table_1791136809845.jpg"
    ],
    finishes: ["Warm beige", "Light stone", "Natural stone"],
    isBestseller: true,
    isNew: false,
    featured: true
  },

  // ==========================================
  // 4. STORAGE & CREDENZAS
  // ==========================================
  {
    id: "vesper-monolithic-credenza",
    name: "Wooden TV Cabinet",
    category: "TV Units & Cabinets",
    categoryKey: "storage",
    room: "Living Room",
    price: 375000,
    priceFormatted: "PKR 375,000",
    material: "Quality wood with a natural finish",
    finish: "Warm natural wood finish",
    dimensions: "W 220cm · D 50cm · H 78cm",
    description: "Simple storage for your living room and media devices.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/fluted_credenza_1793206883209.jpg",
    secondaryImages: [
      "/src/assets/images/fluted_credenza_1793206883209.jpg",
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    finishes: ["Natural brown wood", "Dark wood", "Light wood"],
    isBestseller: false,
    isNew: true,
    featured: true
  },
  {
    id: "sylvan-accent-cabinet",
    name: "Wooden Storage Cabinet",
    category: "TV Units & Cabinets",
    categoryKey: "storage",
    room: "Living Room",
    price: 564000,
    priceFormatted: "PKR 564,000",
    material: "Quality wood with simple cabinet storage",
    finish: "Natural wood finish",
    dimensions: "W 110cm · D 48cm · H 165cm",
    description: "A useful cabinet for keeping household items neatly stored.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/auren_console_table_1790839527325.jpg",
    secondaryImages: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    finishes: ["Natural brown wood", "Dark wood", "Light wood"],
    isBestseller: false,
    isNew: true,
    featured: false
  },
  {
    id: "nocturne-wardrobe",
    name: "Wooden Wardrobe",
    category: "Wardrobes",
    categoryKey: "storage",
    room: "Bedroom",
    price: 1792000,
    priceFormatted: "PKR 1,792,000",
    material: "Quality wood with a natural finish",
    finish: "Natural wood finish",
    dimensions: "W 140cm · D 62cm · H 210cm",
    description: "Roomy storage for clothes and other bedroom essentials.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/room_bedroom_minimalist_1791136788538.jpg",
    secondaryImages: [
      "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    finishes: ["Natural wood", "Dark wood"],
    isBestseller: false,
    isNew: true,
    featured: false
  },

  // ==========================================
  // 5. BEDS & BEDROOM
  // ==========================================
  {
    id: "lyra-platform-bed",
    name: "Classic Wooden Bed",
    category: "Bedroom Furniture",
    categoryKey: "beds",
    room: "Bedroom",
    price: 450000,
    priceFormatted: "PKR 450,000",
    material: "Quality wood with a comfortable headboard",
    finish: "Warm natural wood finish",
    dimensions: "W 210cm · L 225cm · Headboard H 110cm",
    description: "A sturdy wooden bed with a simple, comfortable design.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/fluted_platform_bed_1793206896783.jpg",
    secondaryImages: [
      "/src/assets/images/fluted_platform_bed_1793206896783.jpg",
      "https://images.unsplash.com/photo-1540518614846-7ede433c4ef3?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    finishes: ["Natural wood", "Dark wood", "Wood and cream fabric"],
    isBestseller: false,
    isNew: true,
    featured: true
  },
  {
    id: "kanso-platform-bed",
    name: "Wooden Bedroom Bed",
    category: "Bedroom Furniture",
    categoryKey: "beds",
    room: "Bedroom",
    price: 1288000,
    priceFormatted: "PKR 1,288,000",
    material: "Quality wood with a natural finish",
    finish: "Natural wood finish",
    dimensions: "W 204cm · L 220cm · Headboard H 85cm",
    description: "A wooden bed made for a restful and comfortable bedroom.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/auren_bedroom_space_1789960796074.jpg",
    secondaryImages: [
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1540518614846-7ede433c4ef3?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    finishes: ["Natural wood", "Dark wood", "Light brown wood"],
    isBestseller: true,
    isNew: false,
    featured: false
  },

  // ==========================================
  // 6. DESKS & WORKSPACE
  // ==========================================
  {
    id: "arcus-executive-desk",
    name: "Wooden Office Desk",
    category: "Desks & Workspace",
    categoryKey: "desks",
    room: "Home Office",
    price: 486000,
    priceFormatted: "PKR 486,000",
    material: "Quality wood with handy desk storage",
    finish: "Natural wood finish",
    dimensions: "W 210cm · D 90cm · H 75cm",
    description: "A practical wooden desk for working or studying at home.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/cantilever_desk_1793206919214.jpg",
    secondaryImages: [
      "/src/assets/images/cantilever_desk_1793206919214.jpg",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=75&auto=format"
    ],
    finishes: ["Natural wood", "Dark wood", "Wood and tan leather"],
    isBestseller: false,
    isNew: true,
    featured: true
  },
  {
    id: "studio-linea-desk",
    name: "Simple Wooden Writing Desk",
    category: "Desks & Workspace",
    categoryKey: "desks",
    room: "Home Office",
    price: 1022000,
    priceFormatted: "PKR 1,022,000",
    material: "Quality wood with two storage drawers",
    finish: "Natural wood finish",
    dimensions: "W 170cm · D 75cm · H 75cm",
    description: "A simple desk for writing, studying or working from home.",
    provenance: "Ask our team for more information about this piece.",
    care: "Use a soft, dry cloth for routine cleaning.",
    leadTime: "Ask us about current delivery timing.",
    image: "/src/assets/images/cantilever_desk_1793206919214.jpg",
    secondaryImages: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=720&q=75&auto=format",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    roomImages: [
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=75&auto=format",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=720&q=75&auto=format"
    ],
    finishes: ["Natural wood", "Dark wood"],
    isBestseller: true,
    isNew: false,
    featured: false
  }
];

const localImageUrls = import.meta.glob('../assets/images/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default'
});

function resolveLocalImages(value) {
  if (Array.isArray(value)) {
    return value.map(resolveLocalImages);
  }
  if (value && typeof value === 'object') {
    Object.keys(value).forEach(function(key) {
      value[key] = resolveLocalImages(value[key]);
    });
    return value;
  }
  if (typeof value === 'string' && value.indexOf('/src/assets/images/') === 0) {
    var fileName = value.slice('/src/assets/images/'.length);
    var bundledUrl = localImageUrls['../assets/images/' + fileName];
    if (!bundledUrl) {
      throw new Error('Missing local product image: ' + value);
    }
    return bundledUrl;
  }
  return value;
}

window.AUREN_PRODUCTS = resolveLocalImages(window.AUREN_PRODUCTS);

var localProductGalleries = {
  sofas: [
    "/src/assets/images/curved_boucle_sofa_1793206840288.jpg",
    "/src/assets/images/auren_editorial_lounge_1789960768862.jpg",
    "/src/assets/images/collection_living_sculptural_1791136730628.jpg",
    "/src/assets/images/auren_hero_interior_1789960755272.jpg"
  ],
  chairs: [
    "/src/assets/images/sculptural_armchair_1793206855896.jpg",
    "/src/assets/images/auren_editorial_lounge_1789960768862.jpg",
    "/src/assets/images/auren_office_chair_1790839541313.jpg"
  ],
  tables: [
    "/src/assets/images/dining_table_wood_1793206869380.jpg",
    "/src/assets/images/auren_dining_room_1789960783997.jpg",
    "/src/assets/images/room_dining_architectural_1791136757816.jpg",
    "/src/assets/images/auren_console_table_1790839527325.jpg",
    "/src/assets/images/product_travertine_table_1791136809845.jpg"
  ],
  storage: [
    "/src/assets/images/fluted_credenza_1793206883209.jpg",
    "/src/assets/images/auren_console_table_1790839527325.jpg",
    "/src/assets/images/editorial_showcase_furniture_1791136747094.jpg"
  ],
  beds: [
    "/src/assets/images/fluted_platform_bed_1793206896783.jpg",
    "/src/assets/images/auren_bedroom_space_1789960796074.jpg",
    "/src/assets/images/room_bedroom_minimalist_1791136788538.jpg"
  ],
  desks: [
    "/src/assets/images/cantilever_desk_1793206919214.jpg",
    "/src/assets/images/room_office_architectural_1791136799998.jpg",
    "/src/assets/images/auren_office_chair_1790839541313.jpg"
  ]
};

localProductGalleries = resolveLocalImages(localProductGalleries);

window.AUREN_PRODUCTS.forEach(function(product) {
  var gallery = localProductGalleries[product.categoryKey] || [product.image];
  product.secondaryImages = gallery.slice();
  product.roomImages = gallery.slice(0, 2);
});

// Helper functions for catalog queries
window.getProductById = function(id) {
  if (!id) return null;
  return window.AUREN_PRODUCTS.find(function(p) { return p.id === id; }) || null;
};

window.getFeaturedProducts = function() {
  return window.AUREN_PRODUCTS.filter(function(p) { return p.featured; });
};

window.getBestsellers = function() {
  return window.AUREN_PRODUCTS.filter(function(p) { return p.isBestseller; });
};

window.getNewArrivals = function() {
  return window.AUREN_PRODUCTS.filter(function(p) { return p.isNew; });
};

window.getProductsByCategory = function(categoryKey) {
  if (!categoryKey || categoryKey === 'All' || categoryKey === 'all') {
    return window.AUREN_PRODUCTS;
  }
  return window.AUREN_PRODUCTS.filter(function(p) {
    return p.categoryKey === categoryKey;
  });
};

// Global Currency Formatter for PKR (Pakistani Rupee)
window.formatMoney = function(amount) {
  return 'PKR ' + Math.round(amount || 0).toLocaleString('en-US');
};
