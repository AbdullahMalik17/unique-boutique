'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Truck, Palette } from 'lucide-react';
import { WhatsAppHairlineIcon } from '@/components/AtelierIcons';
import { ATELIER_DARK_BLUR_DATA_URL, WHATSAPP_DISPLAY, WHATSAPP_PHONE } from '@/lib/site';

interface HeroLuxuryProps {
  onOpenConsultation?: () => void;
}

export function HeroLuxury({ onOpenConsultation }: HeroLuxuryProps) {
  const handleWhatsAppConsultation = () => {
    if (onOpenConsultation) {
      onOpenConsultation();
      return;
    }
    const text = encodeURIComponent(
      'Assalam-o-Alaikum! I am visiting Unique Boutique Digital Atelier and would like to consult with your Master Tailor regarding a bespoke bridal or formal ensemble.'
    );
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative bg-[#1C1917] text-[#FAFAF9] border-b border-[#D4AF37]/25 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Couture Copy & Conversion Spine */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-6 space-y-6 sm:space-y-8 text-left order-2 lg:order-1"
          >
            {/* Heritage House Provenance Lockup */}
            <div className="inline-flex items-center gap-3 border-b border-[#D4AF37]/35 pb-2.5">
              <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#D4AF37]/60 flex-shrink-0">
                <Image
                  src="/icon-64.png"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="24px"
                />
              </div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#F3E5AB] font-medium">
                Bahawalpur Digital Atelier • Est. 1998
              </span>
            </div>

            {/* Primary Editorial Headline */}
            <div className="space-y-4">
              <h1 className="font-serif font-normal text-[#FAFAF9] text-[clamp(2.35rem,4.6vw,4.5rem)] leading-[1.06] tracking-[-0.02em]">
                Royal Bahawalpur Needlework,{' '}
                <span className="italic font-light text-[#F3E5AB]">
                  Tailored for Modern Heirlooms
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#E2D9C8] max-w-[54ch] leading-[1.68] font-normal">
                Hand-twisted Mukesh badla wire, scalloped Gota Patti ribbon, and dimensional Karahi embroidery—crafted over 48 to 120 hours on small-vat dyed pure 80g chiffon and tissue silk.
              </p>
            </div>

            {/* 1 Dominant Primary CTA + 1 Refined Secondary Concierge Action */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/shop"
                className="atelier-press px-7 py-4 min-h-[48px] bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] text-xs font-semibold uppercase tracking-[0.2em] rounded-sm shadow-gold-subtle flex items-center justify-center gap-2.5 group"
              >
                <span>Explore Bridal Ensembles</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 ease-atelier group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={handleWhatsAppConsultation}
                className="atelier-press px-6 py-4 min-h-[48px] bg-transparent hover:bg-[#28231F] text-[#FAFAF9] border border-[#D4AF37]/55 hover:border-[#D4AF37] text-xs font-medium uppercase tracking-[0.16em] rounded-sm flex items-center justify-center gap-2.5"
              >
                <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span>WhatsApp Master Concierge • {WHATSAPP_DISPLAY}</span>
              </button>
            </div>

            {/* Scannable Payment, Global Shipping & Dye Strike-Off Trust Block */}
            <div className="pt-4 border-t border-[#E2D9C8]/15 grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs text-[#E2D9C8]">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-medium text-[#FAFAF9] block">On-Site & Local Pay</span>
                  <span className="text-[11px] text-[#B8AFA2]">COD, JazzCash, Easypaisa & Card</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-medium text-[#FAFAF9] block">5–7 Day Global Express</span>
                  <span className="text-[11px] text-[#B8AFA2]">Insured DHL / FedEx to UK, USA & UAE</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Palette className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-medium text-[#FAFAF9] block">Custom Pantone Dye</span>
                  <span className="text-[11px] text-[#B8AFA2]">Physical strike-offs on WhatsApp</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Unobstructed High-Clarity Embroidery Hero Frame (LCP Candidate) */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Primary Couture Lookbook Portrait */}
              <div className="relative aspect-[4/5] w-full rounded-sm overflow-hidden bg-[#24201D] outline outline-1 -outline-offset-1 outline-white/10 shadow-luxury-lg">
                <Image
                  src="/products/image1.png"
                  alt="Handcrafted Silver and Gold Mukesh Embroidery on Pure Tissue Silk from Bahawalpur"
                  fill
                  priority
                  {...({ fetchPriority: 'high' } as any)}
                  placeholder="blur"
                  blurDataURL={ATELIER_DARK_BLUR_DATA_URL}
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 46vw"
                />

                {/* Subtle Bottom Scrim for Museum Placard Legibility Only */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141210]/90 via-[#141210]/45 to-transparent pointer-events-none" />

                {/* Editorial Archive Caption */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-serif text-base sm:text-lg text-[#FAFAF9] leading-snug">
                      Silver-Gold Mukesh on Pure Tissue Silk
                    </p>
                    <p className="text-[11px] text-[#E2D9C8] tracking-wide">
                      Design #001 • Hand-pierced Dana &amp; Chhalla wirework
                    </p>
                  </div>
                  <Link
                    href="/product/1"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1C1917]/90 hover:bg-[#D4AF37] text-[#FAFAF9] hover:text-[#1C1917] border border-[#D4AF37]/50 text-[11px] uppercase tracking-[0.16em] font-medium rounded-sm transition-colors flex-shrink-0"
                  >
                    <span>View Piece</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Secondary Craft Detail Frame (Desktop Only — Lazy & Low Priority so Mobile LCP Stays Fast) */}
              <Link
                href="/shop?category=gota"
                className="hidden xl:block absolute -bottom-6 -left-8 w-44 aspect-[3/4] rounded-sm overflow-hidden bg-[#24201D] border-2 border-[#1C1917] outline outline-1 -outline-offset-1 outline-[#D4AF37]/40 shadow-luxury-lg group"
                aria-label="Explore Royal Gota Patti Collection"
              >
                <Image
                  src="/products/image10.png"
                  alt="Bahawalpur Scalloped Gota Patti & Kiran Detail"
                  fill
                  loading="lazy"
                  {...({ fetchPriority: 'low' } as any)}
                  placeholder="blur"
                  blurDataURL={ATELIER_DARK_BLUR_DATA_URL}
                  className="object-cover transition-transform duration-500 ease-atelier group-hover:scale-105"
                  sizes="176px"
                />
                <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#141210]/95 via-[#141210]/65 to-transparent">
                  <span className="font-serif text-xs text-[#FAFAF9] block leading-tight">
                    Royal Gota Patti
                  </span>
                  <span className="text-[10px] text-[#F3E5AB] uppercase tracking-wider">
                    Explore Craft →
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
