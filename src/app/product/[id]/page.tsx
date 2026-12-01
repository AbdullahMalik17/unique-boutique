import type { Metadata } from 'next';
import Link from 'next/link';
import { products, getProductById } from '@/data/products';
import { ProductDetailClient } from './ProductDetailClient';
import { SITE_URL } from '@/lib/site';

interface ProductPageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductById(params.id);

  if (!product) {
    return {
      title: 'Ensemble Not Found',
      description: 'Explore handcrafted Bahawalpur Mukesh, Gota Patti, and Karahi couture at Unique Boutique.',
    };
  }

  const productUrl = `${SITE_URL}/product/${product.id}`;
  const ogImage = product.images?.[0] ? `${SITE_URL}${product.images[0]}` : `${SITE_URL}/og-image.jpg`;
  const craftLabel = product.workType || `${product.category.toUpperCase()} Handwork`;

  return {
    title: `${product.name} — ${craftLabel} on ${product.fabric}`,
    description: `${product.description} Handcrafted in Bahawalpur on ${product.fabric} (PKR ${product.price.toLocaleString()}). Custom Pantone dyeing, COD/JazzCash/Card checkout, and insured 5–7 day DHL Express delivery to UK, USA & UAE.`,
    alternates: {
      canonical: productUrl,
    },
    openGraph: {
      type: 'website',
      url: productUrl,
      title: `${product.name} | Unique Boutique Bahawalpur`,
      description: `${craftLabel} on ${product.fabric} — handcrafted in Bahawalpur with worldwide 5–7 day DHL Express delivery.`,
      images: [
        {
          url: ogImage,
          alt: `${product.name} — Bahawalpur ${craftLabel}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | Unique Boutique`,
      description: product.description,
      images: [ogImage],
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductById(params.id);

  if (!product) {
    return (
      <main className="min-h-screen pt-32 flex items-center justify-center bg-[#FAFAF9] px-4">
        <div className="text-center space-y-4 max-w-md">
          <h1 className="text-4xl font-serif text-[#1C1917]">Ensemble Not Found</h1>
          <p className="text-sm text-muted-editorial">
            This archive piece is no longer in our active catalog. Explore our current Bahawalpur collections below.
          </p>
          <Link
            href="/shop"
            className="atelier-press inline-flex items-center justify-center px-6 py-3.5 bg-[#1C1917] text-[#FAFAF9] text-xs uppercase tracking-widest font-semibold rounded-sm"
          >
            Explore Bridal Ensembles
          </Link>
        </div>
      </main>
    );
  }

  const productUrl = `${SITE_URL}/product/${product.id}`;

  const shippingDetails = [
    {
      '@type': 'OfferShippingDetails',
      shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'PK' },
      deliveryTime: {
        '@type': 'ShippingDeliveryTime',
        transitTime: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 5, unitCode: 'DAY' },
      },
    },
    ...['GB', 'US', 'AE', 'CA'].map((country) => ({
      '@type': 'OfferShippingDetails',
      shippingDestination: { '@type': 'DefinedRegion', addressCountry: country },
      deliveryTime: {
        '@type': 'ShippingDeliveryTime',
        transitTime: { '@type': 'QuantitativeValue', minValue: 5, maxValue: 7, unitCode: 'DAY' },
      },
    })),
  ];

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: product.name,
    image: product.images.map((img) => `${SITE_URL}${img}`),
    description: product.description,
    sku: product.designNumber || `UB-${product.id}`,
    mpn: product.designNumber || `UB-${product.id}`,
    brand: {
      '@type': 'Brand',
      name: 'Unique Boutique',
    },
    countryOfOrigin: 'PK',
    category: product.category,
    material: product.fabric,
    color: product.color,
    size: product.size,
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: 'PKR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/PreOrder',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Unique Boutique',
      },
      shippingDetails,
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: ['PK', 'GB', 'US', 'AE', 'CA'],
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 7,
        returnMethod: 'https://schema.org/ReturnByMail',
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Atelier',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Collections',
        item: `${SITE_URL}/shop`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
