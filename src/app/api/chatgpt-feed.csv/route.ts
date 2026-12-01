import { NextResponse } from 'next/server';
import { products } from '@/data/products';

function escapeCsv(value: string): string {
  const cleaned = value.replace(/<[^>]*>/g, '').trim();
  if (/[",\r\n]/.test(cleaned)) {
    return `"${cleaned.replace(/"/g, '""')}"`;
  }
  return cleaned;
}

export async function GET() {
  // Keep feed landing pages on the verified storefront domain. A deployment
  // environment override can otherwise emit Vercel preview URLs in product rows.
  const baseUrl = 'https://uniqueboutique.tech';
  const currency = process.env.FEED_CURRENCY || 'PKR';
  const targetCountries = process.env.FEED_TARGET_COUNTRIES || 'PK';

  const headers = [
    'item_id',
    'title',
    'description',
    'url',
    'brand',
    'seller_name',
    'image_url',
    'availability',
    'price',
    'target_countries',
  ];

  const rows = products.map((product) => {
    const imagePath = product.images[0] || '/products/image1.png';
    const imageUrl = imagePath.startsWith('http')
      ? imagePath
      : `${baseUrl}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;

    return [
      escapeCsv(product.id),
      escapeCsv(product.name.slice(0, 150)),
      escapeCsv(product.description.slice(0, 5000)),
      escapeCsv(`${baseUrl}/products/${product.id}`),
      escapeCsv('Unique Boutique'),
      escapeCsv('Unique Boutique'),
      escapeCsv(imageUrl),
      escapeCsv(product.inStock ? 'in_stock' : 'out_of_stock'),
      escapeCsv(`${product.price} ${currency}`),
      escapeCsv(targetCountries),
    ].join(',');
  });

  const csv = [headers.join(','), ...rows].join('\n');

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
