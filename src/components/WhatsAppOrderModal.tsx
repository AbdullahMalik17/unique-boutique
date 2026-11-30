'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { Product } from '@/data/products';
import { useCurrency } from '@/contexts/CurrencyContext';
import { SITE_URL } from '@/lib/site';
import {
  CraftMonogram,
  WhatsAppHairlineIcon,
  BespokeTapeIcon,
  HandmadeCertificateIcon,
} from '@/components/AtelierIcons';

interface WhatsAppOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
}

const SWATCH_PALETTES = [
  { name: 'Imperial Gold & Champagne', hex: '#D4AF37' },
  { name: 'Royal Crimson Velvet', hex: '#800020' },
  { name: 'Durbar Emerald Green', hex: '#0B4619' },
  { name: 'Dusty Rose & Blush', hex: '#C48B9F' },
  { name: 'Terracotta Desert Rust', hex: '#B7410E' },
  { name: 'Obsidian Charcoal', hex: '#1C1917' },
  { name: 'Alabaster Ivory Pure', hex: '#FAFAF9' },
  { name: 'Custom Pantone Shade', hex: 'custom' },
];

export function WhatsAppOrderModal({ isOpen, onClose, product }: WhatsAppOrderModalProps) {
  const { formatPrice } = useCurrency();
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const [selectedOccasion, setSelectedOccasion] = useState('Bridal Barat');
  const [selectedSwatch, setSelectedSwatch] = useState(SWATCH_PALETTES[0].name);
  const [customColorName, setCustomColorName] = useState('');
  const [sizingMode, setSizingMode] = useState<'unstitched' | 'standard' | 'bespoke'>('unstitched');
  const [standardSize, setStandardSize] = useState('M (Chest 38")');
  const [measurements, setMeasurements] = useState({
    bust: '',
    waist: '',
    hips: '',
    shirtLength: '',
    trouserLength: '',
    shoulders: '',
  });
  const [eventDate, setEventDate] = useState('');
  const [destinationCountry, setDestinationCountry] = useState('Pakistan');
  const [customNotes, setCustomNotes] = useState('');

  // Reset or initialize when modal opens with a new product
  useEffect(() => {
    if (product) {
      if (product.occasion) setSelectedOccasion(product.occasion.split(',')[0].trim());
    }
  }, [product]);

  const handleMeasurementChange = (field: string, val: string) => {
    setMeasurements((prev) => ({ ...prev, [field]: val }));
  };

  const handleGenerateAndOpen = () => {
    const phone = '923230723602';

    const productName = product ? product.name : 'Bespoke Atelier Creation';
    const productSKU = product ? product.designNumber || product.id : 'CUSTOM-REQUEST';
    const priceFormatted = product ? formatPrice(product.price) : 'To be quoted';
    const fabric = product ? product.fabric : 'Pure 80g Chiffon / Tissue Silk';
    const craft = product ? product.workType || product.category.toUpperCase() : 'Mukesh / Gota / Karahi';

    const chosenColor =
      selectedSwatch === 'Custom Pantone Shade' && customColorName.trim()
        ? `Custom Pantone: ${customColorName.trim()}`
        : selectedSwatch;

    let sizingSummary = '';
    if (sizingMode === 'unstitched') {
      sizingSummary = 'Unstitched 3-Piece Fabric (Fabric + Dupatta + Borders)';
    } else if (sizingMode === 'standard') {
      sizingSummary = `Standard Stitched: ${standardSize}`;
    } else {
      sizingSummary = `Bespoke Custom Measurements:\n   • Bust: ${measurements.bust || 'N/A'}" | Waist: ${measurements.waist || 'N/A'}"\n   • Hips: ${measurements.hips || 'N/A'}" | Shoulders: ${measurements.shoulders || 'N/A'}"\n   • Shirt Length: ${measurements.shirtLength || 'N/A'}" | Trouser Length: ${measurements.trouserLength || 'N/A'}"`;
    }

    const lines = [
      '*VIP ATELIER BESPOKE CONSULTATION*',
      'Unique Boutique Bahawalpur Digital Atelier',
      '----------------------------------------',
      `*Piece:* ${productName}`,
      `*SKU / Design:* ${productSKU}`,
      `*Base Fabric:* ${fabric}`,
      `*Craft Technique:* ${craft}`,
      `*Listed Price:* ${priceFormatted} ${product ? `(PKR ${product.price.toLocaleString()})` : ''}`,
      product?.images?.[0]
        ? `*Reference Image:* ${SITE_URL}${product.images[0]}`
        : null,
      '----------------------------------------',
      `*Occasion:* ${selectedOccasion}`,
      `*Colorway / Dye:* ${chosenColor}`,
      `*Sizing Specification:*\n${sizingSummary}`,
      eventDate ? `*Target Ceremony Date:* ${eventDate}` : null,
      `*Destination Country:* ${destinationCountry}`,
      customNotes.trim() ? `*Special Artisan Request:* ${customNotes.trim()}` : null,
      '----------------------------------------',
      'Assalam-o-Alaikum! Please connect me with the Master Craftsman to confirm dispatch timelines and review my custom order.',
    ].filter(Boolean);

    const message = lines.join('\n');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank');
    onClose();
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      {isOpen && (
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#1C1917]/80 backdrop-blur-md" />
          <Dialog.Content
            onOpenAutoFocus={() => {
              returnFocusRef.current =
                document.activeElement instanceof HTMLElement ? document.activeElement : null;
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              returnFocusRef.current?.focus();
            }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain p-4 outline-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
              className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-sm border border-[#D4AF37]/50 bg-[#FAFAF9] shadow-2xl"
            >
        {/* Modal Top Bar */}
        <div className="p-5 border-b border-[#E2D9C8] flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border border-[#D4AF37]/50 flex items-center justify-center text-gold-editorial bg-[#FAFAF9]">
              <CraftMonogram className="w-5 h-5" />
            </div>
            <div>
              <Dialog.Title className="font-serif text-lg sm:text-xl text-[#1C1917] font-normal leading-none">
                1-Click VIP WhatsApp Consultation
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#6B6660]">
                Direct Line to Bahawalpur Master Needleworker • +92 323 0723602
              </Dialog.Description>
            </div>
          </div>
          <Dialog.Close asChild>
            <button
              type="button"
              onClick={onClose}
              className="min-h-11 min-w-11 text-[#6B6660] hover:text-[#1C1917] transition-colors"
              aria-label="Close consultation"
            >
              <X className="mx-auto h-5 w-5" aria-hidden="true" />
            </button>
          </Dialog.Close>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-[#1C1917]">
          {/* Product Summary Card (if product provided) */}
          {product && (
            <div className="flex items-center gap-4 p-3.5 bg-white border border-[#E2D9C8] rounded-sm shadow-sm">
              <div className="relative w-16 h-20 flex-shrink-0 bg-[#F4EFEA] overflow-hidden rounded-sm">
                {product.images && product.images[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gold-editorial">
                    <CraftMonogram className="w-6 h-6" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <span className="text-[9px] uppercase tracking-widest text-gold-editorial font-semibold block">
                  {product.designNumber || 'Bespoke Atelier SKU'} • {product.category.toUpperCase()}
                </span>
                <h4 className="font-serif text-base text-[#1C1917] font-medium leading-snug">
                  {product.name}
                </h4>
                <div className="flex items-center gap-3 mt-1 text-[11px] text-muted-on-light">
                  <span>{product.fabric}</span>
                  <span>•</span>
                  <span className="font-bold text-[#1C1917]">
                    {formatPrice(product.price)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Section 1: Occasion Selection */}
          <div className="space-y-2">
            <label className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1917] block">
              1. Select Your Ceremony / Event Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                'Bridal Barat',
                'Walima Reception',
                'Mehndi & Mayun',
                'Festive Eid',
                'Diaspora Gala / Formal',
                'Heirloom Trousseau',
              ].map((occ) => (
                <button
                  key={occ}
                  type="button"
                  onClick={() => setSelectedOccasion(occ)}
                  aria-pressed={selectedOccasion === occ}
                  className={`min-h-11 rounded-sm border p-2.5 text-left text-[11px] transition-[color,background-color,border-color] duration-150 ${
                    selectedOccasion === occ
                      ? 'border-[#D4AF37] bg-[#1C1917] text-[#FAFAF9] font-medium'
                      : 'border-[#E2D9C8] bg-white text-[#1C1917] hover:border-[#D4AF37]/50'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Bespoke Dyeing & Pantone Swatch Selection */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1917]">
                2. Bespoke Dyeing & Colorway Palette
              </label>
              <span className="text-[10px] font-medium text-gold-editorial">
                Custom shade requests welcome
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SWATCH_PALETTES.map((swatch) => (
                <button
                  key={swatch.name}
                  type="button"
                  onClick={() => setSelectedSwatch(swatch.name)}
                  aria-pressed={selectedSwatch === swatch.name}
                  className={`min-h-11 rounded-sm border p-2 transition-[background-color,border-color,box-shadow] duration-150 flex items-center gap-2 ${
                    selectedSwatch === swatch.name
                      ? 'border-[#D4AF37] bg-[#FAFAF9] font-semibold ring-1 ring-[#D4AF37]'
                      : 'border-[#E2D9C8] bg-white hover:border-[#D4AF37]/40'
                  }`}
                >
                  {swatch.hex !== 'custom' ? (
                    <span
                      className="w-4 h-4 rounded-full border border-black/10 flex-shrink-0"
                      style={{ backgroundColor: swatch.hex }}
                    />
                  ) : (
                    <span className="w-4 h-4 rounded-full border border-dashed border-[#D4AF37] flex items-center justify-center text-[8px] text-gold-editorial">
                      *
                    </span>
                  )}
                  <span className="text-[10px] text-[#1C1917] truncate">{swatch.name}</span>
                </button>
              ))}
            </div>

            {selectedSwatch === 'Custom Pantone Shade' && (
              <div className="pt-1">
                <input
                  type="text"
                  value={customColorName}
                  onChange={(e) => setCustomColorName(e.target.value)}
                  placeholder="Enter Pantone code or description (e.g., Deep Rust Terracotta or Pantone 19-1664)..."
                  aria-label="Custom Pantone shade or color name"
                  className="w-full rounded-sm border border-[#E2D9C8] bg-white p-2.5 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914] sm:text-xs"
                />
              </div>
            )}
          </div>

          {/* Section 3: Sizing & Tailor Guidance */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1917]">
                3. Sizing & Tailoring Mode
              </label>
              <div className="flex items-center gap-1 text-[10px] text-[#6B6660]">
                <BespokeTapeIcon className="w-3.5 h-3.5 text-gold-editorial" />
                <span>Master Tailor Guidance</span>
              </div>
            </div>

            <div className="flex border border-[#E2D9C8] rounded-sm overflow-hidden">
              <button
                type="button"
                onClick={() => setSizingMode('unstitched')}
                aria-pressed={sizingMode === 'unstitched'}
                className={`min-h-11 flex-1 py-2 text-center text-xs font-medium transition-colors ${
                  sizingMode === 'unstitched'
                    ? 'bg-[#1C1917] text-[#FAFAF9]'
                    : 'bg-white text-[#1C1917] hover:bg-[#F4EFEA]'
                }`}
              >
                Unstitched Fabric Set
              </button>
              <button
                type="button"
                onClick={() => setSizingMode('standard')}
                aria-pressed={sizingMode === 'standard'}
                className={`min-h-11 flex-1 py-2 text-center text-xs font-medium transition-colors ${
                  sizingMode === 'standard'
                    ? 'bg-[#1C1917] text-[#FAFAF9]'
                    : 'bg-white text-[#1C1917] hover:bg-[#F4EFEA]'
                }`}
              >
                Standard Stitched (S/M/L)
              </button>
              <button
                type="button"
                onClick={() => setSizingMode('bespoke')}
                aria-pressed={sizingMode === 'bespoke'}
                className={`min-h-11 flex-1 py-2 text-center text-xs font-medium transition-colors ${
                  sizingMode === 'bespoke'
                    ? 'bg-[#1C1917] text-[#FAFAF9]'
                    : 'bg-white text-[#1C1917] hover:bg-[#F4EFEA]'
                }`}
              >
                Bespoke Bridal Measurements
              </button>
            </div>

            {/* Standard Size Buttons */}
            {sizingMode === 'standard' && (
              <div className="grid grid-cols-4 gap-2 pt-1">
                {['XS (Chest 34")', 'S (Chest 36")', 'M (Chest 38")', 'L (Chest 42")'].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setStandardSize(sz)}
                    aria-pressed={standardSize === sz}
                    className={`min-h-11 rounded-sm border p-2 text-center text-[10px] ${
                      standardSize === sz
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 font-bold text-[#1C1917]'
                        : 'border-[#E2D9C8] bg-white text-muted-on-light'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            )}

            {/* Bespoke Measurement Inputs */}
            {sizingMode === 'bespoke' && (
              <div className="p-3 bg-white border border-[#E2D9C8] rounded-sm space-y-3">
                <p className="text-[10px] text-muted-on-light">
                  Provide measurements in inches (all optional—our master tailor will verify on WhatsApp):
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div>
                    <label htmlFor="order-bust" className="mb-0.5 block text-[9px] uppercase tracking-wider text-[#6B6660]">
                      Bust (inches)
                    </label>
                    <input
                      id="order-bust"
                      name="bust"
                      type="text"
                      inputMode="decimal"
                      placeholder="e.g. 38"
                      value={measurements.bust}
                      onChange={(e) => handleMeasurementChange('bust', e.target.value)}
                      className="w-full rounded-sm border border-[#E2D9C8] p-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914] sm:text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="order-waist" className="mb-0.5 block text-[9px] uppercase tracking-wider text-[#6B6660]">
                      Waist (inches)
                    </label>
                    <input
                      id="order-waist"
                      name="waist"
                      type="text"
                      inputMode="decimal"
                      placeholder="e.g. 32"
                      value={measurements.waist}
                      onChange={(e) => handleMeasurementChange('waist', e.target.value)}
                      className="w-full rounded-sm border border-[#E2D9C8] p-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914] sm:text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="order-hips" className="mb-0.5 block text-[9px] uppercase tracking-wider text-[#6B6660]">
                      Hips (inches)
                    </label>
                    <input
                      id="order-hips"
                      name="hips"
                      type="text"
                      inputMode="decimal"
                      placeholder="e.g. 42"
                      value={measurements.hips}
                      onChange={(e) => handleMeasurementChange('hips', e.target.value)}
                      className="w-full rounded-sm border border-[#E2D9C8] p-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914] sm:text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="order-shirt-length" className="mb-0.5 block text-[9px] uppercase tracking-wider text-[#6B6660]">
                      Shirt Length
                    </label>
                    <input
                      id="order-shirt-length"
                      name="shirtLength"
                      type="text"
                      inputMode="decimal"
                      placeholder="e.g. 45"
                      value={measurements.shirtLength}
                      onChange={(e) => handleMeasurementChange('shirtLength', e.target.value)}
                      className="w-full rounded-sm border border-[#E2D9C8] p-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914] sm:text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="order-trouser-length" className="mb-0.5 block text-[9px] uppercase tracking-wider text-[#6B6660]">
                      Trouser Length
                    </label>
                    <input
                      id="order-trouser-length"
                      name="trouserLength"
                      type="text"
                      inputMode="decimal"
                      placeholder="e.g. 39"
                      value={measurements.trouserLength}
                      onChange={(e) => handleMeasurementChange('trouserLength', e.target.value)}
                      className="w-full rounded-sm border border-[#E2D9C8] p-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914] sm:text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="order-shoulders" className="mb-0.5 block text-[9px] uppercase tracking-wider text-[#6B6660]">
                      Shoulders
                    </label>
                    <input
                      id="order-shoulders"
                      name="shoulders"
                      type="text"
                      inputMode="decimal"
                      placeholder="e.g. 14.5"
                      value={measurements.shoulders}
                      onChange={(e) => handleMeasurementChange('shoulders', e.target.value)}
                      className="w-full rounded-sm border border-[#E2D9C8] p-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914] sm:text-xs"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 4: Ceremony Date & Destination */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="order-event-date" className="mb-1 block text-[11px] uppercase tracking-wider font-semibold text-[#1C1917]">
                Target Ceremony Date
              </label>
              <input
                id="order-event-date"
                name="eventDate"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full rounded-sm border border-[#E2D9C8] bg-white p-2.5 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914] sm:text-xs"
              />
            </div>
            <div>
              <label htmlFor="order-destination" className="mb-1 block text-[11px] uppercase tracking-wider font-semibold text-[#1C1917]">
                Delivery Destination
              </label>
              <select
                id="order-destination"
                name="destinationCountry"
                value={destinationCountry}
                onChange={(e) => setDestinationCountry(e.target.value)}
                className="w-full rounded-sm border border-[#E2D9C8] bg-white p-2.5 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914] sm:text-xs"
              >
                <option value="Pakistan (Domestic)">Pakistan (Domestic Delivery)</option>
                <option value="United Kingdom (DHL Express)">United Kingdom (DHL Express)</option>
                <option value="United States (DHL Express)">United States (DHL Express)</option>
                <option value="United Arab Emirates (DHL Express)">United Arab Emirates (DHL)</option>
                <option value="Canada (DHL Express)">Canada (DHL Express)</option>
                <option value="Saudi Arabia (DHL Express)">Saudi Arabia (DHL Express)</option>
                <option value="Other Overseas">Other Overseas Destination</option>
              </select>
            </div>
          </div>

          {/* Section 5: Custom Notes */}
          <div>
            <label htmlFor="order-custom-notes" className="mb-1 block text-[11px] uppercase tracking-wider font-semibold text-[#1C1917]">
              Additional Notes for the Master Artisan
            </label>
            <textarea
              id="order-custom-notes"
              name="customNotes"
              rows={2}
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="Any specific dupatta drape preference, neckline depth, lining requests, or rush timelines..."
              className="w-full rounded-sm border border-[#E2D9C8] bg-white p-2.5 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914] sm:text-xs"
            />
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="p-5 border-t border-[#E2D9C8] bg-white flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#6B6660]">
            <HandmadeCertificateIcon className="w-4 h-4 text-gold-editorial" />
            <span>Pre-fills SKU, colorway, and sizing directly into WhatsApp</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Dialog.Close asChild>
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 border border-[#E2D9C8] px-4 py-3 text-xs uppercase tracking-wider text-[#1C1917] transition-colors hover:bg-[#F4EFEA]"
              >
                Cancel
              </button>
            </Dialog.Close>
            <button
              type="button"
              onClick={handleGenerateAndOpen}
              className="min-h-11 flex-1 rounded-sm bg-[#1C1917] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#FAFAF9] shadow-md transition-[background-color,color] duration-150 hover:bg-[#D4AF37] hover:text-[#1C1917] sm:flex-initial flex items-center justify-center gap-2"
            >
              <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37]" />
              <span>Launch VIP Consultation</span>
            </button>
          </div>
        </div>
            </motion.div>
          </Dialog.Content>
        </Dialog.Portal>
      )}
    </Dialog.Root>
  );
}
