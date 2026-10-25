'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MessageSquare, ShoppingBag, Instagram, Facebook, ExternalLink } from 'lucide-react';
import { products, Product } from '@/data/products';
import { HeroLuxury } from '@/components/HeroLuxury';
import { ProductCardLuxury } from '@/components/ProductCardLuxury';
import { ArtisanHeritageInteractive } from '@/components/ArtisanHeritageInteractive';
import { BespokeConfigurator } from '@/components/BespokeConfigurator';
import { WhatsAppOrderModal } from '@/components/WhatsAppOrderModal';
import {
  CraftMonogram,
  GoldBurstIcon,
  WhatsAppHairlineIcon,
} from '@/components/AtelierIcons';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'mukesh' | 'gota' | 'karahi' | 'mixed'>('all');
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);

  // Filtered products for atelier showcase
  const filteredProducts = products.filter((p) => {
    if (!p.inStock) return false;
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  const featuredPieces = products.filter((p) => p.featured && p.inStock).slice(0, 3);

  const handleOpenConsultation = (prod?: Product) => {
    setSelectedProductForModal(prod || null);
    setIsWhatsAppModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#FAFAF9] text-[#1C1917]">
      {/* 1. Luxury Editorial Hero with Liquid-Glass Overlay & Direct Purchase Navigation */}
      <HeroLuxury onOpenConsultation={() => handleOpenConsultation()} />

      {/* 2. Imperial Atelier Metric & Trust Strip */}
      <section className="bg-[#1C1917] text-[#FAFAF9] border-y border-[#D4AF37]/30 py-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center space-y-1">
            <span className="font-serif text-2xl sm:text-3xl text-[#D4AF37] font-light">48–120h</span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E2D9C8]/80 font-montserrat">
              Needlework Per Piece
            </span>
          </div>
          <div className="flex flex-col items-center space-y-1">
            <span className="font-serif text-2xl sm:text-3xl text-[#D4AF37] font-light">100%</span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E2D9C8]/80 font-montserrat">
              Bahawalpur Handcrafted
            </span>
          </div>
          <div className="flex flex-col items-center space-y-1">
            <span className="font-serif text-2xl sm:text-3xl text-[#D4AF37] font-light">5–7 Days</span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E2D9C8]/80 font-montserrat">
              Tracked DHL Worldwide
            </span>
          </div>
          <div className="flex flex-col items-center space-y-1">
            <span className="font-serif text-2xl sm:text-3xl text-[#D4AF37] font-light">1-on-1</span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E2D9C8]/80 font-montserrat">
              VIP Master Tailor Access
            </span>
          </div>
        </div>
      </section>

      {/* 3. FAST CONVERSION PATH: Curated Atelier Collection with Instant Purchase & Craft Tabs */}
      <section id="creations" className="py-20 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
              <CraftMonogram className="w-4 h-4" />
              <span>Ready-To-Ship & Made-To-Order</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#1C1917] font-normal tracking-tight">
              Curated Masterpiece Ensembles
            </h2>
            <p className="text-xs sm:text-sm text-[#78746E] leading-relaxed max-w-xl mx-auto">
              Authentic Bahawalpur hand-embroidered ensembles available for immediate on-site checkout or bespoke tailoring.
            </p>
          </div>

          {/* Craft Filter Tabs */}
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap justify-center p-1 bg-[#F4EFEA] border border-[#E2D9C8] rounded-sm gap-1">
              {[
                { id: 'all', label: 'All Ensembles' },
                { id: 'mukesh', label: 'Mukesh Wirework' },
                { id: 'gota', label: 'Royal Gota' },
                { id: 'karahi', label: 'Fine Karahi' },
                { id: 'mixed', label: 'Mixed Heritage' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id as any)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.18em] font-medium transition-all rounded-sm ${
                    selectedCategory === tab.id
                      ? 'bg-[#1C1917] text-[#FAFAF9] shadow-sm font-semibold'
                      : 'text-[#78746E] hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Grid with Instant Bag Add */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.slice(0, 8).map((product) => (
              <ProductCardLuxury
                key={product.id}
                product={product}
                onOpenWhatsAppModal={handleOpenConsultation}
              />
            ))}
          </div>

          {/* Catalog & Checkout CTA Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/shop"
              className="w-full sm:w-auto px-8 py-4 bg-[#1C1917] hover:bg-[#D4AF37] hover:text-[#1C1917] text-[#FAFAF9] text-xs font-bold uppercase tracking-[0.2em] rounded-sm transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Explore All {products.length} Atelier Ensembles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/cart"
              className="w-full sm:w-auto px-6 py-4 bg-white border border-[#E2D9C8] hover:border-[#D4AF37] text-[#1C1917] text-xs font-semibold uppercase tracking-[0.18em] rounded-sm transition-all flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
              <span>View Shopping Bag & Checkout</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Featured Royal Heirloom Creations (Showstopper Bridal & Formal Works) */}
      <section className="py-20 bg-[#FAF8F5] border-y border-[#E2D9C8]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2D9C8]/60 pb-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
                <GoldBurstIcon className="w-3.5 h-3.5" />
                <span>The Princely Collection</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#1C1917] font-normal tracking-tight">
                Featured Heirloom Masterpieces
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#1C1917] hover:text-[#D4AF37] transition-colors"
            >
              <span>View Bridal Catalogue</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPieces.map((product) => (
              <ProductCardLuxury
                key={product.id}
                product={product}
                onOpenWhatsAppModal={handleOpenConsultation}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Streamlined Visual Craftsmanship Story & Anatomy Timeline */}
      <ArtisanHeritageInteractive />

      {/* 6. Interactive Bespoke Dyeing & Sizing Configurator */}
      <BespokeConfigurator />

      {/* 7. Smart AI Stylist & Private Atelier Concierge Banner */}
      <section className="py-20 bg-[#1C1917] text-[#FAFAF9] relative overflow-hidden border-y border-[#D4AF37]/30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold bg-[#D4AF37]/10 px-4 py-1.5 rounded-full border border-[#D4AF37]/20">
                <GoldBurstIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Smart AI Atelier Stylist & Master Concierge</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#FAFAF9] leading-tight">
                Not sure which craft matches your ceremony? <br />
                <span className="italic font-light text-[#D4AF37]">Consult Our AI Stylist.</span>
              </h2>

              <p className="text-xs sm:text-sm text-[#E2D9C8]/80 max-w-xl leading-relaxed font-light">
                Describe your upcoming Barat, Walima, or Mehndi ceremony, your desired colorway, or budget. Our trained Atelier Assistant matches real Bahawalpur inventory with instant custom tailoring guidance.
              </p>

              {/* Upgraded Stylist Prompt Chips */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                {[
                  'Bridal Barat outfit under 60k PKR',
                  'Gold Gota Anarkali for Mehndi',
                  'Silver Mukesh on Tissue Silk',
                  'UK Diaspora Wedding Delivery Timeline',
                  'Walima Peshwas with Custom Colorway',
                ].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => {
                      if (typeof window !== 'undefined') {
                        window.dispatchEvent(
                          new CustomEvent('open-ai-stylist', { detail: { prompt: chip } })
                        );
                      }
                    }}
                    className="text-[11px] bg-[#24201D] border border-[#D4AF37]/30 text-[#E2D9C8] px-3.5 py-2 rounded-sm hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all font-medium"
                  >
                    &quot;{chip}&quot;
                  </button>
                ))}
              </div>
            </div>

            {/* Concierge Action Box */}
            <div className="lg:col-span-5 bg-[#24201D] p-8 rounded-sm border border-[#D4AF37]/30 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#D4AF37]/10 border border-[#D4AF37]/40 rounded-sm flex items-center justify-center text-[#D4AF37]">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#FAFAF9] uppercase tracking-wider">
                      Atelier AI Stylist
                    </h4>
                    <span className="text-[10px] text-[#D4AF37] uppercase tracking-widest">
                      Live & Grounded in Inventory
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-[#1C1917] p-4 rounded-sm text-xs text-[#E2D9C8]/90 leading-relaxed border border-[#D4AF37]/15 italic font-serif">
                &quot;Assalam-o-Alaikum! Tell me about your ceremony, preferred fabric foundation (tissue silk or 80g chiffon), or budget, and I will recommend matching handcrafted ensembles.&quot;
              </div>

              <div className="space-y-2.5">
                <button
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      window.dispatchEvent(new CustomEvent('open-ai-stylist'));
                    }
                  }}
                  className="w-full py-3.5 bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] text-xs font-bold uppercase tracking-[0.2em] rounded-sm transition-all shadow-gold-subtle flex items-center justify-center gap-2"
                >
                  <GoldBurstIcon className="w-4 h-4 text-[#1C1917]" />
                  <span>Launch AI Stylist Desk</span>
                </button>

                <button
                  onClick={() => handleOpenConsultation()}
                  className="w-full py-3 bg-[#1C1917] border border-[#D4AF37]/40 hover:bg-[#2C2724] text-[#FAFAF9] text-xs font-medium uppercase tracking-[0.16em] rounded-sm transition-all flex items-center justify-center gap-2"
                >
                  <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37]" />
                  <span>Direct WhatsApp VIP Desk (+92 323 0723602)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Diaspora & Domestic Bride Reviews / Social Proof */}
      <section className="py-24 bg-[#FAF8F5] border-t border-[#E2D9C8]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
              Voices of Our Patrons
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917] font-normal">
              Cherished by Brides Worldwide
            </h2>
            <p className="text-xs sm:text-sm text-[#78746E]">
              From London to Lahore, high-net-worth clients trust Unique Boutique for once-in-a-lifetime occasions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  'The Mukesh tissue silk bridal suit arrived in London via DHL in just 6 days. The starlight reflection of the metal points under wedding chandeliers was unlike anything from commercial designers.',
                author: 'Ayesha K.',
                location: 'London, United Kingdom',
                ceremony: 'Walima Reception',
                stars: 5,
              },
              {
                quote:
                  'I was nervous about custom measurements from overseas, but their master tailor guided me on WhatsApp step-by-step. The scalloped Gota Patti on pure 80g chiffon fit like a dream.',
                author: 'Fatima Z.',
                location: 'New York, USA',
                ceremony: 'Bridal Barat Ensemble',
                stars: 5,
              },
              {
                quote:
                  'Unique Boutique dyed our fabric to match my family Pantone shade perfectly. The tactile quality of real Bahawalpur hand needlework is unmistakable.',
                author: 'Maryam H.',
                location: 'Dubai, UAE',
                ceremony: 'Mehndi & Sangeet Suit',
                stars: 5,
              },
            ].map((review, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2D9C8] p-8 rounded-sm shadow-sm space-y-4 flex flex-col justify-between hover:border-[#D4AF37]/50 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex text-[#D4AF37] gap-1">
                    {[...Array(review.stars)].map((_, i) => (
                      <GoldBurstIcon key={i} className="w-3.5 h-3.5" />
                    ))}
                  </div>
                  <p className="font-serif text-sm text-[#1C1917]/90 leading-relaxed italic">
                    &quot;{review.quote}&quot;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2D9C8]/60">
                  <h4 className="font-serif font-bold text-sm text-[#1C1917]">{review.author}</h4>
                  <div className="flex items-center justify-between text-[11px] text-[#78746E] mt-0.5">
                    <span>{review.location}</span>
                    <span className="text-[#D4AF37] font-medium">{review.ceremony}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. 2026 Social Atelier Lookbook & Digital Community (Instagram & Facebook) */}
      <section className="py-20 bg-[#1C1917] text-[#FAFAF9] border-t border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D4AF37]/25 pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
                <GoldBurstIcon className="w-3.5 h-3.5" />
                <span>Live From Our Bahawalpur Studio</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAFAF9] font-normal">
                Follow Our Digital Atelier Lookbook
              </h2>
              <p className="text-xs sm:text-sm text-[#E2D9C8]/75 max-w-xl">
                Experience close-up videos of shimmering Mukesh wirework, Gota Patti bridal fittings, and behind-the-scenes artisan stories on Instagram and Facebook.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.instagram.com/uni.queboutique1/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] text-xs font-bold uppercase tracking-[0.18em] rounded-sm transition-all flex items-center gap-2 shadow-gold-subtle"
              >
                <Instagram className="w-4 h-4" />
                <span>@uni.queboutique1</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.facebook.com/share/1HpwNo9Le5/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-[#24201D] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-[#FAFAF9] text-xs font-semibold uppercase tracking-[0.18em] rounded-sm transition-all flex items-center gap-2"
              >
                <Facebook className="w-4 h-4 text-[#D4AF37]" />
                <span>Official Facebook Page</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
              </a>
            </div>
          </div>

          {/* 4-Card Visual Lookbook Strip */}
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
                key={idx}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[4/5] rounded-sm overflow-hidden border border-[#D4AF37]/25 bg-[#24201D] block"
              >
                <Image
                  src={post.img}
                  alt={post.caption}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-3 right-3 p-2 rounded-full bg-[#1C1917]/80 border border-[#D4AF37]/40 text-[#D4AF37]">
                  {idx % 2 === 0 ? <Instagram className="w-3.5 h-3.5" /> : <Facebook className="w-3.5 h-3.5" />}
                </div>
                <div className="absolute bottom-3 left-3 right-3 space-y-1">
                  <span className="text-[9px] uppercase tracking-[0.22em] text-[#D4AF37] font-bold block">
                    {post.tag}
                  </span>
                  <p className="font-serif text-xs sm:text-sm text-[#FAFAF9] line-clamp-2 leading-snug">
                    {post.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Bespoke Consultation & Shipping FAQ */}
      <section className="py-24 bg-[#FAFAF9] border-t border-[#E2D9C8]/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
              Frequently Inquired
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-normal">
              Bespoke Commissions & Global Express
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'How does on-site checkout work vs. WhatsApp Consultation?',
                a: 'Ready-made curated masterpiece ensembles can now be purchased directly on-site with Cash on Delivery (COD), JazzCash, Easypaisa, or Card payments without leaving the website. For bridal customizations, bespoke color dyeing, or made-to-measure orders, our VIP WhatsApp Concierge (+92 323 0723602) remains open for 1-on-1 artisan consultations.',
              },
              {
                q: 'Do you ship to the United Kingdom, USA, and UAE?',
                a: 'Yes. We deliver internationally via tracked DHL Express and FedEx International Priority with full insurance. Diaspora orders typically clear customs and reach UK/USA doorsteps within 5 to 7 business days after artisan dispatch.',
              },
              {
                q: 'Can I request a custom Pantone shade for my bridal palette?',
                a: 'Absolutely. We dye in small artisanal pots in Bahawalpur. You can provide any Pantone code, fabric swatch photo, or wedding theme color, and our master dyers will provide physical test strike-offs before embroidery begins.',
              },
              {
                q: 'What is the difference between Mukesh and Gota Patti?',
                a: 'Mukesh is a delicate metal-threading technique where flattened gold/silver wire is hand-twisted through chiffon to create starlight dots (Dana) and rings (Chhalla). Gota Patti uses metallic gold ribbon folded into dimensional petals and hand-tucked along scalloped borders.',
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="p-6 bg-white border border-[#E2D9C8] rounded-sm space-y-2 shadow-sm"
              >
                <h3 className="font-serif text-base text-[#1C1917] font-semibold flex items-center gap-2">
                  <GoldBurstIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#78746E] leading-relaxed pl-5 font-sans">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global WhatsApp Order / Bespoke Modal */}
      <WhatsAppOrderModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        product={selectedProductForModal}
      />
    </main>
  );
}
