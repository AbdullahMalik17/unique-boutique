import { Metadata } from 'next';
import ShopClient from './ShopClient';

export const metadata: Metadata = {
  title: 'Shop | Handcrafted Traditional Embroidery Collection',
  description: 'Browse our collection of handcrafted Gota work, Mukesh embroidery, and Karahi work suits. Premium tissue silk, chiffon & silk from Bahawalpur. Nationwide delivery available.',
  keywords: ['shop gota work', 'buy mukesh embroidery', 'karahi work suits', 'pakistani designer suits', 'bridal collection pakistan', 'formal wear online'],
  openGraph: {
    title: 'Shop Collection | Unique Boutique',
    description: 'Browse handcrafted traditional Pakistani embroidery collection',
    type: 'website',
  },
};

export default function ShopPage() {
  return <ShopClient />;
}
