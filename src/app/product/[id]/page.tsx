import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetailClient from './ProductDetailClient';
import { getProductById, products } from '@/data/products';
import { SITE_URL } from '@/lib/site';

type ProductRouteProps = {
  params: {
    id: string;
  };
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export function generateMetadata({ params }: ProductRouteProps): Metadata {
  const product = getProductById(params.id);
  if (!product) {
    return {
      title: 'Ensemble Not Found',
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${SITE_URL}/product/${product.id}`;
  const description = `${product.description} Handcrafted in Bahawalpur, Pakistan.`;
  const image = product.images[0] || `${SITE_URL}/og-image.jpg`;

  return {
    title: product.name,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: product.name,
      description,
      images: [{ url: image, alt: product.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description,
      images: [image],
    },
  };
}

function getProductStructuredData(product: NonNullable<ReturnType<typeof getProductById>>) {
  const canonicalUrl = `${SITE_URL}/product/${product.id}`;
  const countries = ['PK', 'GB', 'US', 'AE', 'CA', 'SA'];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      image: product.images.map((image) => `${SITE_URL}${image}`),
      description: product.description,
      sku: product.designNumber || product.id,
      brand: { '@type': 'Brand', name: 'Unique Boutique' },
      offers: {
        '@type': 'Offer',
        url: canonicalUrl,
        priceCurrency: 'PKR',
        price: product.price,
        availability: product.inStock
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@type': 'Organization', name: 'Unique Boutique' },
        description:
          'Tracked DHL Express and FedEx International Priority delivery options are available. Delivery timing depends on the product and destination; stated UK/USA transit estimates begin after artisan dispatch.',
        shippingDetails: countries.map((country) => ({
          '@type': 'OfferShippingDetails',
          shippingDestination: {
            '@type': 'DefinedRegion',
            addressCountry: country,
          },
        })),
      },
      category: product.category,
      material: product.fabric,
      color: product.color,
      size: product.size,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE_URL}/shop` },
        { '@type': 'ListItem', position: 3, name: product.name, item: canonicalUrl },
      ],
    },
  ];
}

export default function ProductPage({ params }: ProductRouteProps) {
  const product = getProductById(params.id);
  if (!product) notFound();

  const structuredData = getProductStructuredData(product);
  return (
    <>
      {structuredData.map((data) => (
        <script
          key={data['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
      ))}
      <ProductDetailClient product={product} />
    </>
  );
}
