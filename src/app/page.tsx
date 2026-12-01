'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  MessageSquare,
  ShoppingBag,
  Instagram,
  Facebook,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';
import { products, Product } from '@/data/products';
import { HeroLuxury } from '@/components/HeroLuxury';
import { ProductCardLuxury } from '@/components/ProductCardLuxury';
import { ArtisanHeritageInteractive } from '@/components/ArtisanHeritageInteractive';
import { BespokeConfigurator } from '@/components/BespokeConfigurator';
import { WhatsAppOrderModal } from '@/components/WhatsAppOrderModal';
import { GoldBurstIcon, WhatsAppHairlineIcon } from '@/components/AtelierIcons';
import {
  ATELIER_DARK_BLUR_DATA_URL,
  SITE_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_PHONE,
} from '@/lib/site';

const ATELIER_FAQS = [
  {
    q: 'How does on-site checkout work compared to WhatsApp Bridal Consultation?',
    a: 'Curated ready-to-order Bahawalpur ensembles can be purchased directly on-site using Cash on Delivery (COD), JazzCash, Easypaisa, or Debit/Credit Card. For bridal customizations, custom Pantone dyeing, or bespoke measurements, our Master Concierge (+92 323 0723602) guides you 1-on-1 on WhatsApp.',
  },
  {
    q: 'Do you ship Pakistani bridal couture to the UK, USA, UAE, and Canada?',
    a: 'Yes. Every international order ships via tracked, fully insured DHL Express or FedEx International Priority from Punjab, reaching doorsteps in London, New York, Dubai, and Toronto within 5 to 7 business days after final quality inspection.',
  },
  {
    q: 'Can you dye pure 80g chiffon or tissue silk to match a custom Pantone shade?',
    a: 'Yes. We dye in small artisanal pots in Bahawalpur. Share any Pantone reference, wedding palette card, or swatch photograph, and our master dyers share physical test strike-offs on WhatsApp for your approval before hand embroidery begins.',
  },
  {
    q: 'What is the difference between Bahawalpur Mukesh wirework and Royal Gota Patti?',
    a: 'Mukesh (Badla) pierces flattened gold and silver metallic wire directly through pure 80g crinkal chiffon or tissue silk, twisting each point into gleaming Dana dots and Chhalla rings. Gota Patti folds metallic ribbon into dimensional floral petals hand-stitched along scalloped borders with traditional kiran fringe.',
  },
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'mukesh' | 'gota' | 'karahi' | 'mixed'
  >('all');
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);

  const filteredProducts = products.filter((p) => {
    if (!p.inStock) return false;
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  const handleOpenConsultation = (prod?: Product) => {
    setSelectedProductForModal(prod || null);
    setIsWhatsAppModalOpen(true);
  };

  // Structured Data: FAQPage + Featured ItemList for Search & AI Citation Readiness (GEO)
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ATELIER_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Bahawalpur Handcrafted Bridal & Formal Couture Ensembles',
    itemListElement: products.slice(0, 8).map((p, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      url: `${SITE_URL}/product/${p.id}`,
      name: p.name,
    })),
  };

  return (
    <main className="min-h-screen bg-[#FAFAF9] text-[#1C1917]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      {/* 1. Editorial Couture Hero */}
      <HeroLuxury onOpenConsultation={() => handleOpenConsultation()} />

      {/* 2. Quiet Editorial Provenance Ribbon (Replaces SaaS Stat-Counter Template) */}
      <section
        aria-label="Atelier Provenance"
        className="bg-[#FAF8F5] border-b border-[#E2D9C8] py-5 px-4"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#1C1917]">
          <p className="font-serif italic text-base sm:text-lg text-[#1C1917] text-center md:text-left">
            &ldquo;Preserving the princely Bahawalpur court wardrobe—every wire point and ribbon petal stitched exclusively by hand since 1998.&rdquo;
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] uppercase tracking-[0.16em] text-muted-editorial font-medium flex-shrink-0">
            <span>Third-Generation Artisans</span>
            <span className="text-gold-editorial" aria-hidden="true">•</span>
            <span>Pure 80g Chiffon &amp; Tissue Silk</span>
          </div>
        </div>
      </section>

      {/* 3. Curated Masterpiece Ensembles (Fast On-Site Checkout & Craft Filtering) */}
      <section id="creations" className="py-20 sm:py-24 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E2D9C8] pb-7">
            <div className="space-y-2.5 max-w-2xl">
              <h2 className="text-3xl sm:text-5xl font-serif text-[#1C1917] font-normal tracking-tight">
                Curated Bridal &amp; Formal Ensembles
              </h2>
              <p className="text-sm text-muted-editorial leading-relaxed max-w-[60ch]">
                Authentic Bahawalpur hand-embroidered suits and heirloom dupattas—available for immediate on-site checkout or bespoke tailoring to your measurements.
              </p>
            </div>

            {/* Craft Filter Tabs */}
            <div
              role="group"
              aria-label="Filter ensembles by embroidery craft"
              className="inline-flex flex-wrap p-1 bg-[#F4EFEA] border border-[#E2D9C8] rounded-sm gap-1 self-start lg:self-auto"
            >
              {[
                { id: 'all', label: 'All Pieces' },
                { id: 'mukesh', label: 'Mukesh' },
                { id: 'gota', label: 'Royal Gota' },
                { id: 'karahi', label: 'Fine Karahi' },
                { id: 'mixed', label: 'Mixed Craft' },
              ].map((tab) => {
                const active = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(tab.id as any)}
                    className={`atelier-press px-3.5 py-2 min-h-[38px] text-xs uppercase tracking-[0.15em] rounded-sm ${
                      active
                        ? 'bg-[#1C1917] text-[#FAFAF9] font-semibold shadow-sm'
                        : 'text-muted-editorial hover:text-[#1C1917] font-medium'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {filteredProducts.slice(0, 8).map((product) => (
              <ProductCardLuxury
                key={product.id}
                product={product}
                onOpenWhatsAppModal={handleOpenConsultation}
              />
            ))}
          </div>

          {/* Catalog & Bag Conversion Footer */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-4">
            <Link
              href="/shop"
              className="atelier-press px-8 py-4 min-h-[48px] bg-[#1C1917] hover:bg-[#D4AF37] hover:text-[#1C1917] text-[#FAFAF9] text-xs font-semibold uppercase tracking-[0.2em] rounded-sm shadow-sm flex items-center justify-center gap-2"
            >
              <span>View All {products.length} Atelier Ensembles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/cart"
              className="atelier-press px-6 py-4 min-h-[48px] bg-white border border-[#E2D9C8] hover:border-gold-editorial text-[#1C1917] text-xs font-semibold uppercase tracking-[0.18em] rounded-sm flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4 text-gold-editorial" aria-hidden="true" />
              <span>View Bag &amp; On-Site Checkout</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Craftsmanship Anatomy Sequence */}
      <ArtisanHeritageInteractive />

      {/* 5. 6-Step Bespoke Dyeing & Sizing Studio */}
      <BespokeConfigurator />

      {/* 6. Private Atelier AI Stylist & Master Concierge */}
      <section className="py-20 sm:py-24 bg-[#1C1917] text-[#FAFAF9] border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#FAFAF9] leading-[1.12]">
                Unsure Which Craft Suits Your Ceremony?{' '}
                <span className="italic font-light text-[#F3E5AB]">
                  Ask Our Atelier Stylist.
                </span>
              </h2>

              <p className="text-sm text-[#E2D9C8] max-w-[58ch] leading-relaxed">
                Share your Barat, Walima, or Mehndi ceremony, preferred drape, or budget. Our inventory-grounded stylist recommends real Bahawalpur ensembles and connects directly with our master tailor.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {[
                  'Bridal Barat outfit under 60k PKR',
                  'Gold Gota Anarkali for Mehndi',
                  'Silver Mukesh on Tissue Silk',
                  'UK & USA DHL wedding delivery timeline',
                  'Walima outfit with custom Pantone dye',
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      if (typeof window !== 'undefined') {
                        window.dispatchEvent(
                          new CustomEvent('open-ai-stylist', { detail: { prompt: chip } })
                        );
                      }
                    }}
                    className="atelier-press text-xs bg-[#24201D] border border-[#D4AF37]/35 text-[#E2D9C8] px-3.5 py-2 min-h-[38px] rounded-sm hover:border-[#D4AF37] hover:text-[#F3E5AB]"
                  >
                    &ldquo;{chip}&rdquo;
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#24201D] p-7 sm:p-8 rounded-sm border border-[#D4AF37]/30 shadow-luxury-lg space-y-5">
              <div className="flex items-center gap-3 border-b border-[#D4AF37]/20 pb-4">
                <div className="w-10 h-10 bg-[#1C1917] border border-[#D4AF37]/40 rounded-sm flex items-center justify-center text-[#D4AF37]">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-base text-[#FAFAF9] tracking-wide">
                    Bahawalpur Styling Desk
                  </h3>
                  <span className="text-[11px] text-[#F3E5AB] tracking-wider uppercase">
                    Grounded in Live Atelier Inventory
                  </span>
                </div>
              </div>

              <p className="bg-[#1C1917] p-4 rounded-sm text-sm text-[#E2D9C8] leading-relaxed border border-[#D4AF37]/15 italic font-serif">
                &ldquo;Assalam-o-Alaikum! Tell me your ceremony, fabric preference (pure 80g chiffon or tissue silk), or target budget, and I will curate matching handcrafted pieces.&rdquo;
              </p>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      window.dispatchEvent(new CustomEvent('open-ai-stylist'));
                    }
                  }}
                  className="atelier-press w-full py-3.5 min-h-[46px] bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] text-xs font-semibold uppercase tracking-[0.2em] rounded-sm flex items-center justify-center gap-2"
                >
                  <GoldBurstIcon className="w-4 h-4 text-[#1C1917]" />
                  <span>Open Atelier AI Stylist</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenConsultation()}
                  className="atelier-press w-full py-3.5 min-h-[46px] bg-[#1C1917] border border-[#D4AF37]/45 hover:border-[#D4AF37] text-[#FAFAF9] text-xs font-medium uppercase tracking-[0.15em] rounded-sm flex items-center justify-center gap-2"
                >
                  <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37]" />
                  <span>WhatsApp Master Tailor • {WHATSAPP_DISPLAY}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Authentic Diaspora & Domestic Patron Voices */}
      <section className="py-20 sm:py-24 bg-[#FAF8F5] border-b border-[#E2D9C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917] font-normal">
              Worn by Brides from Lahore to London
            </h2>
            <p className="text-sm text-muted-editorial">
              First-hand notes from patrons who commissioned Bahawalpur ensembles for their ceremonies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                quote:
                  'The Mukesh tissue silk bridal suit arrived in London via DHL in just 6 days. The starlight reflection of the metal points under wedding chandeliers was unlike anything from commercial designers.',
                author: 'Ayesha K.',
                location: 'London, United Kingdom',
                ceremony: 'Walima Reception',
              },
              {
                quote:
                  'I was nervous about custom measurements from overseas, but their master tailor guided me on WhatsApp step-by-step. The scalloped Gota Patti on pure 80g chiffon fit like a dream.',
                author: 'Fatima Z.',
                location: 'New York, USA',
                ceremony: 'Bridal Barat Ensemble',
              },
              {
                quote:
                  'Unique Boutique dyed our fabric to match my family Pantone shade perfectly. The tactile quality of real Bahawalpur hand needlework is unmistakable.',
                author: 'Maryam H.',
                location: 'Dubai, UAE',
                ceremony: 'Mehndi & Sangeet Suit',
              },
            ].map((review) => (
              <figure
                key={review.author}
                className="bg-white border border-[#E2D9C8] p-7 sm:p-8 rounded-sm shadow-sm flex flex-col justify-between space-y-6"
              >
                <blockquote className="font-serif text-base text-[#1C1917] leading-[1.65] italic">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                <figcaption className="pt-4 border-t border-[#E2D9C8]/75 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-serif font-semibold text-sm text-[#1C1917] block">
                      {review.author}
                    </span>
                    <span className="text-xs text-muted-editorial">{review.location}</span>
                  </div>
                  <span className="text-[11px] uppercase tracking-wider text-gold-editorial font-semibold">
                    {review.ceremony}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Atelier Lookbook & Social Channels */}
      <section className="py-20 bg-[#1C1917] text-[#FAFAF9] border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D4AF37]/20 pb-6">
            <div className="space-y-2">
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAFAF9] font-normal">
                Inside the Bahawalpur Studio
              </h2>
              <p className="text-sm text-[#E2D9C8] max-w-[58ch]">
                Watch close-up videos of shimmering Mukesh wirework, Gota Patti fittings, and small-vat dye tests on Instagram and Facebook.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.instagram.com/uni.queboutique1/"
                target="_blank"
                rel="noopener noreferrer"
                className="atelier-press px-5 py-3 min-h-[44px] bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] text-xs font-semibold uppercase tracking-[0.18em] rounded-sm flex items-center gap-2"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>@uni.queboutique1</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/share/1HpwNo9Le5/"
                target="_blank"
                rel="noopener noreferrer"
                className="atelier-press px-5 py-3 min-h-[44px] bg-[#24201D] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-[#FAFAF9] text-xs font-medium uppercase tracking-[0.18em] rounded-sm flex items-center gap-2"
              >
                <Facebook className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Facebook Page</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                img: '/products/image1.png',
                caption: 'Silver-Gold Mukesh on Pure Tissue Silk',
                tag: 'Bridal Luxe',
                href: 'https://www.instagram.com/uni.queboutique1/',
              },
              {
                img: '/products/image7.png',
                caption: 'Royal Ivory Karahi & Mirror Jaal Shawl',
                tag: 'Fine Karahi',
                href: 'https://www.facebook.com/share/1HpwNo9Le5/',
              },
              {
                img: '/products/image9.png',
                caption: 'Deep Rose Mukesh & Dana Starlight',
                tag: 'Reception Couture',
                href: 'https://www.instagram.com/uni.queboutique1/',
              },
              {
                img: '/products/image13.png',
                caption: 'Sangria Gaggi Silk Gota Patti Ensemble',
                tag: 'Royal Durbar',
                href: 'https://www.facebook.com/share/1HpwNo9Le5/',
              },
            ].map((post, idx) => (
              <a
                key={post.img}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[4/5] rounded-sm overflow-hidden outline outline-1 -outline-offset-1 outline-white/10 bg-[#24201D] block"
              >
                <Image
                  src={post.img}
                  alt={post.caption}
                  fill
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={ATELIER_DARK_BLUR_DATA_URL}
                  className="object-cover transition-transform duration-500 ease-atelier [@media(hover:hover)]:group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 p-2 rounded-full bg-[#1C1917]/85 border border-[#D4AF37]/40 text-[#F3E5AB]">
                  {idx % 2 === 0 ? (
                    <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </div>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 space-y-0.5">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F3E5AB] font-medium block">
                    {post.tag}
                  </span>
                  <p className="font-serif text-sm text-[#FAFAF9] line-clamp-2 leading-snug">
                    {post.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Bespoke Commissions & Global Shipping FAQ (Accessible Native Disclosures) */}
      <section className="py-20 sm:py-24 bg-[#FAFAF9]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2.5">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-normal">
              Commissions, Dyeing &amp; Global Express FAQ
            </h2>
            <p className="text-sm text-muted-editorial">
              Everything domestic and diaspora brides ask before commissioning their piece.
            </p>
          </div>

          <div className="space-y-3">
            {ATELIER_FAQS.map((faq, idx) => (
              <details
                key={faq.q}
                open={idx === 0}
                className="group bg-white border border-[#E2D9C8] rounded-sm overflow-hidden"
              >
                <summary className="cursor-pointer list-none p-5 sm:p-6 flex items-center justify-between gap-4 font-serif text-lg text-[#1C1917] font-medium hover:text-gold-editorial transition-colors">
                  <span>{faq.q}</span>
                  <ChevronDown
                    className="w-4 h-4 text-gold-editorial flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm text-muted-editorial leading-[1.7] border-t border-[#E2D9C8]/50">
                  <p className="pt-4">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="pt-4 text-center">
            <a
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                'Assalam-o-Alaikum Unique Boutique! I have a question regarding bridal customization and global shipping.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-gold-editorial hover:text-[#1C1917] transition-colors"
            >
              <WhatsAppHairlineIcon className="w-4 h-4 text-gold-editorial" />
              <span>Have another question? Message Master Concierge ({WHATSAPP_DISPLAY}) →</span>
            </a>
          </div>
        </div>
      </section>

      <WhatsAppOrderModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        product={selectedProductForModal}
      />
    </main>
  );
}
