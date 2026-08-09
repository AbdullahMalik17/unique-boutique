import { MetadataRoute } from 'next';
import { products } from '@/data/products';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique.pk';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/shop', '/our-craft', '/contact', '/cart', '/checkout', '/orders/track', '/admin/trends'].map(route => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const productRoutes = products.map(product => ({
    url: `${SITE_URL}/product/${product.id}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  return [...routes, ...productRoutes];
}
