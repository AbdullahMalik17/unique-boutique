'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Truck, Palette, ShieldCheck } from 'lucide-react';
import { useCurrency, CurrencyCode } from '@/contexts/CurrencyContext';
import {
  CraftMonogram,
  WhatsAppHairlineIcon,
  ArchitecturalDivider,
} from '@/components/AtelierIcons';
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from '@/lib/site';

export function BespokeConfigurator() {
  const { formatPrice, currency, setCurrency, availableCurrencies } = useCurrency();

  // Step 1: Occasion
  const [occasion, setOccasion] = useState('Bridal Barat');
  const occasions = [
    'Bridal Barat',
    'Walima Reception',
    'Mehndi & Mayun',
    'Festive Eid',
    'Formal Gala',
  ];

  // Step 2: Garment Type & Silhouette
  const [garmentType, setGarmentType] = useState<'dress' | 'dupatta'>('dress');

  const dressSilhouettes = [
    { name: 'Regal Barat Bridal Gown & Dupatta', price: 59000, time: '6–8 Weeks' },
    { name: 'Walima Tissue Silk Peshwas', price: 48000, time: '5–6 Weeks' },
    { name: 'Mehndi Scalloped Gota Anarkali', price: 38000, time: '4–5 Weeks' },
    { name: 'Festive Mukesh Kurta & Gharara', price: 42000, time: '4–5 Weeks' },
  ];

  const dupattaSilhouettes = [
    { name: 'Heirloom 3-Meter Mukesh Starlight Dupatta', price: 28000, time: '3–4 Weeks' },
    { name: 'Royal Durbar Scalloped Gota Kiran Dupatta', price: 24000, time: '3–4 Weeks' },
    { name: 'Heavy Mukesh Dana & Chhalla Border Dupatta', price: 32000, time: '4–5 Weeks' },
  ];

  const activeSilhouettes = garmentType === 'dress' ? dressSilhouettes : dupattaSilhouettes;
  const [silhouette, setSilhouette] = useState(dressSilhouettes[0].name);

  // Step 3: Base Fabric Foundation
  const fabrics = [
    'Pure 80g Crinkal Chiffon',
    'Lame Metallic Tissue Silk',
    'Pure Kathan Raw Silk',
    'Organza Silk Chiffon',
  ];
  const [fabric, setFabric] = useState(fabrics[0]);

  // Step 4: Swatches & Custom Pantone
  const presetSwatches = [
    { name: 'Imperial Gold & Champagne', hex: '#D4AF37' },
    { name: 'Bahawalpur Royal Crimson', hex: '#800020' },
    { name: 'Durbar Emerald Velvet', hex: '#0B4619' },
    { name: 'Dusty Rose & Powder Blush', hex: '#C48B9F' },
    { name: 'Terracotta Desert Rust', hex: '#B7410E' },
    { name: 'Obsidian Midnight Charcoal', hex: '#1C1917' },
    { name: 'Alabaster Ivory Pure', hex: '#FAF8F5' },
  ];
  const [isCustomPantone, setIsCustomPantone] = useState(false);
  const [selectedSwatch, setSelectedSwatch] = useState(presetSwatches[0]);
  const [customPantoneName, setCustomPantoneName] = useState('Custom Pantone');
  const [customHex, setCustomHex] = useState('#800020');

  // Step 5: Craft Embellishment Density
  const crafts = [
    { name: 'Mukesh Dana Starlight + Gota Borders', extra: 0 },
    { name: 'Full Heavy Mukesh Constellation Jaal', extra: 8000 },
    { name: 'Royal Durbar Gota Patti Applique', extra: 4000 },
    { name: 'Dimensional Karahi & Zardozi Bullion', extra: 12000 },
  ];
  const [craftType, setCraftType] = useState(crafts[0].name);

  // Step 6: Sizing Mode (Initialized cleanly to 'M (38")' so active state matches option pills)
  const standardSizes = ['XS (34")', 'S (36")', 'M (38")', 'L (40")', 'XL (44")'];
  const [sizingMode, setSizingMode] = useState<'unstitched' | 'standard' | 'bespoke'>('unstitched');
  const [standardSize, setStandardSize] = useState(standardSizes[2]);
  const [measurements, setMeasurements] = useState({
    bust: '',
    waist: '',
    hips: '',
    length: '',
  });

  const currentSilhouette =
    activeSilhouettes.find((s) => s.name === silhouette) || activeSilhouettes[0];
  const currentCraft = crafts.find((c) => c.name === craftType) || crafts[0];
  const totalPrice = currentSilhouette.price + currentCraft.extra;

  const activeColorwayName = isCustomPantone ? customPantoneName : selectedSwatch.name;
  const activeColorwayHex = isCustomPantone ? customHex : selectedSwatch.hex;
  const isLightSwatch =
    activeColorwayHex.toUpperCase() === '#FAF8F5' ||
    activeColorwayHex.toUpperCase() === '#FAFAF9' ||
    activeColorwayHex.toUpperCase() === '#F3E5AB';

  const handleLaunchWhatsApp = () => {
    let sizingSummary = '';
    if (sizingMode === 'unstitched') {
      sizingSummary = 'Unstitched Fabric Set (Fabric, Embroidered Panels & Borders)';
    } else if (sizingMode === 'standard') {
      sizingSummary = `Standard Stitched Size: ${standardSize}`;
    } else {
      sizingSummary = `Bespoke Custom Measurements: Bust: ${measurements.bust || 'TBD'}", Waist: ${measurements.waist || 'TBD'}", Hips: ${measurements.hips || 'TBD'}", Length: ${measurements.length || 'TBD'}"`;
    }

    const message = [
      '*VIP BESPOKE CONFIGURATOR INQUIRY*',
      'Unique Boutique Bahawalpur Digital Atelier',
      '----------------------------------------',
      `*Occasion:* ${occasion}`,
      `*Garment Classification:* ${garmentType === 'dress' ? 'Complete Ensemble / Dress' : 'Heirloom Dupatta Only'}`,
      `*Silhouette:* ${currentSilhouette.name}`,
      `*Foundation Fabric:* ${fabric}`,
      `*Dyeing Swatch:* ${activeColorwayName} (${activeColorwayHex})`,
      `*Craft Technique:* ${craftType}`,
      `*Sizing Specification:* ${sizingSummary}`,
      `*Estimated Atelier Price:* ${formatPrice(totalPrice)} (PKR ${totalPrice.toLocaleString()})`,
      `*Estimated Handcraft Time:* ${currentSilhouette.time}`,
      '----------------------------------------',
      'Assalam-o-Alaikum! I have configured this bespoke piece on your Digital Atelier and would like to review fabric swatches, physical Pantone dye strike-offs, and master tailor measurements.',
    ].join('\n');

    window.open(
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="bespoke-configurator"
      className="py-20 sm:py-24 bg-[#1C1917] text-[#FAFAF9] relative border-y border-[#D4AF37]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header — Clean Editorial Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <h2 className="text-3xl sm:text-5xl font-serif text-[#FAFAF9] font-normal tracking-tight">
            6-Step Bespoke Dyeing &amp; Sizing Studio
          </h2>

          <p className="text-sm sm:text-base text-[#E2D9C8] leading-relaxed max-w-[62ch] mx-auto">
            Compose your ceremony silhouette, pure silk foundation, hand-dyed Pantone colorway, and needlework density—with transparent multi-currency estimates and one-tap WhatsApp handoff.
          </p>

          <ArchitecturalDivider className="pt-2" />
        </div>

        {/* Studio Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 6 Interactive Steps */}
          <div className="lg:col-span-7 bg-[#24201D] p-5 sm:p-8 rounded-sm border border-[#D4AF37]/30 shadow-luxury-lg space-y-7">
            {/* Step 1: Occasion */}
            <fieldset className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <legend className="text-[11px] uppercase tracking-[0.22em] text-[#F3E5AB] font-semibold">
                  Step 1 of 6 • Ceremony Occasion
                </legend>
                <span className="text-xs text-[#B8AFA2]">
                  Active: <strong className="text-[#FAFAF9] font-medium">{occasion}</strong>
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {occasions.map((occ) => {
                  const active = occasion === occ;
                  return (
                    <button
                      key={occ}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setOccasion(occ)}
                      className={`atelier-press py-2.5 px-3 min-h-[42px] rounded-sm border text-xs text-center ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3E5AB] font-semibold'
                          : 'border-[#E2D9C8]/20 bg-[#1C1917]/60 text-[#E2D9C8] hover:border-[#D4AF37]/45'
                      }`}
                    >
                      {occ}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2: Garment Classification & Silhouette */}
            <fieldset className="space-y-3 border-t border-[#E2D9C8]/10 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <legend className="text-[11px] uppercase tracking-[0.22em] text-[#F3E5AB] font-semibold">
                  Step 2 of 6 • Garment &amp; Silhouette
                </legend>
                <div
                  role="group"
                  aria-label="Garment classification"
                  className="inline-flex p-0.5 bg-[#1C1917] border border-[#D4AF37]/30 rounded-sm text-[11px]"
                >
                  <button
                    type="button"
                    aria-pressed={garmentType === 'dress'}
                    onClick={() => {
                      setGarmentType('dress');
                      setSilhouette(dressSilhouettes[0].name);
                    }}
                    className={`atelier-press px-3 py-1.5 min-h-[34px] uppercase tracking-wider rounded-sm ${
                      garmentType === 'dress'
                        ? 'bg-[#D4AF37] text-[#1C1917] font-semibold'
                        : 'text-[#E2D9C8] hover:text-[#FAFAF9]'
                    }`}
                  >
                    Full Ensemble
                  </button>
                  <button
                    type="button"
                    aria-pressed={garmentType === 'dupatta'}
                    onClick={() => {
                      setGarmentType('dupatta');
                      setSilhouette(dupattaSilhouettes[0].name);
                    }}
                    className={`atelier-press px-3 py-1.5 min-h-[34px] uppercase tracking-wider rounded-sm ${
                      garmentType === 'dupatta'
                        ? 'bg-[#D4AF37] text-[#1C1917] font-semibold'
                        : 'text-[#E2D9C8] hover:text-[#FAFAF9]'
                    }`}
                  >
                    Heirloom Dupatta
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeSilhouettes.map((s) => {
                  const active = currentSilhouette.name === s.name;
                  return (
                    <button
                      key={s.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSilhouette(s.name)}
                      className={`atelier-press p-3.5 rounded-sm border text-left text-xs ${
                        active
                          ? 'border-[#D4AF37] bg-[#1C1917] text-[#FAFAF9] ring-1 ring-[#D4AF37]'
                          : 'border-[#E2D9C8]/20 bg-[#1C1917]/60 text-[#E2D9C8] hover:border-[#D4AF37]/45'
                      }`}
                    >
                      <span className="font-serif font-medium text-sm text-[#FAFAF9] block">
                        {s.name}
                      </span>
                      <div className="flex items-center justify-between text-[11px] text-[#B8AFA2] mt-1.5 tabular-nums">
                        <span>{s.time} handcraft</span>
                        <span className="text-[#F3E5AB] font-semibold">{formatPrice(s.price)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 3: Base Fabric Foundation */}
            <fieldset className="space-y-2.5 border-t border-[#E2D9C8]/10 pt-6">
              <legend className="text-[11px] uppercase tracking-[0.22em] text-[#F3E5AB] font-semibold">
                Step 3 of 6 • Foundation Fabric
              </legend>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {fabrics.map((f) => {
                  const active = fabric === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFabric(f)}
                      className={`atelier-press p-3 min-h-[46px] rounded-sm border text-center text-xs ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3E5AB] font-semibold'
                          : 'border-[#E2D9C8]/20 bg-[#1C1917]/60 text-[#E2D9C8] hover:border-[#D4AF37]/45'
                      }`}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 4: Bespoke Dyeing Swatch & Custom Pantone */}
            <fieldset className="space-y-3 border-t border-[#E2D9C8]/10 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <legend className="text-[11px] uppercase tracking-[0.22em] text-[#F3E5AB] font-semibold">
                  Step 4 of 6 • Dyeing Swatch &amp; Pantone Shade
                </legend>
                <span className="text-xs text-[#E2D9C8]">
                  Selected: <strong className="text-[#F3E5AB] font-medium">{activeColorwayName}</strong>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {presetSwatches.map((swatch) => {
                  const active = !isCustomPantone && selectedSwatch.name === swatch.name;
                  const lightCheck = swatch.hex === '#FAFAF9' || swatch.hex === '#FAF8F5';
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      aria-label={swatch.name}
                      aria-pressed={active}
                      onClick={() => {
                        setIsCustomPantone(false);
                        setSelectedSwatch(swatch);
                      }}
                      title={swatch.name}
                      className={`atelier-press w-10 h-10 rounded-full border-2 flex items-center justify-center ${
                        active
                          ? 'border-[#F3E5AB] ring-2 ring-[#D4AF37]/60 scale-105'
                          : 'border-[#FAFAF9]/25 hover:border-[#FAFAF9]/60'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    >
                      {active && (
                        <Check
                          className={`w-4 h-4 ${lightCheck ? 'text-[#1C1917]' : 'text-[#FAFAF9]'}`}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}

                <button
                  type="button"
                  aria-pressed={isCustomPantone}
                  onClick={() => setIsCustomPantone(true)}
                  className={`atelier-press px-3.5 py-2 min-h-[40px] rounded-full border text-xs uppercase tracking-wider flex items-center gap-2 ${
                    isCustomPantone
                      ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#F3E5AB] font-semibold ring-1 ring-[#D4AF37]'
                      : 'border-[#E2D9C8]/30 text-[#E2D9C8] hover:border-[#D4AF37]/60'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-white/40 inline-block flex-shrink-0"
                    style={{ backgroundColor: customHex }}
                  />
                  <span>Custom Pantone</span>
                </button>
              </div>

              <AnimatePresence initial={false}>
                {isCustomPantone && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                    className="p-3.5 bg-[#1C1917] border border-[#D4AF37]/40 rounded-sm flex flex-col sm:flex-row items-center gap-3"
                  >
                    <div className="flex items-center gap-2.5 w-full sm:w-auto">
                      <label htmlFor="bespoke-custom-hex" className="sr-only">
                        Choose custom shade color
                      </label>
                      <input
                        id="bespoke-custom-hex"
                        type="color"
                        value={customHex}
                        onChange={(e) => setCustomHex(e.target.value)}
                        className="w-10 h-10 rounded border border-[#D4AF37] cursor-pointer bg-transparent"
                      />
                      <span className="text-xs uppercase tracking-widest text-[#E2D9C8] tabular-nums">
                        {customHex}
                      </span>
                    </div>
                    <div className="w-full">
                      <label htmlFor="bespoke-pantone-name" className="sr-only">
                        Pantone code or shade name
                      </label>
                      <input
                        id="bespoke-pantone-name"
                        type="text"
                        value={customPantoneName}
                        onChange={(e) => setCustomPantoneName(e.target.value)}
                        placeholder="e.g. Pantone 19-1664 True Red or Tea Rose..."
                        className="w-full bg-[#24201D] border border-[#E2D9C8]/35 rounded-sm px-3 py-2 text-base sm:text-xs text-[#FAFAF9] placeholder-[#B8AFA2]/70 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </fieldset>

            {/* Step 5: Craft Technique & Density */}
            <fieldset className="space-y-2.5 border-t border-[#E2D9C8]/10 pt-6">
              <legend className="text-[11px] uppercase tracking-[0.22em] text-[#F3E5AB] font-semibold">
                Step 5 of 6 • Needlework Density
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {crafts.map((c) => {
                  const active = craftType === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCraftType(c.name)}
                      className={`atelier-press p-3.5 rounded-sm border text-left text-xs ${
                        active
                          ? 'border-[#D4AF37] bg-[#1C1917] text-[#FAFAF9] ring-1 ring-[#D4AF37]'
                          : 'border-[#E2D9C8]/20 bg-[#1C1917]/60 text-[#E2D9C8] hover:border-[#D4AF37]/45'
                      }`}
                    >
                      <span className="font-medium text-xs text-[#FAFAF9] block">{c.name}</span>
                      <span className="text-[11px] text-[#B8AFA2] mt-1 block tabular-nums">
                        {c.extra > 0
                          ? `+${formatPrice(c.extra)} heavy jaal`
                          : 'Included in base commission'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 6: Sizing & Tailoring Mode */}
            <fieldset className="space-y-3 border-t border-[#E2D9C8]/10 pt-6">
              <legend className="text-[11px] uppercase tracking-[0.22em] text-[#F3E5AB] font-semibold">
                Step 6 of 6 • Sizing &amp; Tailoring
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'unstitched', label: 'Unstitched Set' },
                  { id: 'standard', label: 'Standard Stitched' },
                  { id: 'bespoke', label: 'Custom Measurements' },
                ].map((s) => {
                  const active = sizingMode === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSizingMode(s.id as any)}
                      className={`atelier-press py-2.5 px-3 min-h-[42px] text-center rounded-sm border text-xs uppercase tracking-wider ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3E5AB] font-semibold'
                          : 'border-[#E2D9C8]/20 bg-[#1C1917]/60 text-[#E2D9C8] hover:border-[#D4AF37]/45'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>

              {sizingMode === 'standard' && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {standardSizes.map((size) => {
                    const active = standardSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setStandardSize(size)}
                        className={`atelier-press px-3.5 py-2 min-h-[40px] rounded-sm border text-xs tabular-nums ${
                          active
                            ? 'border-[#D4AF37] bg-[#D4AF37] text-[#1C1917] font-semibold'
                            : 'border-[#E2D9C8]/30 bg-[#1C1917] text-[#E2D9C8] hover:border-[#D4AF37]/60'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              )}

              {sizingMode === 'bespoke' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {[
                    { key: 'bust', label: 'Bust (in)', placeholder: '38' },
                    { key: 'waist', label: 'Waist (in)', placeholder: '32' },
                    { key: 'hips', label: 'Hips (in)', placeholder: '42' },
                    { key: 'length', label: 'Length (in)', placeholder: '48' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label
                        htmlFor={`bespoke-${field.key}`}
                        className="text-[11px] uppercase tracking-wider text-[#E2D9C8] block mb-1"
                      >
                        {field.label}
                      </label>
                      <input
                        id={`bespoke-${field.key}`}
                        type="text"
                        inputMode="decimal"
                        placeholder={field.placeholder}
                        value={measurements[field.key as keyof typeof measurements]}
                        onChange={(e) =>
                          setMeasurements({
                            ...measurements,
                            [field.key]: e.target.value,
                          })
                        }
                        className="w-full bg-[#1C1917] border border-[#E2D9C8]/35 rounded-sm px-3 py-2 text-base sm:text-xs text-[#FAFAF9] placeholder-[#B8AFA2]/60 focus:outline-none focus:border-[#D4AF37] tabular-nums"
                      />
                    </div>
                  ))}
                </div>
              )}
            </fieldset>
          </div>

          {/* Right Column: Live Summary Card & Diaspora Currency Estimator */}
          <div className="lg:col-span-5 bg-[#24201D] border border-[#D4AF37]/40 p-6 sm:p-8 rounded-sm shadow-luxury-lg space-y-6 lg:sticky lg:top-24">
            {/* Live Swatch Tile */}
            <div
              className="relative aspect-[16/9] w-full rounded-sm overflow-hidden border border-[#D4AF37]/30 flex flex-col justify-between p-5 transition-colors duration-300"
              style={{ backgroundColor: activeColorwayHex }}
            >
              <div
                className={`absolute inset-0 pointer-events-none ${
                  isLightSwatch ? 'bg-black/10' : 'bg-black/35'
                }`}
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="bg-[#1C1917]/90 text-[#F3E5AB] text-[10px] font-semibold uppercase tracking-[0.2em] px-2.5 py-1 border border-[#D4AF37]/40">
                  Live Dye Swatch
                </span>
                <CraftMonogram
                  className={`w-5 h-5 ${isLightSwatch ? 'text-[#1C1917]' : 'text-[#F3E5AB]'}`}
                />
              </div>

              <div
                className={`relative z-10 space-y-0.5 ${
                  isLightSwatch ? 'text-[#1C1917]' : 'text-[#FAFAF9]'
                }`}
              >
                <span className="text-[11px] uppercase tracking-wider font-semibold block">
                  {occasion} • {activeColorwayName}
                </span>
                <p className="font-serif text-lg sm:text-xl font-normal leading-snug">
                  {currentSilhouette.name}
                </p>
                <p className="text-xs opacity-90">
                  {fabric} • {craftType}
                </p>
              </div>
            </div>

            {/* Specification Summary */}
            <dl className="space-y-2.5 border-t border-[#E2D9C8]/15 pt-4 text-xs">
              <div className="flex justify-between gap-4">
                <dt className="text-[#B8AFA2]">Classification</dt>
                <dd className="text-[#FAFAF9] font-medium text-right">
                  {garmentType === 'dress' ? 'Full Ensemble' : 'Heirloom Dupatta'}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#B8AFA2]">Foundation Fabric</dt>
                <dd className="text-[#FAFAF9] font-medium text-right">{fabric}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#B8AFA2]">Dyeing Colorway</dt>
                <dd className="text-[#F3E5AB] font-medium text-right">{activeColorwayName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#B8AFA2]">Sizing Mode</dt>
                <dd className="text-[#FAFAF9] font-medium text-right">
                  {sizingMode === 'unstitched'
                    ? 'Unstitched Set'
                    : sizingMode === 'standard'
                    ? `Standard (${standardSize})`
                    : 'Custom Measurements'}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#B8AFA2]">Artisan Lead Time</dt>
                <dd className="text-[#FAFAF9] font-medium text-right tabular-nums">
                  {currentSilhouette.time}
                </dd>
              </div>
            </dl>

            {/* Commission Estimate + Diaspora Currency Switcher & Conversion Hints */}
            <div className="border-t border-[#D4AF37]/30 pt-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-wider text-[#B8AFA2]">
                  Estimated Commission
                </span>
                <div
                  role="group"
                  aria-label="Preview commission currency"
                  className="inline-flex rounded-sm bg-[#1C1917] p-0.5 border border-[#D4AF37]/25"
                >
                  {availableCurrencies.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      aria-pressed={currency === c.code}
                      onClick={() => setCurrency(c.code as CurrencyCode)}
                      className={`px-2 py-0.5 text-[10px] uppercase rounded-sm tabular-nums ${
                        currency === c.code
                          ? 'bg-[#D4AF37] text-[#1C1917] font-semibold'
                          : 'text-[#B8AFA2] hover:text-[#FAFAF9]'
                      }`}
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="tabular-nums">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={`${currency}-${totalPrice}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                    className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAFAF9] block"
                  >
                    {formatPrice(totalPrice)}
                  </motion.span>
                </AnimatePresence>

                <span className="text-xs text-[#B8AFA2] mt-1 block">
                  {currency === 'PKR'
                    ? `Diaspora guide: ≈ ${formatPrice(totalPrice, 'GBP')} · ${formatPrice(
                        totalPrice,
                        'USD'
                      )} · ${formatPrice(totalPrice, 'AED')}`
                    : `Base studio price: PKR ${totalPrice.toLocaleString()}`}
                </span>
              </div>
            </div>

            {/* Scannable Trust Assurances Right Above CTA */}
            <ul className="space-y-2 text-xs text-[#E2D9C8] bg-[#1C1917] p-3.5 rounded-sm border border-[#E2D9C8]/15">
              <li className="flex items-center gap-2">
                <Palette className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" aria-hidden="true" />
                <span>Complimentary physical Pantone dye strike-offs shared on WhatsApp</span>
              </li>
              <li className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" aria-hidden="true" />
                <span>Insured 5–7 day DHL Express / FedEx to UK, USA, UAE &amp; Pakistan</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" aria-hidden="true" />
                <span>Flexible 50% bridal commission deposit or local Pakistan bank/wallet</span>
              </li>
            </ul>

            {/* One-Tap Pre-Filled WhatsApp Handoff */}
            <button
              type="button"
              onClick={handleLaunchWhatsApp}
              className="atelier-press w-full py-4 min-h-[50px] bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] font-semibold text-xs uppercase tracking-[0.18em] rounded-sm shadow-gold-subtle flex items-center justify-center gap-2"
            >
              <WhatsAppHairlineIcon className="w-4 h-4 text-[#1C1917]" />
              <span>Send Bespoke Spec to WhatsApp</span>
            </button>

            <p className="text-[11px] text-center text-[#B8AFA2] leading-relaxed">
              Opens a pre-filled brief with Master Concierge <strong>{WHATSAPP_DISPLAY}</strong>—no obligation until swatches are approved.
            </p>
          </div>
        </div>

        {/* Persistent Mobile Sticky Summary Dock (Eliminates Blind Mobile Scrolling) */}
        <div className="sticky bottom-4 z-30 lg:hidden bg-[#141210]/95 backdrop-blur-md border border-[#D4AF37]/50 rounded-sm p-3.5 shadow-2xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-8 h-8 rounded-full border border-[#FAFAF9]/40 flex-shrink-0"
              style={{ backgroundColor: activeColorwayHex }}
              aria-hidden="true"
            />
            <div className="min-w-0 tabular-nums">
              <span className="font-serif text-base font-semibold text-[#FAFAF9] block leading-tight">
                {formatPrice(totalPrice)}
              </span>
              <span className="text-[10px] text-[#E2D9C8] truncate block">
                {currency === 'PKR'
                  ? `≈ ${formatPrice(totalPrice, 'GBP')} · ${formatPrice(totalPrice, 'USD')}`
                  : `PKR ${totalPrice.toLocaleString()}`}{' '}
                • {activeColorwayName}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLaunchWhatsApp}
            className="atelier-press px-4 py-2.5 min-h-[42px] bg-[#D4AF37] text-[#1C1917] text-[11px] font-semibold uppercase tracking-wider rounded-sm flex items-center gap-1.5 flex-shrink-0"
          >
            <WhatsAppHairlineIcon className="w-3.5 h-3.5 text-[#1C1917]" />
            <span>Send Spec</span>
          </button>
        </div>
      </div>
    </section>
  );
}
