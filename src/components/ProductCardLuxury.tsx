'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import { ShoppingBag, Heart, Check, X } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useCurrency } from '@/contexts/CurrencyContext';
import { useToast } from '@/components/ui/Toast';
import {
  CraftMonogram,
  WhatsAppHairlineIcon,
  InspectZoomIcon,
} from '@/components/AtelierIcons';
import { ATELIER_BLUR_DATA_URL, SITE_URL, WHATSAPP_PHONE } from '@/lib/site';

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
  const dialogRef = useRef<HTMLDialogElement>(null);

  const primaryImage = product.images && product.images.length > 0 ? product.images[0] : null;
  const secondaryImage =
    product.images && product.images.length > 1 ? product.images[1] : primaryImage;

  // Light-dismiss coordinate fallback for browsers lacking <dialog closedby="any">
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

  const openMacroModal = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dialogRef.current?.showModal();
  };

  const closeMacroModal = () => {
    dialogRef.current?.close();
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    showToast('Piece Added to Bag', `${product.name} is now reserved in your atelier bag.`);
    setTimeout(() => setIsAdded(false), 2000);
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

    const imageRef = primaryImage ? `\n*Reference Image:* ${SITE_URL}${primaryImage}` : '';
    const message = `*VIP BESPOKE ATELIER INQUIRY*\nUnique Boutique Bahawalpur\n--------------------------------\n*Piece:* ${product.name}\n*SKU / Design:* ${product.designNumber || product.id}\n*Fabric:* ${product.fabric}\n*Craft:* ${product.workType || product.category.toUpperCase()}\n*Price:* ${formatPrice(product.price)} (PKR ${product.price.toLocaleString()})${imageRef}\n--------------------------------\nAssalam-o-Alaikum! I would like to inquire about availability, custom color dyeing, and size measurements for this piece.`;

    window.open(
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <article className="group flex flex-col h-full bg-white border border-[#E2D9C8] [@media(hover:hover)]:hover:border-gold-editorial/70 transition-[border-color,box-shadow] duration-300 ease-atelier rounded-sm overflow-hidden shadow-sm [@media(hover:hover)]:hover:shadow-luxury">
        <div className="flex-1 flex flex-col">
          {/* 3:4 Editorial Garment Portrait Frame */}
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4EFEA] outline outline-1 -outline-offset-1 outline-black/10">
            <Link
              href={`/product/${product.id}`}
              className="absolute inset-0 z-0 block"
              aria-label={`Inspect ${product.name}`}
            >
              {primaryImage ? (
                <>
                  <Image
                    src={primaryImage}
                    alt={`${product.name} — ${product.workType || product.category} on ${product.fabric}`}
                    fill
                    placeholder="blur"
                    blurDataURL={ATELIER_BLUR_DATA_URL}
                    className={`object-cover transition-[transform,opacity] duration-500 ease-atelier ${
                      secondaryImage && secondaryImage !== primaryImage
                        ? '[@media(hover:hover)]:group-hover:opacity-0 [@media(hover:hover)]:group-hover:scale-[1.03]'
                        : '[@media(hover:hover)]:group-hover:scale-[1.03]'
                    }`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />

                  {secondaryImage && secondaryImage !== primaryImage && (
                    <Image
                      src={secondaryImage}
                      alt={`${product.name} — Macro Needlework Detail`}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL={ATELIER_BLUR_DATA_URL}
                      className="object-cover opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:scale-[1.03] transition-[transform,opacity] duration-500 ease-atelier"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  )}
                </>
              ) : (
                <div className="absolute inset-0 bg-[#F4EFEA] flex items-center justify-center">
                  <CraftMonogram className="w-12 h-12 text-gold-editorial/50" />
                </div>
              )}
            </Link>

            {/* Quiet Dispatch Note */}
            <div className="absolute top-3 left-3 z-10 pointer-events-none">
              <span className="bg-[#FAFAF9]/92 text-[#1C1917] text-[10px] font-medium uppercase tracking-[0.14em] px-2.5 py-1 rounded-sm border border-[#E2D9C8]">
                {product.dispatchTime ? `Lead: ${product.dispatchTime}` : 'Made-to-Order'}
              </span>
            </div>

            {/* Top Right Actions (Accessible 38x38px targets) */}
            <div className="absolute top-2.5 right-2.5 flex flex-col gap-2 z-20">
              <button
                type="button"
                onClick={handleWishlist}
                aria-pressed={isWishlisted}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 shadow-sm border ${
                  isWishlisted
                    ? 'bg-[#1C1917] text-[#F3E5AB] border-[#D4AF37]'
                    : 'bg-[#FAFAF9]/92 text-[#1C1917] border-[#E2D9C8] hover:border-gold-editorial'
                }`}
                aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={openMacroModal}
                className="w-9 h-9 rounded-full flex items-center justify-center bg-[#1C1917]/88 text-[#F3E5AB] hover:bg-[#1C1917] transition-colors shadow-sm border border-[#D4AF37]/40"
                title="Inspect needlework detail"
                aria-label={`Inspect macro embroidery texture of ${product.name}`}
              >
                <InspectZoomIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Out of Stock Overlay */}
            {!product.inStock && (
              <div className="absolute inset-0 bg-[#1C1917]/70 backdrop-blur-[2px] flex items-center justify-center z-20 pointer-events-none">
                <span className="bg-[#FAFAF9] text-[#1C1917] text-[10px] font-semibold uppercase tracking-[0.22em] px-4 py-2 border border-[#D4AF37]">
                  Archived • By Consultation
                </span>
              </div>
            )}

            {/* Desktop Hover Quick-Action Bar (hover-capable devices only) */}
            {product.inStock && (
              <div className="hidden [@media(hover:hover)]:flex absolute inset-x-3 bottom-3 z-20 opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-[opacity,transform] duration-200 ease-atelier gap-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`atelier-press flex-1 py-2.5 px-3 min-h-[40px] rounded-sm text-[11px] font-semibold uppercase tracking-[0.15em] shadow-md flex items-center justify-center gap-1.5 ${
                    isAdded
                      ? 'bg-[#0B4619] text-[#FAFAF9]'
                      : 'bg-[#1C1917] hover:bg-[#2C2724] text-[#FAFAF9] border border-[#D4AF37]/45'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F3E5AB]" aria-hidden="true" />
                      <span>In Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>Add to Bag</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="atelier-press py-2.5 px-3 min-h-[40px] bg-[#FAFAF9] hover:bg-[#D4AF37] text-[#1C1917] border border-[#D4AF37] rounded-sm text-[11px] font-semibold uppercase tracking-[0.14em] shadow-md flex items-center justify-center gap-1.5"
                  aria-label={`Customize ${product.name} on WhatsApp`}
                >
                  <WhatsAppHairlineIcon className="w-3.5 h-3.5 text-gold-editorial" />
                  <span>Bespoke</span>
                </button>
              </div>
            )}
          </div>

          {/* Editorial Product Details */}
          <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-white">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-muted-editorial">
                <span className="truncate">{product.fabric} • {product.category}</span>
                {product.designNumber && (
                  <span className="text-gold-editorial font-semibold flex-shrink-0">
                    {product.designNumber}
                  </span>
                )}
              </div>

              <Link href={`/product/${product.id}`} className="block group/title">
                <h3 className="font-serif text-[17px] leading-snug text-[#1C1917] group-hover/title:text-gold-editorial transition-colors line-clamp-1 font-normal">
                  {product.name}
                </h3>
              </Link>

              {product.workType && (
                <p className="text-xs text-muted-editorial line-clamp-1 italic font-serif">
                  {product.workType}
                </p>
              )}
            </div>

            {/* Price + Diaspora Hint + Touch-Friendly Mobile Actions */}
            <div className="pt-2.5 border-t border-[#E2D9C8]/75 space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <div className="tabular-nums">
                  <span className="font-serif text-lg font-semibold text-[#1C1917] block leading-none">
                    {formatPrice(product.price)}
                  </span>
                  {currency === 'PKR' ? (
                    <span className="text-[10px] text-muted-editorial mt-1 block">
                      ≈ {formatPrice(product.price, 'GBP')} · {formatPrice(product.price, 'USD')}
                    </span>
                  ) : (
                    <span className="text-[10px] text-muted-editorial mt-1 block">
                      PKR {product.price.toLocaleString()}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="hidden [@media(hover:hover)]:inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-gold-editorial hover:text-[#1C1917] font-semibold py-1"
                >
                  <span>Customize</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>

              {/* Touch-Device Action Bar (Visible where hover is unavailable) */}
              {product.inStock && (
                <div className="flex [@media(hover:hover)]:hidden gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`atelier-press flex-1 min-h-[40px] px-3 rounded-sm text-[11px] font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-1.5 ${
                      isAdded
                        ? 'bg-[#0B4619] text-[#FAFAF9]'
                        : 'bg-[#1C1917] text-[#FAFAF9]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#F3E5AB]" aria-hidden="true" />
                        <span>In Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                        <span>Add to Bag</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsAppInquiry}
                    className="atelier-press min-h-[40px] px-3 bg-[#FAF8F5] border border-[#E2D9C8] text-[#1C1917] rounded-sm text-[11px] font-semibold uppercase tracking-[0.12em] flex items-center justify-center gap-1"
                    aria-label={`Customize ${product.name} on WhatsApp`}
                  >
                    <WhatsAppHairlineIcon className="w-3.5 h-3.5 text-gold-editorial" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Native <dialog> Macro Needlework Lightbox */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as any)}
        aria-labelledby={`macro-title-${product.id}`}
        className="m-auto max-w-2xl w-[calc(100%-2rem)] bg-[#FAFAF9] text-[#1C1917] border border-[#D4AF37]/50 shadow-2xl rounded-sm p-0 overflow-hidden"
      >
        <div className="p-4 sm:p-5 border-b border-[#E2D9C8] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <InspectZoomIcon className="w-5 h-5 text-gold-editorial" />
            <div>
              <h2
                id={`macro-title-${product.id}`}
                className="font-serif text-lg text-[#1C1917] font-normal"
              >
                {product.name} — Needlework Detail
              </h2>
              <p className="text-[10px] uppercase tracking-wider text-muted-editorial">
                {product.workType || product.category} • {product.fabric}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeMacroModal}
            aria-label="Close macro inspection"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-muted-editorial hover:text-[#1C1917] rounded-sm"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative aspect-[4/3] w-full bg-[#1C1917] overflow-hidden">
          {primaryImage ? (
            <Image
              src={primaryImage}
              alt={`${product.name} close-up embroidery detail`}
              fill
              loading="lazy"
              placeholder="blur"
              blurDataURL={ATELIER_BLUR_DATA_URL}
              className="object-cover scale-125 [@media(hover:hover)]:hover:scale-150 transition-transform duration-700 ease-atelier cursor-zoom-in"
              sizes="(max-width: 768px) 95vw, 672px"
            />
          ) : null}

          <div className="absolute bottom-3 left-3 right-3 bg-[#1C1917]/88 backdrop-blur-md border border-[#D4AF37]/35 p-3 rounded-sm text-[#FAFAF9]">
            <p className="text-xs text-[#E2D9C8] leading-relaxed">
              {product.description} Handcrafted on {product.fabric} in {product.madeIn || 'Bahawalpur'}.
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-white border-t border-[#E2D9C8] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="tabular-nums text-center sm:text-left">
            <span className="font-serif text-lg font-semibold text-[#1C1917]">
              {formatPrice(product.price)}
            </span>
            <span className="text-[11px] text-muted-editorial block">
              Custom Pantone dyeing &amp; bespoke measurements included
            </span>
          </div>

          <div className="flex gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={(e) => {
                closeMacroModal();
                handleAddToCart(e);
              }}
              className="atelier-press flex-1 sm:flex-initial px-5 py-2.5 min-h-[42px] bg-[#1C1917] hover:bg-[#2C2724] text-[#FAFAF9] text-xs font-semibold uppercase tracking-wider rounded-sm"
            >
              Add to Bag
            </button>
            <button
              type="button"
              onClick={(e) => {
                closeMacroModal();
                handleWhatsAppInquiry(e);
              }}
              className="atelier-press flex-1 sm:flex-initial px-5 py-2.5 min-h-[42px] bg-[#FAFAF9] border border-[#D4AF37] hover:bg-[#D4AF37]/15 text-[#1C1917] text-xs font-semibold uppercase tracking-wider rounded-sm flex items-center justify-center gap-1.5"
            >
              <WhatsAppHairlineIcon className="w-4 h-4 text-gold-editorial" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
