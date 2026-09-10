'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import {
  LoomCraftIcon,
  GoldBurstIcon,
  BespokeTapeIcon,
  WorldExpressIcon,
  HandmadeCertificateIcon,
  ArchitecturalDivider,
  RoyalSealIcon,
} from '@/components/AtelierIcons';

export function ArtisanHeritageInteractive() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] = useState<'mukesh' | 'gota' | 'karahi'>('mukesh');

  // The 3-Step "Artisan Loom" Visual Story
  const loomSteps = [
    {
      stepNumber: '01',
      title: 'Pure 80g Chiffon & Tissue Silk Base',
      subtitle: 'Hand-Dyed in Bahawalpur in Small Batches',
      description:
        'Every creation begins with pure unadulterated fabrics: featherlight 80-gram crinkal chiffon and luminous tissue silk hand-dyed in small pots by Bahawalpuri master dyers to achieve deep, rich royal tones.',
      hours: '12-16 Hours of Fabric Curing',
      badge: 'Step 1: The Canvas',
      image: '/products/image1.png',
      highlights: [
        'Pure 80g weight prevents fabric sag under metallic embroidery',
        'Custom artisanal vat-dyeing to match individual bridal palettes',
        'Natural silk luster reflecting ambient candlelight and flash photography',
      ],
    },
    {
      stepNumber: '02',
      title: 'The Metallic Mukesh Wire Work',
      subtitle: 'Flattened Gold & Silver Thread Hand-Twisted by Needle',
      description:
        'Using pure flattened metallic badla wire, artisans pierce the silk with an ultra-fine needle, twisting each point into gleaming Dana (dots) and Chhalla (rings) that scatter across the dupatta like starry constellations.',
      hours: '48-72 Hours of Master Wire Tucking',
      badge: 'Step 2: The Constellation',
      image: '/products/image2.png',
      highlights: [
        'Over 1,200 individual wire twists hand-pressed into every meter',
        'Pure metallic sheen that will not tarnish or discolor over decades',
        'Delicate tactile texture that catches motion with liquid shimmer',
      ],
    },
    {
      stepNumber: '03',
      title: 'The Royal Durbar Finish',
      subtitle: 'Scalloped Gota Borders & Gold Kiran Piping',
      description:
        'The garment is framed in the princely court style: hand-folded metallic ribbons (Gota Patti) arranged in geometric florals, reinforced with zari cordonnet, and finished with shimmering gold kiran fringe.',
      hours: '36-60 Hours of Border Construction',
      badge: 'Step 3: The Princely Seal',
      image: '/products/image4.png',
      highlights: [
        'Meticulously hand-cut scalloped borders framing all four hemlines',
        'Traditional kiran fringe that sways with grace during bridal entrance',
        'Final 3-stage master tailor quality audit before packaging',
      ],
    },
  ];

  // Tabbed Craft Breakdown
  const craftTabs = {
    mukesh: {
      name: 'Mukesh Metal Threading',
      timeMetric: '48–72 Hours Needlework',
      categorySlug: 'mukesh',
      tagline: 'The Starlight Point Technique of Princely Bahawalpur',
      overview:
        'Mukesh (also known as Mukeish or Badla) is an endangered imperial craft requiring extraordinary dexterity. A flat metallic wire is threaded through pure chiffon and twisted into minuscule dots or circular rings.',
      techniques: [
        { name: 'Dana Mukesh', desc: 'Dense micro-dots simulating starlight reflections' },
        { name: 'Chhalla Mukesh', desc: 'Hollow rings pressed flat against translucent silk' },
        { name: 'Kamdani Jaal', desc: 'Continuous interlacing vines forming regal floral medallions' },
      ],
      sampleImage: '/products/image1.png',
    },
    gota: {
      name: 'Gota Patti Durbar Ribbon',
      timeMetric: '36–60 Hours Ribbon Tucking',
      categorySlug: 'gota',
      tagline: 'Architectural Gold & Silver Applique from Royal Courts',
      overview:
        'Gota work originated in Rajasthan and Bahawalpur royal courts, where ribbons of pure gold and silver were stitched onto diaphanous silks to create opulent festive garments without the excessive weight of solid gold.',
      techniques: [
        { name: 'Patti Folding', desc: 'Hand-shaped diamond petals hand-sewn onto borders' },
        { name: 'Phool Motifs', desc: 'Multi-tiered floral rosettes with central mirror accents' },
        { name: 'Lappe Ka Kaam', desc: 'Broad gold ribbon banding framing bridal hemlines' },
      ],
      sampleImage: '/products/image2.png',
    },
    karahi: {
      name: 'Fine Karahi & Zardozi',
      timeMetric: '80–120 Hours Heavy Needling',
      categorySlug: 'karahi',
      tagline: 'Dimensional Bullion & Raised Metallic Needlecraft',
      overview:
        'Karahi needlework uses copper-core gold threads (dabka), hollow metallic spirals (kora), and semi-precious embellishments to build sculptural three-dimensional relief for Barat and Walima ensembles.',
      techniques: [
        { name: 'Dabka Zardozi', desc: 'Coiled spring wires creating raised relief stems and leaves' },
        { name: 'Kora & Nakshi', desc: 'Corrugated metallic tubes reflecting multidirectional light' },
        { name: 'Resham Silk Shading', desc: 'Fine silk thread needlework blending tones like watercolor' },
      ],
      sampleImage: '/products/image6.png',
    },
  };

  const currentCraft = craftTabs[activeTab];

  return (
    <section id="artisan-loom" className="py-24 bg-[#FAFAF9] border-t border-[#E2D9C8]/80 text-[#1C1917] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#D4AF37]/40 rounded-full bg-white text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
            <LoomCraftIcon className="w-3.5 h-3.5" />
            <span>The Artisan Loom Interactive Feature</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif text-[#1C1917] font-normal tracking-tight">
            The Anatomy of Bahawalpur Craftsmanship
          </h2>

          <p className="text-sm sm:text-base text-[#78746E] leading-relaxed font-sans font-light">
            Every Unique Boutique ensemble is an heirloom investment, requiring between 48 and 120 hours of concentrated hand needlework by third-generation artisans.
          </p>

          <ArchitecturalDivider className="my-4" />
        </div>

        {/* Feature 1: The 3-Step Interactive "Artisan Loom" Story */}
        <div className="bg-white border border-[#E2D9C8] rounded-sm p-6 sm:p-10 shadow-luxury">
          {/* Step Selector Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-b border-[#E2D9C8] pb-6 mb-8">
            {loomSteps.map((step, idx) => (
              <button
                key={step.stepNumber}
                onClick={() => setActiveStep(idx)}
                className={`text-left p-4 rounded-sm transition-all duration-300 border ${
                  activeStep === idx
                    ? 'bg-[#1C1917] text-[#FAFAF9] border-[#D4AF37] shadow-sm'
                    : 'bg-[#FAFAF9] text-[#1C1917] border-[#E2D9C8] hover:border-[#D4AF37]/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs font-bold tracking-widest font-serif ${
                      activeStep === idx ? 'text-[#D4AF37]' : 'text-[#78746E]'
                    }`}
                  >
                    STEP {step.stepNumber}
                  </span>
                  <span
                    className={`text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      activeStep === idx
                        ? 'bg-[#D4AF37]/20 text-[#F3E5AB]'
                        : 'bg-[#E2D9C8]/50 text-[#78746E]'
                    }`}
                  >
                    {step.hours}
                  </span>
                </div>
                <h4 className="font-serif text-sm font-medium line-clamp-1">{step.title}</h4>
              </button>
            ))}
          </div>

          {/* Active Step Content Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Image Pane */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden bg-[#F4EFEA] border border-[#E2D9C8] shadow-sm">
                  <Image
                    src={loomSteps[activeStep].image}
                    alt={loomSteps[activeStep].title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute top-3 left-3 bg-[#1C1917]/85 backdrop-blur-md text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 border border-[#D4AF37]/40">
                    {loomSteps[activeStep].badge}
                  </div>
                </div>
              </div>

              {/* Story Pane */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold block mb-1">
                    {loomSteps[activeStep].subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917] font-normal leading-tight">
                    {loomSteps[activeStep].title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[#78746E] leading-relaxed">
                  {loomSteps[activeStep].description}
                </p>

                {/* Key Highlights Checklist */}
                <div className="space-y-2.5 pt-2">
                  {loomSteps[activeStep].highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-[#1C1917]">
                      <GoldBurstIcon className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <span className="font-medium leading-normal">{h}</span>
                    </div>
                  ))}
                </div>

                {/* Time-to-handcraft pill */}
                <div className="pt-3 flex items-center gap-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FAFAF9] border border-[#D4AF37]/40 text-[#1C1917] text-xs font-semibold uppercase tracking-wider rounded-sm">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Time Invested: {loomSteps[activeStep].hours}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Feature 2: Tabbed Craft Explorer (Mukesh, Gota, Karahi) */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
              The Three Imperial Techniques
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl text-[#1C1917] font-normal">
              Explore Master Craft Heritage
            </h3>
          </div>

          {/* Technique Tabs */}
          <div className="flex justify-center border-b border-[#E2D9C8]">
            <div className="flex space-x-2 sm:space-x-8">
              {(['mukesh', 'gota', 'karahi'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-xs sm:text-sm uppercase tracking-[0.2em] font-medium transition-all relative ${
                    activeTab === tab
                      ? 'text-[#D4AF37] font-bold'
                      : 'text-[#78746E] hover:text-[#1C1917]'
                  }`}
                >
                  {craftTabs[tab].name}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="craftTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content Display */}
          <div className="bg-[#FAFAF9] border border-[#E2D9C8] p-6 sm:p-10 rounded-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{currentCraft.timeMetric}</span>
                </div>

                <h4 className="font-serif text-2xl sm:text-3xl text-[#1C1917]">
                  {currentCraft.name}
                </h4>
                <p className="text-xs text-[#78746E] italic -mt-2">
                  {currentCraft.tagline}
                </p>

                <p className="text-xs sm:text-sm text-[#1C1917]/80 leading-relaxed">
                  {currentCraft.overview}
                </p>

                {/* Sub-Techniques Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {currentCraft.techniques.map((tech) => (
                    <div
                      key={tech.name}
                      className="p-3 bg-white border border-[#E2D9C8] rounded-sm space-y-1"
                    >
                      <span className="text-[11px] font-serif font-bold text-[#1C1917] block">
                        {tech.name}
                      </span>
                      <p className="text-[10px] text-[#78746E] leading-relaxed">
                        {tech.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href={`/shop?category=${currentCraft.categorySlug}`}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#1C1917] hover:text-[#D4AF37] transition-colors"
                  >
                    <span>View {currentCraft.name} Collection</span>
                    <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
                  </Link>
                </div>
              </div>

              {/* Visual Showcase Pane */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[3/4] w-full rounded-sm overflow-hidden bg-white border border-[#E2D9C8] shadow-md">
                  <Image
                    src={currentCraft.sampleImage}
                    alt={currentCraft.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-[#1C1917]/85 backdrop-blur-md p-3 border border-[#D4AF37]/30 text-[#FAFAF9] text-xs">
                    <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold block">
                      Authentic Bahawalpur Atelier
                    </span>
                    <span className="text-[11px] text-[#E2D9C8]">
                      Inspected & Certified under master needlework standards
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 3: Imperial Trust Badges Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          <div className="p-6 bg-white border border-[#E2D9C8] rounded-sm text-center space-y-3 shadow-sm hover:border-[#D4AF37]/50 transition-colors">
            <div className="w-12 h-12 mx-auto border border-[#D4AF37]/50 bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] rounded-full">
              <HandmadeCertificateIcon className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-base text-[#1C1917] font-semibold">
              100% Certified Handmade
            </h4>
            <p className="text-xs text-[#78746E] leading-relaxed">
              Every point of Mukesh and Gota petal is placed by hand by heritage artisans in Bahawalpur.
            </p>
          </div>

          <div className="p-6 bg-white border border-[#E2D9C8] rounded-sm text-center space-y-3 shadow-sm hover:border-[#D4AF37]/50 transition-colors">
            <div className="w-12 h-12 mx-auto border border-[#D4AF37]/50 bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] rounded-full">
              <WorldExpressIcon className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-base text-[#1C1917] font-semibold">
              Worldwide Tracked Delivery
            </h4>
            <p className="text-xs text-[#78746E] leading-relaxed">
              Priority insured express shipping via DHL & FedEx to UK, USA, UAE, Canada, and worldwide.
            </p>
          </div>

          <div className="p-6 bg-white border border-[#E2D9C8] rounded-sm text-center space-y-3 shadow-sm hover:border-[#D4AF37]/50 transition-colors">
            <div className="w-12 h-12 mx-auto border border-[#D4AF37]/50 bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] rounded-full">
              <RoyalSealIcon className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-base text-[#1C1917] font-semibold">
              Bespoke Dyeing Guarantee
            </h4>
            <p className="text-xs text-[#78746E] leading-relaxed">
              Match your exact Pantone swatch, bridal lehenga shade, or ceremony color palette at no extra cost.
            </p>
          </div>

          <div className="p-6 bg-white border border-[#E2D9C8] rounded-sm text-center space-y-3 shadow-sm hover:border-[#D4AF37]/50 transition-colors">
            <div className="w-12 h-12 mx-auto border border-[#D4AF37]/50 bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] rounded-full">
              <BespokeTapeIcon className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h4 className="font-serif text-base text-[#1C1917] font-semibold">
              1-on-1 Master Tailor Fitting
            </h4>
            <p className="text-xs text-[#78746E] leading-relaxed">
              Direct WhatsApp consultation with master cut designers to ensure impeccable drape and fit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
