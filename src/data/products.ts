export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'gota' | 'mukesh' | 'karahi' | 'mixed';
  fabric: string;
  description: string;
  careInstructions: string;
  images: string[];
  inStock: boolean;
  featured?: boolean;
  // Extra details you can provide
  designNumber?: string;      // e.g., "Design #001"
  workType?: string;          // e.g., "Heavy Gota", "Light Mukesh"
  color?: string;             // e.g., "Maroon with Gold"
  size?: string;              // e.g., "Free Size", "2.5 meters"
  weight?: string;            // e.g., "400g"
  occasion?: string;          // e.g., "Wedding", "Casual", "Party"
  collection?: string;        // e.g., "Bridal 2026", "Summer Collection"
  madeIn?: string;            // e.g., "Bahawalpur"
  dispatchTime?: string;      // e.g., "2-3 days"
}

export const products: Product[] = [
  // You will provide details for each image
  // IMAGE 1
  {
    id: '1',
    name: 'Tissue Silk Silver-Gold Mukesh Designer Suit',
    price: 59990,
    category: 'mukesh',
    fabric: 'Tissue Silk',
    description: 'Premium tissue silk ensemble embossed with intricate silver and gold Mukesh embroidery; ideal for weddings and formal events.',
    careInstructions: 'Dry clean only. Avoid heavy friction and keep away from moisture.',
    images: ['/products/image1.png'],
    inStock: true,
    featured: true,
    designNumber: 'Design #001',
    workType: 'Silver + Gold Mukesh Work',
    color: 'Ivory with metallic accents',
    size: '2.5 meters with 3-meter dupatta',
    occasion: 'Wedding, Party',
    collection: 'Bridal Luxe',
    madeIn: 'Bahawalpur',
    dispatchTime: '2 months',
  },

  // IMAGE 2
  {
    id: '2',
    name: 'Crinkal Chiffon Gota Embellished Suit',
    price: 35000,
    category: 'gota',
    fabric: 'Crinkal Chiffon',
    description: 'Lightweight crinkal chiffon with detailed gota embroidery; perfect for casual to semi-formal occasions.',
    careInstructions: 'Hand wash cold or dry clean. Iron on low heat inside out.',
    images: ['/products/image2.png'],
    inStock: true,
    featured: true,
    designNumber: 'Design #002',
    workType: 'Gota Work',
    color: 'Pastel shades with metallic thread',
    size: '2.5 meters with 2.5-meter dupatta',
    occasion: 'Festive, Family Function',
    collection: 'Summer Elegance',
    madeIn: 'Bahawalpur',
    dispatchTime: '1 month',
  },



  // IMAGE 4
  {
    id: '3',
    name: 'Crinkal Chiffon Gota & Mirror Work Suit',
    price: 38000,
    category: 'mixed',
    fabric: 'Crinkal Chiffon',
    description: 'Elegant gota with mirror work on crinkal chiffon; high shine style for evening gatherings.',
    careInstructions: 'Dry clean recommended. Store with padded hangers.',
    images: ['/products/image4.png'],
    inStock: true,
    featured: false,
    designNumber: 'Design #004',
    workType: 'Gota & Mirror Work',
    color: 'Champagne with silver mirrors',
    size: '2.5 meters with 3-meter dupatta',
    occasion: 'Evening events, Barat',
    collection: 'Glamour Series',
    madeIn: 'Bahawalpur',
    dispatchTime: '1 month',
  },

  // IMAGE 5
  {
    id: '4',
    name: 'Crinkal Chiffon Gota & Cut Dana Work Suit',
    price: 48000,
    category: 'mixed',
    fabric: 'Crinkal Chiffon',
    description: 'Premium cut dana and gota design on crinkal chiffon for an exquisite, intricate finish.',
    careInstructions: 'Dry clean only. Avoid heavy perfume contact to preserve embellishments.',
    images: ['/products/image5.png'],
    inStock: true,
    featured: false,
    designNumber: 'Design #005',
    workType: 'Gota & Cut Dana Work',
    color: 'Warm beige with gold highlights',
    size: '2.5 meters with 3-meter dupatta',
    occasion: 'Wedding events, Reception',
    collection: 'Regal Couture',
    madeIn: 'Bahawalpur',
    dispatchTime: '1 month',
  },

  // IMAGE 6
  {
    id: '5',
    name: 'Crinkal Chiffon Heavy Dupatta Gota & Mirror Work',
    price: 28000,
    category: 'mixed',
    fabric: 'Crinkal Chiffon',
    description: 'Luxe crinkal chiffon set featuring heavy 3m dupatta with elegant gota and mirror decorations.',
    careInstructions: 'Handle with care and dry clean only; keep flat when storing to protect embellishments.',
    images: ['/products/image6.png'],
    inStock: true,
    featured: false,
    designNumber: 'Design #006',
    workType: 'Heavy Gota & Mirror Work',
    color: 'Soft ivory with glittering accents',
    size: '2.5 meters with 3-meter heavy dupatta',
    occasion: 'Sangeet, Eid',
    collection: 'Statement Drapes',
    madeIn: 'Bahawalpur',
    dispatchTime: '1 month',
  },

  // IMAGE 7
  {
    id: '8',
    name: 'Royal Ivory Karahi & Mirror Jaal Heirloom Shawl Set',
    price: 52000,
    category: 'karahi',
    fabric: 'Pure Chiffon & Raw Silk',
    description: 'Hand-embroidered Bahawalpur Karahi dimensional needlework interwoven with geometric mirror jaal and kiran fringe bordering.',
    careInstructions: 'Professional dry clean only. Store folded in acid-free muslin.',
    images: ['/products/image7.png'],
    inStock: true,
    featured: true,
    designNumber: 'Design #007',
    workType: 'Fine Karahi & Mirror Jaal',
    color: 'Alabaster Ivory & Antique Gold',
    size: '2.5 meters with 3-meter heirloom shawl',
    occasion: 'Bridal Barat, Walima, Royal Reception',
    collection: 'Princely Heritage',
    madeIn: 'Bahawalpur',
    dispatchTime: '6 weeks',
  },

  // IMAGE 8
  {
    id: '6',
    name: 'Crinkal Chiffon Gota Work Signature Suit',
    price: 49000,
    category: 'gota',
    fabric: 'Crinkal Chiffon',
    description: 'Classic crinkal chiffon with refined gota pinhole and scallop detailing for daytime and evening elegance.',
    careInstructions: 'Dry clean recommended. Keep away from rough surfaces.',
    images: ['/products/image8.png'],
    inStock: true,
    featured: false,
    designNumber: 'Design #008',
    workType: 'Gota Work',
    color: 'Soft gold blush',
    size: '2.5 meters with matching dupatta',
    occasion: 'Festive, Wedding Guest',
    collection: 'Heritage Chic',
    madeIn: 'Bahawalpur',
    dispatchTime: '1 month',
  },

  // IMAGE 9
  {
    id: '7',
    name: 'Crinkal Chiffon Mukesh & Dana Work Ensemble',
    price: 58000,
    category: 'mukesh',
    fabric: 'Crinkal Chiffon',
    description: 'Deluxe combination of Mukesh and Dana work on crinkal chiffon for bold, high-impact glam settings.',
    careInstructions: 'Dry clean only; store wrapped to preserve embellishments.',
    images: ['/products/image9.png'],
    inStock: true,
    featured: true,
    designNumber: 'Design #009',
    workType: 'Mukesh & Dana Work',
    color: 'Deep rose with metallic highlights',
    size: '2.5 meters with 3-meter dupatta',
    occasion: 'Reception, Engagement',
    collection: 'Glamour Couture',
    madeIn: 'Bahawalpur',
    dispatchTime: '2 months',
  },

  // IMAGE 10
  {
    id: '13',
    name: 'Pure Chiffon Silver Karahi & Mukesh Floral Drape',
    price: 56000,
    category: 'karahi',
    fabric: 'Pure 80g Crinkal Chiffon',
    description: 'Ethereal ivory-silver chiffon ensemble adorned with raised Karahi floral Vine borders and hand-twisted Mukesh starlight.',
    careInstructions: 'Dry clean only. Do not iron directly on metallic embroidery.',
    images: ['/products/image10.png'],
    inStock: true,
    featured: false,
    designNumber: 'Design #010',
    workType: 'Silver Karahi & Zardozi Floral Work',
    color: 'Pearl White & Burnished Silver',
    size: 'Full Ensemble / 6.5-yard Custom Drape',
    occasion: 'Walima, Nikkah, Formal Gala',
    collection: 'Bridal Luxe',
    madeIn: 'Bahawalpur',
    dispatchTime: '6 weeks',
  },

  // IMAGE 11
  {
    id: '9',
    name: 'Crinkal Chiffon Mukesh & Gota Heritage Set',
    price: 45000,
    category: 'mixed',
    fabric: 'Crinkal Chiffon',
    description: 'Sophisticated mix of Mukesh and gota on soft chiffon for balanced refinement and sparkle.',
    careInstructions: 'Dry clean only. Avoid twisting or wringing to retain motifs.',
    images: ['/products/image11.png'],
    inStock: true,
    featured: false,
    designNumber: 'Design #011',
    workType: 'Mukesh & Gota Work',
    color: 'Peach with champagne details',
    size: '2.5 meters with 2.75-meter dupatta',
    occasion: 'Festive, Cultural',
    collection: 'Royal Tone',
    madeIn: 'Bahawalpur',
    dispatchTime: '2 months',
  },

  // IMAGE 12
  {
    id: '10',
    name: 'Raw Silk Gota Work Elegant Suit',
    price: 39000,
    category: 'gota',
    fabric: 'Raw Silk',
    description: 'Refined raw silk with traditional gota edging for a timeless formal look.',
    careInstructions: 'Dry clean only; press with low heat on reverse side.',
    images: ['/products/image12.png'],
    inStock: true,
    featured: false,
    designNumber: 'Design #012',
    workType: 'Gota Work',
    color: 'Classic beige with gold highlights',
    size: '2.5 meters with 2.5-meter dupatta',
    occasion: 'Office function, Semi-formal',
    collection: 'Classic Heritage',
    madeIn: 'Bahawalpur',
    dispatchTime: '1 month',
  },

  // IMAGE 13
  {
    id: '11',
    name: 'Gaggi Silk Gota Work Premium Ensemble',
    price: 55000,
    category: 'gota',
    fabric: 'Gaggi Silk',
    description: 'Lavish gaggi silk set with rich gota embroidery for high-end festive dressing.',
    careInstructions: 'Dry clean only; avoid direct sunlight for long periods.',
    images: ['/products/image13.png'],
    inStock: true,
    featured: false,
    designNumber: 'Design #013',
    workType: 'Gota Work',
    color: 'Sangria with gold accents',
    size: '2.5 meters with 3-meter dupatta',
    occasion: 'Wedding, Gala',
    collection: 'Prestige Collection',
    madeIn: 'Bahawalpur',
    dispatchTime: '1 month',
  },

  // IMAGE 14
  {
    id: '12',
    name: 'Raw Silk Gota Work Minimalist Fancy Suit',
    price: 30000,
    category: 'gota',
    fabric: 'Raw Silk',
    description: 'Understated raw silk with tasteful gota accents; designed for elegant daytime events.',
    careInstructions: 'Dry clean only; iron on reverse side at low heat.',
    images: ['/products/image14.png'],
    inStock: true,
    featured: false,
    designNumber: 'Design #014',
    workType: 'Gota Work',
    color: 'Cream with antique gold',
    size: '2.5 meters with 2.5-meter dupatta',
    occasion: 'Daytime ceremonies, Formal gatherings',
    collection: 'Timeless Luxury',
    madeIn: 'Bahawalpur',
    dispatchTime: '1 month',
  },
];

export const categories = [
  { id: 'gota', name: 'Gota Work', description: 'Traditional gold and silver ribbon embroidery' },
  { id: 'mukesh', name: 'Mukesh Work', description: 'Intricate metal thread embroidery' },
  { id: 'karahi', name: 'Karahi Work', description: 'Raised embroidery with metallic threads' },
  { id: 'mixed', name: 'Mixed Techniques', description: 'Fusion of multiple traditional crafts' },
];

// Helper function to get product by ID
export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

// Helper function to get products by category
export function getProductsByCategory(category: string): Product[] {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
}

// Helper function to get featured products
export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured && p.inStock);
}
