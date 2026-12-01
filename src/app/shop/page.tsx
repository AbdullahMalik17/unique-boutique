import { Metadata } from 'next';
import ShopClient from './ShopClient';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Bahawalpur Mukesh, Gota Patti & Karahi Bridal Collections',
  description:
    'Shop authentic handcrafted Bahawalpur Mukesh bridal suits, pure 80g chiffon Gota Patti, and Karahi ensembles. Custom Pantone dyeing, COD/JazzCash/Card checkout, and insured 5–7 day DHL Express delivery to UK, USA & UAE.',
  keywords: [
    'Bahawalpur Mukesh bridal suits',
    'pure 80g chiffon Gota Patti',
    'shop gota work pakistan',
    'buy mukesh embroidery online',
    'karahi work suits',
    'Pakistani bridal couture UK USA shipping',
  ],
  alternates: {
    canonical: `${SITE_URL}/shop`,
  },
  openGraph: {
    title: 'Handcrafted Bridal & Formal Collections | Unique Boutique Bahawalpur',
    description:
      'Explore handcrafted Mukesh badla wirework, scalloped Gota Patti, and Karahi couture from Bahawalpur.',
    url: `${SITE_URL}/shop`,
    type: 'website',
  },
};

export default function ShopPage() {
  return <ShopClient />;
}
