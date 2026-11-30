'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import { Product } from '@/data/products';
import { ShoppingBag, Heart, Check, X } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useCurrency } from '@/contexts/CurrencyContext';
import { useToast } from '@/components/ui/Toast';
import { SITE_URL } from '@/lib/site';
import {
  CraftMonogram,
  WhatsAppHairlineIcon,
  InspectZoomIcon,
  GoldBurstIcon,
} from '@/components/AtelierIcons';

interface ProductCardLuxuryProps {
  product: Product;
  onOpenWhatsAppModal?: (product: Product) => void;
}

export function ProductCardLuxury({ product, onOpenWhatsAppModal }: ProductCardLuxuryProps) {
  const { addToCart } = useCart();
  const { formatPrice, currency } = useCurrency();
  const { showToast } = useToast();

  const [isAdded, setIsAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMacroZoomOpen, setIsMacroZoomOpen] = useState(false);

  // Images for model drape vs macro detail toggle
  const primaryImage = product.images && product.images.length > 0 ? product.images[0] : null;
  // If a second image exists in product.images, use it; otherwise fallback to next image in products or the same
  const secondaryImage =
    product.images && product.images.length > 1
      ? product.images[1]
      : primaryImage;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    showToast('Piece Added to Bag', `${product.name} is now reserved in your atelier bag.`);
    setTimeout(() => setIsAdded(false), 2200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    showToast(
      isWishlisted ? 'Removed from Atelier Wishlist' : 'Saved to Atelier Wishlist',
      `${product.name} has been ${isWishlisted ? 'removed from' : 'saved to'} your bespoke wishlist.`
    );
  };

  const handleWhatsAppInquiry = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (onOpenWhatsAppModal) {
      onOpenWhatsAppModal(product);
      return;
    }

    const phone = '923230723602';
    const imageRef = primaryImage ? `\n*Reference Image:* ${SITE_URL}${primaryImage}` : '';
    const message = `*VIP BESPOKE ATELIER INQUIRY*\nUnique Boutique Bahawalpur\n--------------------------------\n*Piece:* ${product.name}\n*SKU / Design:* ${product.designNumber || product.id}\n*Fabric:* ${product.fabric}\n*Craft:* ${product.workType || product.category.toUpperCase()}\n*Price:* ${formatPrice(product.price)} (PKR ${product.price.toLocaleString()})${imageRef}\n--------------------------------\nAssalam-o-Alaikum! I would like to inquire about availability, custom color dyeing, and size measurements for this piece.`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <Dialog.Root open={isMacroZoomOpen} onOpenChange={setIsMacroZoomOpen}>
      <>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
        className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#E2D9C8]/70 bg-[#FAFAF9] shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-[#D4AF37]/60 hover:shadow-luxury"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex-1 flex flex-col">
          {/* 3:4 Luxury Fashion Editorial Image Frame */}
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4EFEA]">
            <Link
              href={`/product/${product.id}`}
              className="absolute inset-0 z-0 block cursor-pointer"
              aria-label={`View ${product.name}`}
            >
              {primaryImage ? (
                <>
                  {/* Primary Drape Image */}
                  <Image
                    src={primaryImage}
                    alt={product.name}
                    fill
                    className={`object-cover transition-[transform,opacity] duration-700 ease-out ${
                      isHovered && secondaryImage && secondaryImage !== primaryImage
                        ? 'opacity-0 scale-105'
                        : 'opacity-100 group-hover:scale-105'
                    }`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  {/* Secondary Macro / Detail Image on Hover */}
                  {secondaryImage && secondaryImage !== primaryImage && (
                    <Image
                      src={secondaryImage}
                      alt={`${product.name} - Macro Needlework Detail`}
                      fill
                      className={`object-cover transition-[transform,opacity] duration-700 ease-out ${
                        isHovered ? 'opacity-100 scale-105' : 'opacity-0'
                      }`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  )}
                </>
              ) : (
                <div className="absolute inset-0 bg-[#F4EFEA] flex items-center justify-center">
                  <CraftMonogram className="w-12 h-12 text-gold-editorial" />
                </div>
              )}
            </Link>

            {/* Subtle Metallic Corner Accent */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#D4AF37]/40 pointer-events-none z-10" />

            {/* Top Floating Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
              {product.featured && (
                <span className="bg-[#1C1917]/90 text-[#F3E5AB] text-[9px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded-sm border border-[#D4AF37]/40 backdrop-blur-md">
                  Royal Heirloom
                </span>
              )}
              <span className="bg-[#FAFAF9]/90 text-[#1C1917] text-[9px] font-medium uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-sm border border-[#E2D9C8] backdrop-blur-md">
                {product.dispatchTime ? `Dispatch: ${product.dispatchTime}` : 'Made-to-Order'}
              </span>
            </div>

            {/* Top Right Floating Actions: Wishlist & Macro Texture Inspect */}
            <div className="absolute top-3 right-3 flex flex-col gap-2 z-20">
              {/* Wishlist Button */}
              <button
                type="button"
                onClick={handleWishlist}
                className={`min-h-11 min-w-11 rounded-full backdrop-blur-md shadow-sm transition-[background-color,color] duration-200 ${
                  isWishlisted
                    ? 'bg-[#D4AF37] text-[#1C1917]'
                    : 'bg-[#FAFAF9]/85 text-[#1C1917] hover:bg-[#D4AF37] hover:text-[#1C1917]'
                }`}
                aria-label="Save to Wishlist"
              >
                <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>

              {/* Macro Texture Inspect Trigger */}
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  className="min-h-11 min-w-11 rounded-full border border-[#D4AF37]/30 bg-[#1C1917]/80 text-[#F3E5AB] shadow-sm backdrop-blur-md transition-[background-color,color] duration-200 hover:bg-[#1C1917]"
                  title="Inspect Mukesh & Gota Needlework Texture"
                  aria-label="Inspect Macro Texture"
                >
                  <InspectZoomIcon className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </Dialog.Trigger>
            </div>

            {/* Out of Stock Notice */}
            {!product.inStock && (
              <div className="absolute inset-0 bg-[#1C1917]/70 backdrop-blur-[2px] flex items-center justify-center z-20 pointer-events-none">
                <span className="bg-[#FAFAF9] text-[#1C1917] text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2 border border-[#D4AF37]">
                  Archived / By Consultation
                </span>
              </div>
            )}

            {/* Quick Action Overlay on Hover */}
            {product.inStock && (
              <div className="absolute inset-x-3 bottom-3 z-20 flex translate-y-0 gap-2 opacity-100 transition-[opacity,transform] duration-200 focus-within:opacity-100 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                {/* Instant Bag Add */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`min-h-11 flex-1 rounded-sm px-3 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] shadow-lg transition-[background-color,color] duration-200 flex items-center justify-center gap-1.5 ${
                    isAdded
                      ? 'bg-[#0B4619] text-[#FAFAF9]'
                      : 'bg-[#1C1917] hover:bg-[#2C2724] text-[#FAFAF9] border border-[#D4AF37]/40'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#D4AF37]" /> Bagged
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37]" /> Add to Bag
                    </>
                  )}
                </button>

                {/* 1-Click WhatsApp Direct */}
                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="min-h-11 rounded-sm border border-[#D4AF37] bg-[#FAFAF9] px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C1917] shadow-lg transition-[background-color,color] duration-200 hover:bg-[#D4AF37] flex items-center justify-center gap-1"
                  title="Customize on WhatsApp"
                  aria-label="Customize on WhatsApp"
                >
                  <WhatsAppHairlineIcon className="w-3.5 h-3.5 text-gold-editorial group-hover/btn:text-[#1C1917]" />
                  <span className="hidden xl:inline">VIP Inquiry</span>
                </button>
              </div>
            )}
          </div>

          {/* Product Editorial Details */}
          <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-[#FAFAF9]">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-muted-on-light">
                <span>{product.fabric} • {product.category}</span>
                {product.designNumber && (
                  <span className="text-gold-editorial font-semibold">{product.designNumber}</span>
                )}
              </div>

              <Link href={`/product/${product.id}`} className="block group/title">
                <h3 className="font-serif text-base text-[#1C1917] group-hover/title:text-gold-editorial transition-colors line-clamp-1 font-normal tracking-wide">
                  {product.name}
                </h3>
              </Link>

              {product.workType && (
                <p                 className="text-[11px] text-[#6B6660] line-clamp-1 italic font-serif">
                  {product.workType}
                </p>
              )}
            </div>

            {/* Price Row with Multi-Currency & WhatsApp Trigger */}
            <div className="pt-2 border-t border-[#E2D9C8]/70 flex items-center justify-between">
              <div>
                <span className="font-serif text-base font-bold text-[#1C1917] block leading-none tabular-nums">
                  {formatPrice(product.price)}
                </span>
                {currency !== 'PKR' && (
                  <span className="text-[9px] uppercase tracking-wider text-[#6B6660] tabular-nums">
                    PKR {product.price.toLocaleString()}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleWhatsAppInquiry}
                className="min-h-11 text-[10px] uppercase tracking-[0.16em] text-gold-editorial hover:text-[#1C1917] font-semibold transition-colors flex items-center gap-1"
              >
                <span>Customize</span>
                <span className="text-xs">→</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Macro Texture Inspection Modal */}
      {isMacroZoomOpen && (
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#1C1917]/85 backdrop-blur-md" />
          <Dialog.Content className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain p-4 outline-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
              className="relative max-w-2xl w-full bg-[#FAFAF9] border border-[#D4AF37]/50 shadow-2xl rounded-sm overflow-hidden"
            >
              {/* Header */}
              <div className="p-4 sm:p-5 border-b border-[#E2D9C8] flex items-center justify-between bg-white">
                <div className="flex items-center gap-2">
                  <InspectZoomIcon className="w-5 h-5 text-gold-editorial" />
                  <div>
                    <Dialog.Title className="font-serif text-lg text-[#1C1917] font-normal">
                      Macro Craft Inspection
                    </Dialog.Title>
                    <Dialog.Description className="text-[10px] uppercase tracking-wider text-[#6B6660]">
                      Bahawalpur Master Needlework Detail
                    </Dialog.Description>
                  </div>
                </div>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close macro craft inspection"
                    className="min-h-11 min-w-11 text-[#6B6660] transition-colors hover:text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914]"
                  >
                    <X className="mx-auto h-5 w-5" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>

              {/* Macro Image View with Loupe Overlay */}
              <div className="relative aspect-[4/3] w-full bg-[#1C1917] overflow-hidden">
                {primaryImage ? (
                  <Image
                    src={primaryImage}
                    alt={`${product.name} - Macro Inspection`}
                    fill
                    className="object-cover scale-150 transition-transform duration-1000 hover:scale-[1.8] cursor-crosshair"
                    sizes="(max-width: 768px) 100vw, 672px"
                  />
                ) : null}

                {/* Craft Callout Annotations */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#1C1917]/80 backdrop-blur-md border border-[#D4AF37]/40 p-3 rounded-sm text-[#FAFAF9] text-xs">
                  <div className="flex items-center gap-2 text-[#D4AF37] font-semibold text-[10px] uppercase tracking-widest mb-1">
                    <GoldBurstIcon className="w-3 h-3" />
                    <span>Inspection Notes: {product.workType || product.category}</span>
                  </div>
                  <p className="text-[11px] text-[#E2D9C8]/90 leading-relaxed font-sans">
                    {product.description} Handcrafted on {product.fabric} in {product.madeIn || 'Bahawalpur'}.
                  </p>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="p-4 sm:p-5 bg-white border-t border-[#E2D9C8] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <span className="font-serif text-base font-bold text-[#1C1917]">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-[10px] text-[#6B6660] block">
                    Bespoke Dyeing & Measurement Included
                  </span>
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={(e) => {
                      setIsMacroZoomOpen(false);
                      handleAddToCart(e);
                    }}
                    className="min-h-11 flex-1 rounded-sm bg-[#1C1917] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FAFAF9] transition-[background-color,color] hover:bg-[#2C2724] sm:flex-initial"
                  >
                    Add to Bag
                  </button>
                  <button
                    onClick={(e) => {
                      setIsMacroZoomOpen(false);
                      handleWhatsAppInquiry(e);
                    }}
                    className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-sm border border-[#D4AF37] bg-[#FAFAF9] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#1C1917] transition-[background-color,color] hover:bg-[#D4AF37]/10 sm:flex-initial"
                  >
                    <WhatsAppHairlineIcon className="w-4 h-4 text-gold-editorial" />
                    WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </Dialog.Content>
        </Dialog.Portal>
      )}
      </>
    </Dialog.Root>
  );
}
