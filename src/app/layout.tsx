import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionConfig } from "framer-motion";
import { NavbarAtelier } from "@/components/NavbarAtelier";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/contexts/CartContext";
import { CurrencyProvider } from "@/contexts/CurrencyContext";
import GeminiNanoPanel from "@/components/GeminiNanoPanel";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Unique Boutique | Handcrafted Gota, Mukesh & Karahi Embroidery Bahawalpur",
    template: "%s | Unique Boutique",
  },
  description: "Exquisite hand-embroidered traditional Pakistani clothing from Bahawalpur. Shop authentic Gota work, Mukesh embroidery, and Karahi craftsmanship. Premium tissue silk, chiffon & silk suits with intricate metallic embroidery. Nationwide delivery.",
  keywords: [
    "gota work pakistan",
    "mukesh embroidery",
    "karahi work",
    "pakistani traditional clothing",
    "handcrafted embroidery",
    "bahawalpur crafts",
    "bridal suits pakistan",
    "formal wear pakistan",
    "tissue silk suits",
    "chiffon embroidery",
    "metallic thread work",
    "pakistani wedding outfits",
    "designer suits bahawalpur",
    "handmade embroidery pakistan",
    "luxury pret pakistan",
  ],
  authors: [{ name: "Unique Boutique", url: SITE_URL }],
  creator: "Unique Boutique",
  publisher: "Unique Boutique",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_URL,
    title: "Unique Boutique | Traditional Embroidery Art",
    description: "Handcrafted Gota, Mukesh & Karahi embroidery from Bahawalpur. Premium Pakistani traditional clothing with intricate metallic embroidery.",
    siteName: "Unique Boutique",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Unique Boutique - Handcrafted Traditional Embroidery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unique Boutique | Handcrafted Traditional Embroidery",
    description: "Exquisite hand-embroidered traditional Pakistani clothing from Bahawalpur",
    images: [`${SITE_URL}/twitter-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
  icons: {
    icon: [
      { url: '/icon-32.png?v=3', type: 'image/png', sizes: '32x32' },
      { url: '/icon-64.png?v=3', type: 'image/png', sizes: '64x64' },
      { url: '/icon-192.png?v=3', type: 'image/png', sizes: '192x192' },
      { url: '/icon.png?v=3', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: ['/icon-64.png?v=3'],
    apple: [
      { url: '/apple-icon.png?v=3', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  category: "Shopping & Retail",
};

import { ToastProvider } from "@/components/ui/Toast";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["ClothingStore", "Organization"],
    "name": "Unique Boutique",
    "url": SITE_URL,
    "foundingDate": "1998",
    "description": "Handcrafted traditional Pakistani clothing with Gota, Mukesh & Karahi embroidery",
    "currenciesAccepted": "PKR, GBP, USD, AED",
    "paymentAccepted": "Cash on Delivery, JazzCash, Easypaisa, Visa, Mastercard, American Express",
    "areaServed": [
      { "@type": "Country", "name": "Pakistan" },
      { "@type": "Country", "name": "United Kingdom" },
      { "@type": "Country", "name": "United States" },
      { "@type": "Country", "name": "United Arab Emirates" },
      { "@type": "Country", "name": "Canada" }
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bahawalpur",
      "addressCountry": "PK"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+92-323-0723602",
      "contactType": "Customer Service",
      "email": "uniqueboutique.pk@gmail.com"
    },
    "sameAs": [
      "https://www.instagram.com/uni.queboutique1/",
      "https://www.facebook.com/share/1HpwNo9Le5/"
    ],
    "logo": `${SITE_URL}/icon.png`
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Unique Boutique",
    "url": SITE_URL,
    "description": "Handcrafted Gota, Mukesh & Karahi embroidery from Bahawalpur",
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${SITE_URL}/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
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
      <body className="antialiased bg-ivory">
        <MotionConfig reducedMotion="user">
          <ToastProvider>
            <CurrencyProvider>
              <CartProvider>
                <NavbarAtelier />
                {children}
                <Footer />
                <GeminiNanoPanel />
              </CartProvider>
            </CurrencyProvider>
          </ToastProvider>
          <Analytics />
        </MotionConfig>
      </body>
    </html>
  );
}
