'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { useCurrency } from '@/contexts/CurrencyContext';
import {
  CraftMonogram,
  WhatsAppHairlineIcon,
  BespokeTapeIcon,
  ArchitecturalDivider,
  GoldBurstIcon,
} from '@/components/AtelierIcons';

export function BespokeConfigurator() {
  const { formatPrice, currency } = useCurrency();

  // Step 1: Occasion
  const [occasion, setOccasion] = useState('Bridal Barat');
  const occasions = ['Bridal Barat', 'Walima Reception', 'Mehndi & Mayun', 'Festive Eid', 'Formal Gala'];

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
  const [silhouette, setSilhouette] = useState(activeSilhouettes[0].name);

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
  const [customHex, setCustomHex] = useState('#9C27B0');

  // Step 5: Craft Embellishment Density
  const crafts = [
    { name: 'Mukesh Dana Starlight + Gota Borders', extra: 0 },
    { name: 'Full Heavy Mukesh Constellation Jaal', extra: 8000 },
    { name: 'Royal Durbar Gota Patti Applique', extra: 4000 },
    { name: 'Dimensional Karahi & Zardozi Bullion', extra: 12000 },
  ];
  const [craftType, setCraftType] = useState(crafts[0].name);

  // Step 6: Sizing Mode
  const [sizingMode, setSizingMode] = useState<'unstitched' | 'standard' | 'bespoke'>('unstitched');
  const [standardSize, setStandardSize] = useState('M (Medium)');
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

  const handleLaunchWhatsApp = () => {
    const phone = '923230723602';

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
      'Assalam-o-Alaikum! I have configured this bespoke piece on your Digital Atelier and would like to review fabric swatches, color dyeing strike-offs, and master tailor measurements with your studio.',
    ].join('\n');

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="bespoke-configurator" className="py-24 bg-[#1C1917] text-[#FAFAF9] relative overflow-hidden border-y border-[#D4AF37]/30">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#D4AF37]/40 rounded-full bg-[#1C1917]/80 text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
            <BespokeTapeIcon className="w-3.5 h-3.5" />
            <span>Interactive Bespoke Dyeing & Sizing Studio</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif text-[#FAFAF9] font-normal tracking-tight">
            Design Your Heirloom Atelier Piece
          </h2>

          <p className="text-sm sm:text-base text-[#E2D9C8]/80 font-sans font-light leading-relaxed">
            Select your garment type, ceremony occasion, hand-dyed swatch or custom Pantone shade, and imperial craft density. Generate an instant VIP consultation directly to our Bahawalpur master craftsmen.
          </p>

          <ArchitecturalDivider className="my-4" />
        </div>

        {/* Configurator 2-Column Studio Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Controls */}
          <div className="lg:col-span-7 bg-[#24201D] p-6 sm:p-8 rounded-sm border border-[#D4AF37]/30 shadow-2xl space-y-7">
            {/* Step 1: Occasion Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold block">
                  1. Select Ceremony Occasion
                </span>
                <span className="text-[10px] text-[#E2D9C8]/70">Selected: <strong className="text-[#D4AF37]">{occasion}</strong></span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {occasions.map((occ) => (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => setOccasion(occ)}
                    className={`py-2 px-3 rounded-sm border text-xs text-center transition-all ${
                      occasion === occ
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3E5AB] font-semibold'
                        : 'border-[#E2D9C8]/20 bg-[#1C1917]/40 text-[#E2D9C8] hover:border-[#D4AF37]/40'
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Garment Category & Silhouette */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold block">
                  2. Garment Classification & Silhouette
                </span>
                <div className="inline-flex p-0.5 bg-[#1C1917] border border-[#D4AF37]/30 rounded-sm text-[10px]">
                  <button
                    type="button"
                    onClick={() => {
                      setGarmentType('dress');
                      setSilhouette(dressSilhouettes[0].name);
                    }}
                    className={`px-2.5 py-1 uppercase tracking-wider rounded-sm transition-all ${
                      garmentType === 'dress'
                        ? 'bg-[#D4AF37] text-[#1C1917] font-bold'
                        : 'text-[#E2D9C8]/80 hover:text-[#FAFAF9]'
                    }`}
                  >
                    Full Dress Ensemble
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGarmentType('dupatta');
                      setSilhouette(dupattaSilhouettes[0].name);
                    }}
                    className={`px-2.5 py-1 uppercase tracking-wider rounded-sm transition-all ${
                      garmentType === 'dupatta'
                        ? 'bg-[#D4AF37] text-[#1C1917] font-bold'
                        : 'text-[#E2D9C8]/80 hover:text-[#FAFAF9]'
                    }`}
                  >
                    Heirloom Dupatta
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeSilhouettes.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => setSilhouette(s.name)}
                    className={`p-3 rounded-sm border text-left text-xs transition-all ${
                      currentSilhouette.name === s.name
                        ? 'border-[#D4AF37] bg-[#1C1917] text-[#FAFAF9] ring-1 ring-[#D4AF37]'
                        : 'border-[#E2D9C8]/20 bg-[#1C1917]/40 text-[#E2D9C8] hover:border-[#D4AF37]/40'
                    }`}
                  >
                    <div className="font-serif font-medium text-sm text-[#FAFAF9]">{s.name}</div>
                    <div className="flex items-center justify-between text-[10px] text-[#78746E] mt-1">
                      <span>{s.time} handcraft</span>
                      <span className="text-[#D4AF37] font-semibold">{formatPrice(s.price)}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Base Fabric Selection */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold block">
                3. Foundation Fabric Selection
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {fabrics.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFabric(f)}
                    className={`p-2.5 rounded-sm border text-center text-[11px] transition-all ${
                      fabric === f
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3E5AB] font-semibold'
                        : 'border-[#E2D9C8]/20 bg-[#1C1917]/40 text-[#E2D9C8] hover:border-[#D4AF37]/40'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Swatch Shade & Custom Pantone */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                  4. Bespoke Dyeing Swatch & Pantone Shade
                </span>
                <span className="text-[10px] text-[#E2D9C8] font-medium">
                  Selected: <strong className="text-[#D4AF37]">{activeColorwayName}</strong>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {presetSwatches.map((swatch) => (
                  <button
                    key={swatch.name}
                    type="button"
                    onClick={() => {
                      setIsCustomPantone(false);
                      setSelectedSwatch(swatch);
                    }}
                    title={swatch.name}
                    className={`w-9 h-9 rounded-full border-2 transition-all transform flex items-center justify-center ${
                      !isCustomPantone && selectedSwatch.name === swatch.name
                        ? 'scale-110 border-[#D4AF37] shadow-gold-subtle ring-2 ring-[#D4AF37]/40'
                        : 'border-[#FAFAF9]/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  >
                    {!isCustomPantone && selectedSwatch.name === swatch.name && (
                      <Check
                        className={`w-4 h-4 ${
                          swatch.hex === '#FAFAF9' || swatch.hex === '#FAF8F5'
                            ? 'text-black'
                            : 'text-white'
                        }`}
                      />
                    )}
                  </button>
                ))}

                {/* Custom Pantone Button */}
                <button
                  type="button"
                  onClick={() => setIsCustomPantone(true)}
                  className={`px-3 py-1.5 rounded-full border text-[10px] uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                    isCustomPantone
                      ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#F3E5AB] font-bold ring-1 ring-[#D4AF37]'
                      : 'border-[#E2D9C8]/30 text-[#E2D9C8] hover:border-[#D4AF37]/50'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/40 inline-block"
                    style={{ backgroundColor: customHex }}
                  />
                  <span>Custom Pantone</span>
                </button>
              </div>

              {/* Custom Pantone Input Drawer */}
              {isCustomPantone && (
                <div className="mt-3 p-3 bg-[#1C1917] border border-[#D4AF37]/40 rounded-sm flex flex-col sm:flex-row items-center gap-3">
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <input
                      type="color"
                      value={customHex}
                      onChange={(e) => setCustomHex(e.target.value)}
                      className="w-8 h-8 rounded border border-[#D4AF37] cursor-pointer bg-transparent"
                      title="Select Colorway"
                    />
                    <span className="text-[10px] uppercase tracking-widest text-[#E2D9C8] font-mono">
                      {customHex}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={customPantoneName}
                    onChange={(e) => setCustomPantoneName(e.target.value)}
                    placeholder="e.g. Pantone 19-1664 True Red / Desert Sand..."
                    className="w-full bg-[#24201D] border border-[#E2D9C8]/40 rounded-sm px-3 py-1.5 text-xs text-[#FAFAF9] placeholder-[#78746E] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              )}
            </div>

            {/* Step 5: Craft Technique & Embellishment Density */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold block">
                5. Craft Technique & Embellishment Density
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {crafts.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setCraftType(c.name)}
                    className={`p-3 rounded-sm border text-left text-xs transition-all ${
                      craftType === c.name
                        ? 'border-[#D4AF37] bg-[#1C1917] text-[#FAFAF9] ring-1 ring-[#D4AF37]'
                        : 'border-[#E2D9C8]/20 bg-[#1C1917]/40 text-[#E2D9C8] hover:border-[#D4AF37]/40'
                    }`}
                  >
                    <div className="font-medium text-xs text-[#FAFAF9]">{c.name}</div>
                    <div className="text-[10px] text-[#78746E] mt-0.5">
                      {c.extra > 0 ? `+${formatPrice(c.extra)} for heavy jaal` : 'Included in base atelier price'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 6: Sizing & Measurement Specification */}
            <div className="space-y-2.5">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold block">
                6. Sizing & Tailoring Mode
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'unstitched', label: 'Unstitched Fabric' },
                  { id: 'standard', label: 'Standard Stitched' },
                  { id: 'bespoke', label: 'Custom Measurements' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSizingMode(s.id as any)}
                    className={`py-2 px-2 text-center rounded-sm border text-[11px] uppercase tracking-wider transition-all ${
                      sizingMode === s.id
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3E5AB] font-semibold'
                        : 'border-[#E2D9C8]/20 bg-[#1C1917]/40 text-[#E2D9C8] hover:border-[#D4AF37]/40'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {sizingMode === 'standard' && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {['XS (34")', 'S (36")', 'M (38")', 'L (40")', 'XL (44")'].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setStandardSize(size)}
                      className={`px-3 py-1.5 rounded-sm border text-xs transition-all ${
                        standardSize === size
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-[#1C1917] font-bold'
                          : 'border-[#E2D9C8]/30 bg-[#1C1917] text-[#E2D9C8] hover:border-[#D4AF37]/50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              )}

              {sizingMode === 'bespoke' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  <div>
                    <label className="text-[9px] uppercase tracking-wider text-[#E2D9C8]/70 block mb-1">
                      Bust (inches)
                    </label>
                    <input
                      type="text"
                      placeholder='e.g. 38"'
                      value={measurements.bust}
                      onChange={(e) => setMeasurements({ ...measurements, bust: e.target.value })}
                      className="w-full bg-[#1C1917] border border-[#E2D9C8]/30 rounded-sm px-2.5 py-1 text-xs text-[#FAFAF9] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-wider text-[#E2D9C8]/70 block mb-1">
                      Waist (inches)
                    </label>
                    <input
                      type="text"
                      placeholder='e.g. 32"'
                      value={measurements.waist}
                      onChange={(e) => setMeasurements({ ...measurements, waist: e.target.value })}
                      className="w-full bg-[#1C1917] border border-[#E2D9C8]/30 rounded-sm px-2.5 py-1 text-xs text-[#FAFAF9] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-wider text-[#E2D9C8]/70 block mb-1">
                      Hips (inches)
                    </label>
                    <input
                      type="text"
                      placeholder='e.g. 42"'
                      value={measurements.hips}
                      onChange={(e) => setMeasurements({ ...measurements, hips: e.target.value })}
                      className="w-full bg-[#1C1917] border border-[#E2D9C8]/30 rounded-sm px-2.5 py-1 text-xs text-[#FAFAF9] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase tracking-wider text-[#E2D9C8]/70 block mb-1">
                      Length (inches)
                    </label>
                    <input
                      type="text"
                      placeholder='e.g. 48"'
                      value={measurements.length}
                      onChange={(e) => setMeasurements({ ...measurements, length: e.target.value })}
                      className="w-full bg-[#1C1917] border border-[#E2D9C8]/30 rounded-sm px-2.5 py-1 text-xs text-[#FAFAF9] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Live Atelier Preview & 1-Click WhatsApp Trigger */}
          <div className="lg:col-span-5 bg-[#1C1917] border border-[#D4AF37]/40 p-6 sm:p-8 rounded-sm shadow-2xl space-y-6 lg:sticky lg:top-24">
            {/* Live Swatch Preview Tile */}
            <div
              className="relative aspect-[16/10] w-full rounded-sm overflow-hidden border border-[#D4AF37]/30 shadow-inner flex flex-col justify-between p-5 transition-colors duration-500"
              style={{ backgroundColor: activeColorwayHex }}
            >
              {/* Overlay shading for readability */}
              <div className="absolute inset-0 bg-black/30 pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="bg-[#1C1917]/90 text-[#D4AF37] text-[9px] font-bold uppercase tracking-[0.25em] px-2.5 py-1 border border-[#D4AF37]/40 backdrop-blur-md">
                  Live Swatch Studio
                </span>
                <CraftMonogram className="w-5 h-5 text-[#D4AF37]" />
              </div>

              <div className="relative z-10 space-y-1 text-[#FAFAF9]">
                <span className="text-[10px] uppercase tracking-wider text-[#F3E5AB] font-semibold block">
                  {occasion} • {activeColorwayName}
                </span>
                <p className="font-serif text-lg sm:text-xl font-normal drop-shadow-md">
                  {currentSilhouette.name}
                </p>
                <p className="text-[11px] text-[#FAFAF9]/85 drop-shadow-sm">
                  {fabric} • {craftType}
                </p>
              </div>
            </div>

            {/* Spec Summary Table */}
            <div className="space-y-2 border-t border-[#D4AF37]/20 pt-4 text-xs">
              <div className="flex justify-between text-[#E2D9C8]/70">
                <span>Occasion</span>
                <span className="text-[#FAFAF9] font-medium text-right">{occasion}</span>
              </div>
              <div className="flex justify-between text-[#E2D9C8]/70">
                <span>Classification</span>
                <span className="text-[#FAFAF9] font-medium text-right">
                  {garmentType === 'dress' ? 'Full Ensemble' : 'Heirloom Dupatta'}
                </span>
              </div>
              <div className="flex justify-between text-[#E2D9C8]/70">
                <span>Silhouette</span>
                <span className="text-[#FAFAF9] font-medium text-right">{currentSilhouette.name}</span>
              </div>
              <div className="flex justify-between text-[#E2D9C8]/70">
                <span>Foundation Fabric</span>
                <span className="text-[#FAFAF9] font-medium text-right">{fabric}</span>
              </div>
              <div className="flex justify-between text-[#E2D9C8]/70">
                <span>Dyeing Colorway</span>
                <span className="text-[#D4AF37] font-medium text-right">{activeColorwayName}</span>
              </div>
              <div className="flex justify-between text-[#E2D9C8]/70">
                <span>Sizing Mode</span>
                <span className="text-[#FAFAF9] font-medium text-right uppercase text-[10px]">
                  {sizingMode === 'unstitched'
                    ? 'Unstitched'
                    : sizingMode === 'standard'
                    ? `Standard (${standardSize})`
                    : 'Bespoke Custom'}
                </span>
              </div>
              <div className="flex justify-between text-[#E2D9C8]/70">
                <span>Handcraft Time</span>
                <span className="text-[#FAFAF9] font-medium text-right">{currentSilhouette.time}</span>
              </div>
            </div>

            {/* Price & Guarantee */}
            <div className="border-t border-[#D4AF37]/30 pt-4 flex items-baseline justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#78746E] block">
                  Estimated Commission
                </span>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#FAFAF9]">
                  {formatPrice(totalPrice)}
                </span>
                {currency !== 'PKR' && (
                  <span className="text-[10px] text-[#78746E] block">
                    PKR {totalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-[#D4AF37] uppercase tracking-widest text-right">
                Bespoke Atelier Finish
              </span>
            </div>

            {/* 1-Click WhatsApp Direct Consultation Button */}
            <button
              type="button"
              onClick={handleLaunchWhatsApp}
              className="w-full py-4 bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] font-bold text-xs uppercase tracking-[0.2em] rounded-sm transition-all shadow-gold-subtle flex items-center justify-center gap-2"
            >
              <WhatsAppHairlineIcon className="w-4 h-4 text-[#1C1917]" />
              <span>Send Configuration via WhatsApp</span>
            </button>

            <p className="text-[10px] text-center text-[#78746E] leading-relaxed">
              Routes directly to <strong>+92 323 0723602</strong> with your chosen occasion, silhouette, fabric, Pantone shade, and measurements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
