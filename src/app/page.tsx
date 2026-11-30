import type { Metadata } from 'next';
import HomePageClient from './HomePageClient';
import { homepageFaqs } from '@/data/homepageFaqs';
import { products } from '@/data/products';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Handcrafted Pakistani Bridal Couture from Bahawalpur',
  description:
    'Explore ready-to-ship ensembles and made-to-measure bridal commissions featuring Bahawalpur Mukesh, Gota Patti, and Karahi handwork.',
  alternates: {
    canonical: SITE_URL,
  },
};

const featuredProducts = products.filter((product) => product.inStock).slice(0, 8);

const homepageStructuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Featured handcrafted ensembles from Unique Boutique',
    numberOfItems: featuredProducts.length,
    itemListElement: featuredProducts.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.name,
        url: `${SITE_URL}/product/${product.id}`,
        image: product.images.map((image) => `${SITE_URL}${image}`),
        description: product.description,
        sku: product.designNumber || product.id,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'PKR',
          price: product.price,
          availability: product.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        },
      },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homepageFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  },
];

export default function HomePage() {
  return (
    <>
      {homepageStructuredData.map((structuredData) => (
        <script
          key={structuredData['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
      ))}
      <HomePageClient />
    </>
  );
}
