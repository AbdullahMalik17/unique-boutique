'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ArrowRight, Sparkles } from 'lucide-react';
import {
  LoomCraftIcon,
  GoldBurstIcon,
  MukeshNeedleIcon,
  GotaRibbonIcon,
  ArchitecturalDivider,
} from '@/components/AtelierIcons';

export function ArtisanHeritageInteractive() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      stepNumber: '01',
      title: 'Pure 80g Chiffon & Tissue Silk Base',
      craftCategory: 'Fabric Foundation',
      categorySlug: 'all',
      hours: '12–16 Hours Dyeing',
      image: '/products/image1.png',
      summary:
        'Small-batch artisanal vat dyeing in Bahawalpur on pure 80g crinkal chiffon and tissue silk, engineered to hold heavy metallic wirework without sagging.',
      badges: ['Pure 80g Weight', 'Bespoke Pantone Shades', 'Luminous Sheen'],
    },
    {
      stepNumber: '02',
      title: 'Hand-Twisted Mukesh Wirework',
      craftCategory: 'Mukesh Wire',
      categorySlug: 'mukesh',
      hours: '48–72 Hours Needlework',
      image: '/products/image2.png',
      summary:
        'Pure flattened gold and silver badla wire pierced through translucent silk with an ultra-fine needle, twisting each point into gleaming Dana and Chhalla starlight motifs.',
      badges: ['Pure Metallic Badla', '1,200+ Hand Twists/m', 'Tarnish-Free Gold'],
    },
    {
      stepNumber: '03',
      title: 'Scalloped Gota Patti & Royal Kiran',
      craftCategory: 'Gota & Finishing',
      categorySlug: 'gota',
      hours: '36–60 Hours Bordering',
      image: '/products/image4.png',
      summary:
        'Geometric petal appliqués hand-tucked along bridal hemlines with traditional kiran fringe edging, inspired by the princely durbar court wardrobe.',
      badges: ['Hand-Cut Scallops', 'Gold Kiran Fringe', 'Master Tailor Audit'],
    },
  ];

  const current = steps[activeStep];

  return (
    <section id="artisan-loom" className="py-20 bg-[#FAFAF9] border-t border-[#E2D9C8]/80 text-[#1C1917]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#D4AF37]/40 rounded-full bg-white text-[10px] uppercase tracking-[0.3em] text-gold-editorial font-semibold">
            <LoomCraftIcon className="w-3.5 h-3.5" />
            <span>Heritage Craftsmanship</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif text-[#1C1917] font-normal tracking-tight">
            The Making of a Royal Heirloom
          </h2>

          <p className="text-xs sm:text-sm text-muted-on-light leading-relaxed">
            Every piece requires 48 to 120 hours of concentrated hand needlework by third-generation Bahawalpur artisans.
          </p>

          <ArchitecturalDivider className="my-2" />
        </div>

        {/* Streamlined Visual Timeline Box */}
        <div className="bg-white border border-[#E2D9C8] rounded-sm p-6 sm:p-8 shadow-sm">
          {/* Step Pill Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-b border-[#E2D9C8] pb-6 mb-8">
            {steps.map((step, idx) => (
              <button
                key={step.stepNumber}
                onClick={() => setActiveStep(idx)}
                className={`text-left p-4 rounded-sm transition-[background-color,border-color,box-shadow,color] border ${
                  activeStep === idx
                    ? 'bg-[#1C1917] text-[#FAFAF9] border-[#D4AF37] shadow-sm'
                    : 'bg-[#FAFAF9] text-[#1C1917] border-[#E2D9C8] hover:border-[#D4AF37]/50'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`text-[10px] font-bold tracking-widest font-mono uppercase ${
                      activeStep === idx ? 'text-[#D4AF37]' : 'text-muted-on-light'
                    }`}
                  >
                    Step {step.stepNumber}
                  </span>
                  <span
                    className={`text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      activeStep === idx
                        ? 'bg-[#D4AF37]/20 text-[#F3E5AB]'
                        : 'bg-[#E2D9C8]/60 text-muted-on-light'
                    }`}
                  >
                    {step.hours}
                  </span>
                </div>
                <h4 className="font-serif text-sm font-medium line-clamp-1">{step.title}</h4>
              </button>
            ))}
          </div>

          {/* Active Step Visual Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Macro Texture Photo Frame */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden bg-[#F4EFEA] border border-[#E2D9C8] shadow-sm">
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1023px) 100vw, 42vw"
                  />
                  <div className="absolute top-3 left-3 bg-[#1C1917]/85 backdrop-blur-md text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 border border-[#D4AF37]/40">
                    {current.craftCategory}
                  </div>
                </div>
              </div>

              {/* Scannable Narrative */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gold-editorial font-semibold">
                    Bahawalpur Traditional Atelier
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917] font-normal">
                    {current.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-muted-on-light leading-relaxed">
                  {current.summary}
                </p>

                {/* Feature Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {current.badges.map((b, i) => (
                    <span
                      key={i}
                      className="text-[11px] bg-[#F4EFEA] border border-[#E2D9C8] text-[#1C1917] px-3 py-1 rounded-sm font-medium flex items-center gap-1.5"
                    >
                      <GoldBurstIcon className="w-3 h-3 text-gold-editorial" />
                      {b}
                    </span>
                  ))}
                </div>

                {/* Quick Link to Shop this Craft */}
                <div className="pt-3 flex items-center gap-4">
                  <Link
                    href={`/shop?category=${current.categorySlug}`}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#1C1917] hover:text-gold-editorial transition-colors"
                  >
                    <span>Shop {current.craftCategory} Ensembles</span>
                    <ArrowRight className="w-4 h-4 text-gold-editorial" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
