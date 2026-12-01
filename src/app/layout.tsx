import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { NavbarAtelier } from '@/components/NavbarAtelier';
import { Footer } from '@/components/Footer';
import { CartProvider } from '@/contexts/CartContext';
import { CurrencyProvider } from '@/contexts/CurrencyContext';
import { ToastProvider } from '@/components/ui/Toast';
import { MotionProvider } from '@/components/MotionProvider';
import GeminiNanoPanel from '@/components/GeminiNanoPanel';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default:
      'Unique Boutique | Bahawalpur Mukesh Bridal Suits & Pure 80g Chiffon Gota Patti Couture',
    template: '%s | Unique Boutique Bahawalpur',
  },
  description:
    'Handcrafted Bahawalpur Mukesh bridal suits, pure 80g chiffon Gota Patti, and Karahi couture since 1998. Bespoke Pantone dyeing, COD/JazzCash/Card checkout, and insured 5–7 day DHL Express shipping to UK, USA, UAE & Pakistan.',
  keywords: [
    'Bahawalpur Mukesh bridal suits',
    'pure 80g chiffon Gota Patti',
    'Pakistani bridal couture UK shipping',
    'Pakistani bridal couture USA shipping',
    'handcrafted Karahi embroidery Bahawalpur',
    'tissue silk Mukesh suit Pakistan',
    'bespoke Pakistani wedding dresses',
    'gota work pakistan',
    'mukesh embroidery',
    'karahi work',
    'pakistani wedding outfits',
    'designer suits bahawalpur',
  ],
  authors: [{ name: 'Unique Boutique', url: SITE_URL }],
  creator: 'Unique Boutique',
  publisher: 'Unique Boutique',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: SITE_URL,
    title: 'Unique Boutique | Bahawalpur Bridal & Formal Haute Couture (Est. 1998)',
    description:
      'Authentic hand-twisted Mukesh wirework, scalloped Gota Patti, and dimensional Karahi on pure 80g chiffon & tissue silk. Insured 5–7 day DHL Express global delivery.',
    siteName: 'Unique Boutique',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Unique Boutique — Bahawalpur Mukesh, Gota Patti & Karahi Couture',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unique Boutique | Bahawalpur Handcrafted Bridal Couture',
    description:
      'Hand-embroidered Mukesh, Gota Patti & Karahi ensembles from Bahawalpur with worldwide 5–7 day DHL Express shipping.',
    images: [`${SITE_URL}/twitter-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon-32.png?v=3', type: 'image/png', sizes: '32x32' },
      { url: '/icon-64.png?v=3', type: 'image/png', sizes: '64x64' },
      { url: '/icon-192.png?v=3', type: 'image/png', sizes: '192x192' },
      { url: '/icon.png?v=3', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: ['/icon-64.png?v=3'],
    apple: [{ url: '/apple-icon.png?v=3', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  category: 'Shopping & Retail',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ClothingStore'],
    '@id': `${SITE_URL}/#organization`,
    name: 'Unique Boutique',
    alternateName: 'Unique Boutique Bahawalpur Digital Atelier',
    url: SITE_URL,
    foundingDate: '1998',
    description:
      'Heritage Bahawalpur bridal and formal couture house crafting 100% hand-embroidered Mukesh wirework, pure 80g chiffon Gota Patti, and Karahi ensembles with worldwide DHL Express delivery.',
    priceRange: 'PKR 28,000 - PKR 85,000',
    currenciesAccepted: 'PKR, GBP, USD, AED',
    paymentAccepted: 'Cash on Delivery, JazzCash, Easypaisa, Credit Card',
    areaServed: [
      { '@type': 'Country', name: 'Pakistan' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Canada' },
    ],
    knowsAbout: [
      'Bahawalpur Mukesh Wirework Embroidery',
      'Pure 80g Crinkal Chiffon Gota Patti',
      'Karahi and Zardozi Bridal Needlework',
      'Bespoke Pantone Artisanal Vat Dyeing',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bahawalpur',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+92-323-0723602',
      contactType: 'Customer Service & Bridal Concierge',
      email: 'uniqueboutique.pk@gmail.com',
      availableLanguage: ['English', 'Urdu', 'Punjabi'],
    },
    sameAs: [
      'https://www.instagram.com/uni.queboutique1/',
      'https://www.facebook.com/share/1HpwNo9Le5/',
    ],
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}/og-image.jpg`,
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Unique Boutique',
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    description: 'Handcrafted Gota Patti, Mukesh & Karahi bridal couture from Bahawalpur',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/shop?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="antialiased bg-alabaster text-charcoal-obsidian font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-3 focus:bg-charcoal-obsidian focus:text-alabaster focus:border focus:border-gold-imperial focus:text-xs focus:uppercase focus:tracking-widest focus:shadow-luxury-lg"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <ToastProvider>
            <CurrencyProvider>
              <CartProvider>
                <NavbarAtelier />
                <div id="main-content">{children}</div>
                <Footer />
                <GeminiNanoPanel />
              </CartProvider>
            </CurrencyProvider>
          </ToastProvider>
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
