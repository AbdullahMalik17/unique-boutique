'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ArchitecturalDivider, GoldBurstIcon } from '@/components/AtelierIcons';
import { ATELIER_BLUR_DATA_URL } from '@/lib/site';

export function ArtisanHeritageInteractive() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 'foundation',
      title: 'Small-Vat Dyeing on Pure 80g Chiffon & Tissue Silk',
      craftCategory: 'Fabric Foundation',
      categorySlug: 'all',
      hours: '12–16 Hours Dyeing',
      image: '/products/image1.png',
      summary:
        'Every commission begins in small artisanal dye vats in Bahawalpur. Pure 80g crinkal chiffon and metallic tissue silk are hand-dyed to your swatch or Pantone shade, tested for tensile strength so heavy metallic wirework never sags.',
      highlights: ['Pure 80g Crinkal Weight', 'Physical Pantone Strike-Offs', 'Zero-Sag Weave'],
    },
    {
      id: 'mukesh',
      title: 'Hand-Twisted Mukesh Badla Wirework',
      craftCategory: 'Mukesh Wirework',
      categorySlug: 'mukesh',
      hours: '48–72 Hours Needlework',
      image: '/products/image2.png',
      summary:
        'Third-generation artisans pierce flattened pure gold and silver badla wire directly through sheer silk using a fine awl, hand-twisting and burnishing each point into gleaming Dana dots and Chhalla starlight constellations.',
      highlights: ['Flattened Metallic Badla', 'Hand-Burnished Finish', 'Celestial Candlelight Sheen'],
    },
    {
      id: 'gota',
      title: 'Scalloped Royal Gota Patti & Kiran Edging',
      craftCategory: 'Royal Gota Patti',
      categorySlug: 'gota',
      hours: '36–60 Hours Appliqué',
      image: '/products/image4.png',
      summary:
        'Metallic gold and silver ribbons are folded by hand into dimensional floral petals and tucked stitch-by-stitch along bridal borders, finished with traditional Bahawalpur durbar kiran fringe.',
      highlights: ['Hand-Folded Patti Petals', 'Traditional Kiran Fringe', 'Master Tailor Inspection'],
    },
  ];

  const current = steps[activeStep];

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % steps.length;
      setActiveStep(next);
      document.getElementById(`craft-tab-${steps[next].id}`)?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + steps.length) % steps.length;
      setActiveStep(prev);
      document.getElementById(`craft-tab-${steps[prev].id}`)?.focus();
    }
  };

  return (
    <section
      id="artisan-loom"
      className="py-20 sm:py-24 bg-[#FAF8F5] border-t border-[#E2D9C8] text-[#1C1917]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Heading — No SaaS Kicker Pill */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-5xl font-serif text-[#1C1917] font-normal tracking-tight">
            The Making of a Bahawalpur Heirloom
          </h2>
          <p className="text-sm text-muted-editorial leading-relaxed max-w-[60ch] mx-auto">
            Each ensemble requires 48 to 120 hours of concentrated handwork by master embroidery families—never machine-replicated.
          </p>
          <ArchitecturalDivider className="pt-2" />
        </div>

        {/* Accessible Interactive Craft Sequence */}
        <div className="bg-white border border-[#E2D9C8] rounded-sm p-5 sm:p-8 shadow-sm">
          <div
            role="tablist"
            aria-label="Bahawalpur embroidery stages"
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-b border-[#E2D9C8] pb-6 mb-8"
          >
            {steps.map((step, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={step.id}
                  id={`craft-tab-${step.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`craft-panel-${step.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveStep(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`atelier-press text-left p-4 rounded-sm border ${
                    isSelected
                      ? 'bg-[#1C1917] text-[#FAFAF9] border-[#1C1917] shadow-sm'
                      : 'bg-[#FAFAF9] text-[#1C1917] border-[#E2D9C8] hover:border-gold-editorial/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[10px] font-semibold tracking-[0.18em] uppercase ${
                        isSelected ? 'text-[#F3E5AB]' : 'text-gold-editorial'
                      }`}
                    >
                      Stage {idx + 1} • {step.craftCategory}
                    </span>
                    <span
                      className={`text-[10px] tabular-nums ${
                        isSelected ? 'text-[#E2D9C8]' : 'text-muted-editorial'
                      }`}
                    >
                      {step.hours}
                    </span>
                  </div>
                  <span className="font-serif text-base font-medium line-clamp-1 block">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              id={`craft-panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`craft-tab-${current.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden bg-[#F4EFEA] outline outline-1 -outline-offset-1 outline-black/10">
                  <Image
                    src={current.image}
                    alt={`${current.title} — Bahawalpur handcraft`}
                    fill
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={ATELIER_BLUR_DATA_URL}
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1917] font-normal">
                  {current.title}
                </h3>

                <p className="text-sm text-muted-editorial leading-[1.7] max-w-[62ch]">
                  {current.summary}
                </p>

                <ul className="flex flex-wrap gap-2.5 pt-1">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-xs bg-[#FAF8F5] border border-[#E2D9C8] text-[#1C1917] px-3 py-1.5 rounded-sm font-medium flex items-center gap-1.5"
                    >
                      <GoldBurstIcon className="w-3 h-3 text-gold-editorial" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href={
                      current.categorySlug === 'all'
                        ? '/shop'
                        : `/shop?category=${current.categorySlug}`
                    }
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1917] hover:text-gold-editorial transition-colors"
                  >
                    <span>Explore {current.craftCategory} Ensembles</span>
                    <ArrowRight className="w-4 h-4 text-gold-editorial" aria-hidden="true" />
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
