export const collections = [
  {
    id: 'wall-art',
    name: 'Wall Art',
    description: 'Curated prints and canvases to elevate your walls.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'decorative-vases',
    name: 'Decorative Vases',
    description: 'Sculptural vessels for your favorite blooms.',
    image: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'luxury-pillows',
    name: 'Luxury Throw Pillows',
    description: 'Plush textures and elegant patterns for comfort.',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'rugs-carpets',
    name: 'Rugs & Carpets',
    description: 'Ground your space with artisanal woven rugs.',
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'candles-scents',
    name: 'Candles & Scents',
    description: 'Aromatic experiences for a serene atmosphere.',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'home-accessories',
    name: 'Home Accessories',
    description: 'The finishing touches that make a house a home.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
  }
];

export const products = [
  {
    id: 'p1',
    title: 'Aura Ceramic Vase',
    tagline: 'Minimalist sculptural elegance',
    price: 85,
    rating: 4.8,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1612152505975-64544d2ce85e?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1612152505975-64544d2ce85e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&q=80&w=800'
    ],
    collection: 'decorative-vases',
    features: ['Hand-crafted ceramic', 'Matte finish', 'Water-tight interior'],
    material: '100% Stoneware Ceramic',
    dimensions: 'H: 12" x W: 6" x D: 6"',
    care: 'Wipe clean with a damp cloth. Do not use abrasive cleaners.',
    stock: 15,
    isBestSeller: true
  },
  {
    id: 'p2',
    title: 'Lumière Scented Candle',
    tagline: 'Warm amber and vanilla notes',
    price: 45,
    rating: 4.9,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=800'
    ],
    collection: 'candles-scents',
    features: ['Soy wax blend', 'Cotton wick', '60-hour burn time'],
    material: 'Soy Wax, Glass Vessel',
    dimensions: 'H: 4" x W: 3.5"',
    care: 'Trim wick to 1/4" before each lighting.',
    stock: 42,
    isBestSeller: true
  },
  {
    id: 'p3',
    title: 'Abstract Arch Canvas',
    tagline: 'Modern neutral wall art',
    price: 120,
    rating: 4.7,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=800'
    ],
    collection: 'wall-art',
    features: ['Gallery-wrapped canvas', 'Fade-resistant inks', 'Ready to hang'],
    material: 'Cotton Canvas, Wood Frame',
    dimensions: 'H: 24" x W: 18"',
    care: 'Dust gently with a soft, dry cloth.',
    stock: 8,
    isBestSeller: true
  },
  {
    id: 'p4',
    title: 'Bouclé Accent Pillow',
    tagline: 'Textured comfort for your sofa',
    price: 65,
    rating: 4.9,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?auto=format&fit=crop&q=80&w=800'
    ],
    collection: 'luxury-pillows',
    features: ['Premium bouclé fabric', 'Hidden zipper', 'Down-alternative insert included'],
    material: '100% Polyester Bouclé',
    dimensions: '20" x 20"',
    care: 'Spot clean or dry clean only.',
    stock: 2,
    isBestSeller: true
  },
  {
    id: 'p5',
    title: 'Handwoven Jute Rug',
    tagline: 'Natural texture for any room',
    price: 250,
    rating: 4.6,
    reviews: 78,
    image: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=800'
    ],
    collection: 'rugs-carpets',
    features: ['Handwoven by artisans', 'Durable natural fibers', 'Reversible design'],
    material: '100% Natural Jute',
    dimensions: '5\' x 8\'',
    care: 'Vacuum regularly without beater bar. Spot clean spills immediately.',
    stock: 12,
    isBestSeller: true
  },
  {
    id: 'p6',
    title: 'Brass Decorative Tray',
    tagline: 'Elegant storage for small items',
    price: 55,
    rating: 4.8,
    reviews: 45,
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800'
    ],
    collection: 'home-accessories',
    features: ['Solid brass construction', 'Brushed finish', 'Felt bottom to protect surfaces'],
    material: 'Solid Brass',
    dimensions: 'L: 12" x W: 8" x H: 1"',
    care: 'Wipe with a soft, dry cloth. Polish occasionally to maintain shine.',
    stock: 25,
    isBestSeller: true
  }
];

export const roomInspirations = [
  {
    id: 'r1',
    title: 'Warm Minimalist Living Room',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200',
    tip: 'Layer textures like bouclé and jute to add warmth to a neutral palette.',
    products: ['p4', 'p5']
  },
  {
    id: 'r2',
    title: 'Serene Bedroom Retreat',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1200',
    tip: 'Use soft lighting and abstract art to create a calming atmosphere.',
    products: ['p2', 'p3']
  },
  {
    id: 'r3',
    title: 'Elegant Dining Space',
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1200',
    tip: 'A sculptural vase serves as the perfect minimalist centerpiece.',
    products: ['p1', 'p6']
  }
];

export const reviews = [
  {
    id: 'rev1',
    name: 'Sarah M.',
    rating: 5,
    text: 'The Aura Ceramic Vase completely transformed my entryway. The quality is exceptional and it looks much more expensive than it is.',
    image: 'https://images.unsplash.com/photo-1612152505975-64544d2ce85e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'rev2',
    name: 'James T.',
    rating: 5,
    text: 'I bought the Bouclé Accent Pillows for my living room. They are incredibly soft and add the perfect amount of texture to my leather sofa.',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'rev3',
    name: 'Elena R.',
    rating: 4,
    text: 'Beautiful products and fast shipping. The Lumière candle smells divine and fills the whole house with a warm, inviting scent.',
    image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=200'
  }
];

export const blogPosts = [
  {
    id: 'b1',
    title: 'How to Style Your Living Room Like a Designer',
    intro: 'Discover the secrets to creating a cohesive, professionally styled living space using the rule of three, proper rug sizing, and layered lighting.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
    date: 'Oct 12, 2023'
  },
  {
    id: 'b2',
    title: 'Top Aesthetic Home Décor Trends This Year',
    intro: 'From warm neutrals to sculptural furniture, explore the design trends that are dominating the interior design world this season.',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800',
    date: 'Nov 05, 2023'
  },
  {
    id: 'b3',
    title: 'Budget-Friendly Ways to Upgrade Your Space',
    intro: 'You don\'t need a full renovation to refresh your home. Learn how small changes like new hardware, fresh paint, and updated textiles can make a huge impact.',
    image: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=800',
    date: 'Nov 18, 2023'
  },
  {
    id: 'b4',
    title: 'How to Choose the Right Wall Art for Your Room',
    intro: 'Struggling with blank walls? Our guide helps you select the perfect scale, color palette, and framing style for your artwork.',
    image: 'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=800',
    date: 'Dec 02, 2023'
  },
  {
    id: 'b5',
    title: 'Minimalist vs. Maximalist: Which Style Fits You?',
    intro: 'Take our design quiz and explore the core philosophies behind these two opposing but equally beautiful interior design approaches.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    date: 'Dec 15, 2023'
  }
];
