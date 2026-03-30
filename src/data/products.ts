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
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Royal Gota Embroidered Dupatta',
    price: 8500,
    category: 'gota',
    fabric: 'Premium Chiffon',
    description: 'Exquisite handcrafted gota work with intricate gold and silver borders. Perfect for weddings and special occasions.',
    careInstructions: 'Dry clean only. Store in a cool, dry place.',
    images: ['/products/gota-dupatta-1.jpg', '/products/gota-dupatta-2.jpg'],
    inStock: true,
    featured: true,
  },
  {
    id: '2',
    name: 'Bridal Mukesh Work Lehenga',
    price: 45000,
    category: 'mukesh',
    fabric: 'Pure Silk',
    description: 'Heavy mukesh embroidery with traditional motifs. A masterpiece for the modern bride.',
    careInstructions: 'Professional dry clean recommended. Handle with care.',
    images: ['/products/mukesh-lehenga-1.jpg', '/products/mukesh-lehenga-2.jpg'],
    inStock: true,
    featured: true,
  },
  {
    id: '3',
    name: 'Karahi Border Kurti',
    price: 6500,
    category: 'karahi',
    fabric: 'Cotton Lawn',
    description: 'Elegant karahi work along the borders and neckline. Perfect for casual and semi-formal events.',
    careInstructions: 'Hand wash cold. Iron on low heat.',
    images: ['/products/karahi-kurti-1.jpg', '/products/karahi-kurti-2.jpg'],
    inStock: true,
    featured: false,
  },
  {
    id: '4',
    name: 'Gota & Mukesh Fusion Shawl',
    price: 12000,
    category: 'mixed',
    fabric: 'Pashmina Blend',
    description: 'Combination of gota and mukesh work creating a stunning piece for winter weddings.',
    careInstructions: 'Dry clean only. Do not wring.',
    images: ['/products/fusion-shawl-1.jpg', '/products/fusion-shawl-2.jpg'],
    inStock: true,
    featured: true,
  },
  {
    id: '5',
    name: 'Traditional Gota Phulkari',
    price: 15000,
    category: 'gota',
    fabric: 'Georgette',
    description: 'Traditional Phulkari style with extensive gota work. A statement piece for any wardrobe.',
    careInstructions: 'Dry clean recommended. Store folded.',
    images: ['/products/gota-phulkari-1.jpg', '/products/gota-phulkari-2.jpg'],
    inStock: true,
    featured: false,
  },
  {
    id: '6',
    name: 'Mukesh Embellished Waistcoat',
    price: 9500,
    category: 'mukesh',
    fabric: 'Velvet',
    description: 'Luxurious velvet waistcoat with delicate mukesh work. Perfect layering piece.',
    careInstructions: 'Dry clean only. Avoid direct sunlight.',
    images: ['/products/mukesh-waistcoat-1.jpg', '/products/mukesh-waistcoat-2.jpg'],
    inStock: false,
    featured: false,
  },
];

export const categories = [
  { id: 'gota', name: 'Gota Work', description: 'Traditional gold and silver ribbon embroidery' },
  { id: 'mukesh', name: 'Mukesh Work', description: 'Intricate metal thread embroidery' },
  { id: 'karahi', name: 'Karahi Work', description: 'Raised embroidery with metallic threads' },
  { id: 'mixed', name: 'Mixed Techniques', description: 'Fusion of multiple traditional crafts' },
];
