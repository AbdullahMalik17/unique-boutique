'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { Product } from '@/data/products';
import { useCurrency } from '@/contexts/CurrencyContext';
import {
  CraftMonogram,
  WhatsAppHairlineIcon,
  BespokeTapeIcon,
  HandmadeCertificateIcon,
} from '@/components/AtelierIcons';
import {
  ATELIER_BLUR_DATA_URL,
  SITE_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_PHONE,
} from '@/lib/site';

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

const STANDARD_MODAL_SIZES = [
  'XS (Chest 34")',
  'S (Chest 36")',
  'M (Chest 38")',
  'L (Chest 42")',
];

export function WhatsAppOrderModal({ isOpen, onClose, product }: WhatsAppOrderModalProps) {
  const { formatPrice } = useCurrency();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [selectedOccasion, setSelectedOccasion] = useState('Bridal Barat');
  const [selectedSwatch, setSelectedSwatch] = useState(SWATCH_PALETTES[0].name);
  const [customColorName, setCustomColorName] = useState('');
  const [sizingMode, setSizingMode] = useState<'unstitched' | 'standard' | 'bespoke'>('unstitched');
  const [standardSize, setStandardSize] = useState(STANDARD_MODAL_SIZES[2]);
  const [measurements, setMeasurements] = useState({
    bust: '',
    waist: '',
    hips: '',
    shirtLength: '',
    trouserLength: '',
    shoulders: '',
  });
  const [eventDate, setEventDate] = useState('');
  const [destinationCountry, setDestinationCountry] = useState('United Kingdom (DHL Express)');
  const [customNotes, setCustomNotes] = useState('');

  useEffect(() => {
    if (product?.occasion) {
      setSelectedOccasion(product.occasion.split(',')[0].trim());
    }
  }, [product]);

  // Sync React isOpen prop with native <dialog>.showModal() / .close()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Coordinate light-dismiss fallback where <dialog closedby="any"> is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleMeasurementChange = (field: string, val: string) => {
    setMeasurements((prev) => ({ ...prev, [field]: val }));
  };

  const handleGenerateAndOpen = () => {
    const productName = product ? product.name : 'Bespoke Atelier Creation';
    const productSKU = product ? product.designNumber || product.id : 'CUSTOM-REQUEST';
    const priceFormatted = product ? formatPrice(product.price) : 'To be quoted';
    const fabric = product ? product.fabric : 'Pure 80g Chiffon / Tissue Silk';
    const craft = product
      ? product.workType || product.category.toUpperCase()
      : 'Mukesh / Gota / Karahi';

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
      product?.images?.[0] ? `*Reference Image:* ${SITE_URL}${product.images[0]}` : null,
      '----------------------------------------',
      `*Occasion:* ${selectedOccasion}`,
      `*Colorway / Dye:* ${chosenColor}`,
      `*Sizing Specification:*\n${sizingSummary}`,
      eventDate ? `*Target Ceremony Date:* ${eventDate}` : null,
      `*Destination Country:* ${destinationCountry}`,
      customNotes.trim() ? `*Special Artisan Request:* ${customNotes.trim()}` : null,
      '----------------------------------------',
      'Assalam-o-Alaikum! Please connect me with the Master Craftsman to confirm dispatch timelines, physical Pantone dye strike-offs, and measurements.',
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      {...({ closedby: 'any' } as any)}
      aria-labelledby="whatsapp-modal-title"
      className="m-auto max-w-3xl w-[calc(100%-1.5rem)] max-h-[90dvh] bg-[#FAFAF9] text-[#1C1917] border border-[#D4AF37]/50 shadow-2xl rounded-sm p-0 overflow-hidden open:flex open:flex-col"
    >
      {/* Modal Header */}
      <div className="p-4 sm:p-5 border-b border-[#E2D9C8] flex items-center justify-between bg-white flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 border border-[#E2D9C8] flex items-center justify-center text-gold-editorial bg-[#FAFAF9] rounded-sm">
            <CraftMonogram className="w-5 h-5" />
          </div>
          <div>
            <h1
              id="whatsapp-modal-title"
              className="font-serif text-lg sm:text-xl text-[#1C1917] font-normal leading-none"
            >
              WhatsApp Master Concierge Brief
            </h1>
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-editorial mt-1">
              Bahawalpur Master Tailor • {WHATSAPP_DISPLAY}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="min-w-[40px] min-h-[40px] flex items-center justify-center text-muted-editorial hover:text-[#1C1917] transition-colors rounded-sm"
          aria-label="Close consultation brief"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-6 text-xs text-[#1C1917]">
        {product && (
          <div className="flex items-center gap-4 p-3.5 bg-white border border-[#E2D9C8] rounded-sm">
            <div className="relative w-16 h-20 flex-shrink-0 bg-[#F4EFEA] overflow-hidden rounded-sm outline outline-1 -outline-offset-1 outline-black/10">
              {product.images && product.images[0] ? (
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  placeholder="blur"
                  blurDataURL={ATELIER_BLUR_DATA_URL}
                  className="object-cover"
                  sizes="64px"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gold-editorial">
                  <CraftMonogram className="w-6 h-6" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] uppercase tracking-widest text-gold-editorial font-semibold block">
                {product.designNumber || 'Atelier Piece'} • {product.category.toUpperCase()}
              </span>
              <h2 className="font-serif text-base text-[#1C1917] font-medium leading-snug line-clamp-1">
                {product.name}
              </h2>
              <div className="flex items-center gap-2.5 mt-1 text-xs text-muted-editorial tabular-nums">
                <span>{product.fabric}</span>
                <span aria-hidden="true">•</span>
                <span className="font-semibold text-[#1C1917]">{formatPrice(product.price)}</span>
              </div>
            </div>
          </div>
        )}

        {/* 1. Occasion */}
        <fieldset className="space-y-2">
          <legend className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1917]">
            1. Ceremony / Occasion
          </legend>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              'Bridal Barat',
              'Walima Reception',
              'Mehndi & Mayun',
              'Festive Eid',
              'Diaspora Gala / Formal',
              'Heirloom Trousseau',
            ].map((occ) => {
              const active = selectedOccasion === occ;
              return (
                <button
                  key={occ}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedOccasion(occ)}
                  className={`atelier-press p-2.5 min-h-[40px] rounded-sm border text-left text-xs ${
                    active
                      ? 'border-[#1C1917] bg-[#1C1917] text-[#FAFAF9] font-medium'
                      : 'border-[#E2D9C8] bg-white text-[#1C1917] hover:border-gold-editorial/60'
                  }`}
                >
                  {occ}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 2. Bespoke Dyeing */}
        <fieldset className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <legend className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1917]">
              2. Dyeing Swatch &amp; Pantone Palette
            </legend>
            <span className="text-[11px] text-gold-editorial font-medium">
              Physical strike-offs shared on WhatsApp
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {SWATCH_PALETTES.map((swatch) => {
              const active = selectedSwatch === swatch.name;
              return (
                <button
                  key={swatch.name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedSwatch(swatch.name)}
                  className={`atelier-press p-2 min-h-[40px] border rounded-sm flex items-center gap-2 ${
                    active
                      ? 'border-gold-editorial bg-white font-semibold ring-1 ring-gold-editorial'
                      : 'border-[#E2D9C8] bg-white hover:border-gold-editorial/50'
                  }`}
                >
                  {swatch.hex !== 'custom' ? (
                    <span
                      className="w-4 h-4 rounded-full border border-black/15 flex-shrink-0"
                      style={{ backgroundColor: swatch.hex }}
                    />
                  ) : (
                    <span className="w-4 h-4 rounded-full border border-dashed border-gold-editorial flex items-center justify-center text-[10px] text-gold-editorial">
                      +
                    </span>
                  )}
                  <span className="text-[11px] text-[#1C1917] truncate">{swatch.name}</span>
                </button>
              );
            })}
          </div>

          {selectedSwatch === 'Custom Pantone Shade' && (
            <div className="pt-1">
              <label htmlFor="modal-custom-pantone" className="sr-only">
                Custom Pantone code or shade description
              </label>
              <input
                id="modal-custom-pantone"
                type="text"
                value={customColorName}
                onChange={(e) => setCustomColorName(e.target.value)}
                placeholder="Enter Pantone code or shade (e.g., Pantone 19-1664 or Deep Rust)..."
                className="w-full p-2.5 bg-white border border-[#E2D9C8] rounded-sm text-base sm:text-xs focus:border-gold-editorial focus:outline-none"
              />
            </div>
          )}
        </fieldset>

        {/* 3. Sizing */}
        <fieldset className="space-y-3">
          <div className="flex items-center justify-between">
            <legend className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1917]">
              3. Sizing &amp; Tailoring
            </legend>
            <div className="flex items-center gap-1 text-[11px] text-muted-editorial">
              <BespokeTapeIcon className="w-3.5 h-3.5 text-gold-editorial" />
              <span>Guided on WhatsApp</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#E2D9C8] rounded-sm overflow-hidden">
            {[
              { id: 'unstitched', label: 'Unstitched 3-Pc Set' },
              { id: 'standard', label: 'Standard Stitched' },
              { id: 'bespoke', label: 'Bespoke Measurements' },
            ].map((mode) => {
              const active = sizingMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSizingMode(mode.id as any)}
                  className={`py-2.5 min-h-[40px] text-center text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#1C1917] text-[#FAFAF9]'
                      : 'bg-white text-[#1C1917] hover:bg-[#F4EFEA]'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          {sizingMode === 'standard' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {STANDARD_MODAL_SIZES.map((sz) => {
                const active = standardSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStandardSize(sz)}
                    className={`atelier-press p-2 min-h-[40px] border rounded-sm text-center text-xs tabular-nums ${
                      active
                        ? 'border-gold-editorial bg-[#FAF8F5] font-semibold text-[#1C1917]'
                        : 'border-[#E2D9C8] bg-white text-muted-editorial'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          )}

          {sizingMode === 'bespoke' && (
            <div className="p-3.5 bg-white border border-[#E2D9C8] rounded-sm space-y-3">
              <p className="text-[11px] text-muted-editorial">
                Optional measurements in inches—our master tailor verifies every measurement on WhatsApp:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { key: 'bust', label: 'Bust (in)', placeholder: '38' },
                  { key: 'waist', label: 'Waist (in)', placeholder: '32' },
                  { key: 'hips', label: 'Hips (in)', placeholder: '42' },
                  { key: 'shirtLength', label: 'Shirt Length', placeholder: '45' },
                  { key: 'trouserLength', label: 'Trouser Length', placeholder: '39' },
                  { key: 'shoulders', label: 'Shoulders', placeholder: '14.5' },
                ].map((m) => (
                  <div key={m.key}>
                    <label
                      htmlFor={`modal-m-${m.key}`}
                      className="text-[10px] uppercase tracking-wider text-muted-editorial block mb-1"
                    >
                      {m.label}
                    </label>
                    <input
                      id={`modal-m-${m.key}`}
                      type="text"
                      inputMode="decimal"
                      placeholder={m.placeholder}
                      value={measurements[m.key as keyof typeof measurements]}
                      onChange={(e) => handleMeasurementChange(m.key, e.target.value)}
                      className="w-full p-2 border border-[#E2D9C8] rounded-sm text-base sm:text-xs focus:border-gold-editorial focus:outline-none tabular-nums"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </fieldset>

        {/* 4. Ceremony Date & Destination */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="modal-ceremony-date"
              className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1917] block mb-1"
            >
              Target Ceremony Date
            </label>
            <input
              id="modal-ceremony-date"
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full p-2.5 bg-white border border-[#E2D9C8] rounded-sm text-base sm:text-xs focus:border-gold-editorial focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="modal-destination-country"
              className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1917] block mb-1"
            >
              Delivery Destination
            </label>
            <select
              id="modal-destination-country"
              value={destinationCountry}
              onChange={(e) => setDestinationCountry(e.target.value)}
              className="w-full p-2.5 bg-white border border-[#E2D9C8] rounded-sm text-base sm:text-xs focus:border-gold-editorial focus:outline-none"
            >
              <option value="Pakistan (Domestic)">Pakistan (Nationwide Delivery)</option>
              <option value="United Kingdom (DHL Express)">United Kingdom (5–7 Day DHL Express)</option>
              <option value="United States (DHL Express)">United States (5–7 Day DHL Express)</option>
              <option value="United Arab Emirates (DHL Express)">United Arab Emirates (5–7 Day DHL)</option>
              <option value="Canada (DHL Express)">Canada (5–7 Day DHL Express)</option>
              <option value="Saudi Arabia (DHL Express)">Saudi Arabia (5–7 Day DHL Express)</option>
              <option value="Other Overseas">Other International Destination</option>
            </select>
          </div>
        </div>

        {/* 5. Custom Notes */}
        <div>
          <label
            htmlFor="modal-artisan-notes"
            className="text-[11px] uppercase tracking-wider font-semibold text-[#1C1917] block mb-1"
          >
            Notes for the Master Artisan
          </label>
          <textarea
            id="modal-artisan-notes"
            rows={2}
            value={customNotes}
            onChange={(e) => setCustomNotes(e.target.value)}
            placeholder="Dupatta drape preference, neckline depth, lining requests, or ceremony timeline..."
            className="w-full p-2.5 bg-white border border-[#E2D9C8] rounded-sm text-base sm:text-xs focus:border-gold-editorial focus:outline-none"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 sm:p-5 border-t border-[#E2D9C8] bg-white flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0">
        <div className="flex items-center gap-2 text-xs text-muted-editorial">
          <HandmadeCertificateIcon className="w-4 h-4 text-gold-editorial flex-shrink-0" />
          <span>Insured 5–7 Day DHL Global • Physical Dye Strike-Offs</span>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={onClose}
            className="atelier-press px-4 py-3 min-h-[44px] border border-[#E2D9C8] text-[#1C1917] text-xs uppercase tracking-wider hover:bg-[#F4EFEA] rounded-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleGenerateAndOpen}
            className="atelier-press flex-1 sm:flex-initial px-6 py-3 min-h-[44px] bg-[#1C1917] hover:bg-[#D4AF37] hover:text-[#1C1917] text-[#FAFAF9] text-xs font-semibold uppercase tracking-[0.16em] rounded-sm flex items-center justify-center gap-2"
          >
            <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37]" />
            <span>Open in WhatsApp</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}
