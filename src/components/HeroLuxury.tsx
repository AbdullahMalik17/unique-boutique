'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  CraftMonogram,
  MukeshNeedleIcon,
  GotaRibbonIcon,
  WorldExpressIcon,
  HandmadeCertificateIcon,
  WhatsAppHairlineIcon,
  GoldBurstIcon,
  ArchitecturalDivider,
} from '@/components/AtelierIcons';

interface HeroLuxuryProps {
  onOpenConsultation?: () => void;
}

export function HeroLuxury({ onOpenConsultation }: HeroLuxuryProps) {
  const handleWhatsAppConsultation = () => {
    if (onOpenConsultation) {
      onOpenConsultation();
      return;
    }
    const phone = '923230723602';
    const text = encodeURIComponent(
      'Assalam-o-Alaikum! I am visiting Unique Boutique Digital Atelier and would like to book a VIP 1-on-1 WhatsApp Consultation for a bespoke bridal / formal ensemble.'
    );
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#1C1917] text-[#FAFAF9] pt-8 pb-20">
      {/* Editorial Full-Bleed Background Images with Dual Panes (Rich Metallic Color) */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="grid grid-cols-1 md:grid-cols-2 h-full w-full">
          <div className="relative h-full w-full hidden md:block">
            <Image
              src="/products/image1.png"
              alt="Bahawalpur Tissue Silk Mukesh Craftsmanship"
              fill
              className="object-cover object-center contrast-105 brightness-95"
              priority
            />
          </div>
          <div className="relative h-full w-full">
            <Image
              src="/products/image10.png"
              alt="Bahawalpur Gota Patti & Karahi Royal Embroidery"
              fill
              className="object-cover object-center contrast-105 brightness-95"
              priority
            />
          </div>
        </div>
      </div>

      {/* Atmospheric Liquid Metallic Gradient & Radial Vignette */}
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1C1917]/65 via-[#1C1917]/88 to-[#141211] pointer-events-none" />

      {/* Subtle Metallic Gold Dust Ambient Glows */}
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-[#D4AF37]/15 rounded-full blur-[140px] pointer-events-none animate-pulse-subtle" />
      <div className="absolute bottom-10 right-1/4 w-[32rem] h-[32rem] bg-[#D4AF37]/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
          className="space-y-6 sm:space-y-8"
        >
          {/* Atelier Heritage Eyebrow Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 border border-[#D4AF37]/40 rounded-full bg-[#1C1917]/85 backdrop-blur-md shadow-gold-subtle">
            <div className="relative w-5 h-5 rounded-full overflow-hidden border border-[#D4AF37]/60">
              <Image
                src="/products/image3.png"
                alt="Unique Boutique Seal"
                fill
                className="object-cover"
                sizes="20px"
              />
            </div>
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#F3E5AB] font-medium font-montserrat">
              Digital Atelier Bahawalpur • Est. 1998
            </span>
            <GoldBurstIcon className="w-3 h-3 text-[#D4AF37]" />
          </div>

          {/* Primary Editorial Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-normal text-[#FAFAF9] leading-[1.08] tracking-tight max-w-5xl mx-auto">
              Where Royal Heritage <br />
              <span className="italic font-light text-[#D4AF37]">
                Meets Digital Haute Couture
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-[#E2D9C8]/80 max-w-2xl mx-auto leading-relaxed font-sans font-light pt-2">
              Bespoke Mukesh wirework, scalloped Gota Patti, and dimensional Karahi needlework—hand-dyed on pure 80g chiffon and tissue silk in the princely court tradition.
            </p>
          </div>

          {/* Value Proposition Badges Bar */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 pt-2 text-xs text-[#FAFAF9]/80 font-montserrat">
            <div className="flex items-center gap-2">
              <HandmadeCertificateIcon className="w-4 h-4 text-[#D4AF37]" />
              <span className="tracking-wider uppercase text-[11px]">100% Hand-Crafted</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-[#D4AF37]/50 rounded-full" />
            <div className="flex items-center gap-2">
              <MukeshNeedleIcon className="w-4 h-4 text-[#D4AF37]" />
              <span className="tracking-wider uppercase text-[11px]">Pure Metallic Wire</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-[#D4AF37]/50 rounded-full" />
            <div className="flex items-center gap-2">
              <WorldExpressIcon className="w-4 h-4 text-[#D4AF37]" />
              <span className="tracking-wider uppercase text-[11px]">Worldwide DHL Express</span>
            </div>
          </div>

          {/* Architectural Gold Hairline Accent */}
          <div className="max-w-xs mx-auto py-1">
            <div className="h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
          </div>

          {/* Dual Primary Conversion CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            {/* CTA 1: Shop Masterpieces Now (Fast Purchase Path) */}
            <a
              href="#creations"
              className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] text-xs font-bold uppercase tracking-[0.22em] rounded-sm transition-all duration-300 shadow-gold-subtle flex items-center justify-center gap-2 group"
            >
              <span>Shop Curated Masterpieces</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* CTA 2: 1-Click VIP WhatsApp Consultation */}
            <button
              onClick={handleWhatsAppConsultation}
              className="w-full sm:w-auto px-8 py-4 bg-[#1C1917]/80 hover:bg-[#2C2724] text-[#FAFAF9] border border-[#D4AF37]/60 hover:border-[#D4AF37] text-xs font-semibold uppercase tracking-[0.2em] rounded-sm backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2.5"
            >
              <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37]" />
              <span>Book VIP WhatsApp Consultation</span>
            </button>
          </div>

          {/* VIP Direct Dial Indicator */}
          <p className="text-[11px] text-[#78746E] tracking-widest uppercase pt-1">
            Direct Concierge Desk: <span className="text-[#D4AF37] font-medium">+92 323 0723602</span>
          </p>
        </motion.div>

        {/* Floating Craft Category Quick-Shop Jump Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-14 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <a
            href="#creations"
            className="p-4 bg-[#1C1917]/80 backdrop-blur-md border border-[#D4AF37]/20 rounded-sm text-left flex items-start gap-3.5 hover:border-[#D4AF37] transition-all group cursor-pointer"
          >
            <div className="p-2 border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#1C1917] transition-colors">
              <MukeshNeedleIcon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  Mukesh Wirework
                </span>
                <span className="text-[9px] text-[#E2D9C8]/70 font-mono">From 59.9k</span>
              </div>
              <h4 className="font-serif text-sm text-[#FAFAF9] font-medium mt-0.5 group-hover:text-[#D4AF37] transition-colors">
                Dana & Chhalla Starlight
              </h4>
              <p className="text-[11px] text-[#78746E] leading-relaxed mt-0.5">
                Pure flattened gold wire on pure tissue silk. <span className="text-[#D4AF37] font-semibold group-hover:underline">Shop Now →</span>
              </p>
            </div>
          </a>

          <a
            href="#creations"
            className="p-4 bg-[#1C1917]/80 backdrop-blur-md border border-[#D4AF37]/20 rounded-sm text-left flex items-start gap-3.5 hover:border-[#D4AF37] transition-all group cursor-pointer"
          >
            <div className="p-2 border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#1C1917] transition-colors">
              <GotaRibbonIcon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  Royal Gota Patti
                </span>
                <span className="text-[9px] text-[#E2D9C8]/70 font-mono">From 35k</span>
              </div>
              <h4 className="font-serif text-sm text-[#FAFAF9] font-medium mt-0.5 group-hover:text-[#D4AF37] transition-colors">
                Scalloped Gold Ribbon
              </h4>
              <p className="text-[11px] text-[#78746E] leading-relaxed mt-0.5">
                Floral petal appliqués with gold kiran piping. <span className="text-[#D4AF37] font-semibold group-hover:underline">Shop Now →</span>
              </p>
            </div>
          </a>

          <a
            href="#creations"
            className="p-4 bg-[#1C1917]/80 backdrop-blur-md border border-[#D4AF37]/20 rounded-sm text-left flex items-start gap-3.5 hover:border-[#D4AF37] transition-all group cursor-pointer"
          >
            <div className="p-2 border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#1C1917] transition-colors">
              <HandmadeCertificateIcon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  Fine Karahi & Mixed
                </span>
                <span className="text-[9px] text-[#E2D9C8]/70 font-mono">From 38k</span>
              </div>
              <h4 className="font-serif text-sm text-[#FAFAF9] font-medium mt-0.5 group-hover:text-[#D4AF37] transition-colors">
                Barat & Walima Pret
              </h4>
              <p className="text-[11px] text-[#78746E] leading-relaxed mt-0.5">
                Mirror work and heavy needlework on 80g chiffon. <span className="text-[#D4AF37] font-semibold group-hover:underline">Shop Now →</span>
              </p>
            </div>
          </a>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37]/80">
          Scroll to Explore The Atelier
        </span>
        <div className="w-4 h-7 border border-[#D4AF37]/30 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="w-1 h-1.5 bg-[#D4AF37] rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
