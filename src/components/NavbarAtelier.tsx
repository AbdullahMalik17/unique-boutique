'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ShoppingBag,
  Search,
  Instagram,
  Facebook,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';
import { useCurrency, CurrencyCode } from '@/contexts/CurrencyContext';
import { CraftMonogram, WhatsAppHairlineIcon } from '@/components/AtelierIcons';
import { ATELIER_BLUR_DATA_URL, WHATSAPP_DISPLAY, WHATSAPP_PHONE } from '@/lib/site';

export function NavbarAtelier() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const cartTriggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const pathname = usePathname();
  const router = useRouter();
  const { cart, itemCount, subtotal, removeFromCart, updateQuantity } = useCart();
  const { currency, setCurrency, formatPrice, availableCurrencies } = useCurrency();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Escape-key dismissal & focus restoration for header drawers/overlays
  useEffect(() => {
    if (!isCartDrawerOpen && !isSearchOpen && !isMobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isSearchOpen) {
          setIsSearchOpen(false);
          setTimeout(() => searchTriggerRef.current?.focus(), 40);
        } else if (isCartDrawerOpen) {
          setIsCartDrawerOpen(false);
          setTimeout(() => cartTriggerRef.current?.focus(), 40);
        } else if (isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
          setTimeout(() => mobileTriggerRef.current?.focus(), 40);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartDrawerOpen, isSearchOpen, isMobileMenuOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      const t = setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [isSearchOpen]);

  const navLinks = [
    { href: '/', label: 'Atelier' },
    { href: '/shop', label: 'Collections' },
    { href: '/#bespoke-configurator', label: 'Bespoke Studio' },
    { href: '/our-craft', label: 'Our Heritage' },
    { href: '/orders/track', label: 'Track Order' },
    { href: '/contact', label: 'Concierge' },
  ];

  const generateWhatsAppCartLink = () => {
    if (cart.length === 0) {
      return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
        'Assalam-o-Alaikum Unique Boutique! I would like to consult with a Master Craftsman regarding a custom order.'
      )}`;
    }

    const itemsSummary = cart
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.product.name}* (Qty: ${item.quantity}) - PKR ${item.product.price.toLocaleString()} [${item.product.category.toUpperCase()}]`
      )
      .join('\n');

    const totalText = formatPrice(subtotal);
    const message = `*ROYAL ATELIER BAG ORDER INQUIRY*\nUnique Boutique Bahawalpur\n--------------------------------\n${itemsSummary}\n--------------------------------\n*Estimated Total:* ${totalText} (PKR ${subtotal.toLocaleString()})\n\nAssalam-o-Alaikum! I would like to confirm availability and discuss custom measurement or dyeing options.`;

    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      {/* Top Provenance & Diaspora Currency Bar */}
      <div className="bg-[#1C1917] text-[#FAFAF9] text-[11px] py-2 px-4 border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[#E2D9C8] tracking-[0.16em] uppercase">
            <span className="hidden md:inline">
              Bahawalpur Handcrafted Couture • Insured 5–7 Day Global DHL Express
            </span>
            <span className="md:hidden">Bahawalpur Couture • Global DHL</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Direct WhatsApp Concierge */}
            <a
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                'Assalam-o-Alaikum Unique Boutique! I would like to book a private bridal or formalwear consultation.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#E2D9C8] hover:text-[#F3E5AB] transition-colors tracking-wider"
            >
              <WhatsAppHairlineIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden sm:inline font-medium">{WHATSAPP_DISPLAY}</span>
              <span className="sm:hidden font-medium">WhatsApp</span>
            </a>

            <span className="text-[#D4AF37]/30" aria-hidden="true">|</span>

            {/* 1-Tap Diaspora Currency Selector Pills */}
            <div
              role="group"
              aria-label="Display currency"
              className="inline-flex items-center rounded-sm bg-[#28231F] p-0.5 border border-[#D4AF37]/25"
            >
              {availableCurrencies.map((c) => {
                const active = currency === c.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setCurrency(c.code as CurrencyCode)}
                    aria-pressed={active}
                    className={cn(
                      'px-2 py-1 text-[10px] tracking-wider uppercase rounded-sm transition-colors tabular-nums min-h-[26px]',
                      active
                        ? 'bg-[#D4AF37] text-[#1C1917] font-semibold'
                        : 'text-[#E2D9C8] hover:text-[#FAFAF9]'
                    )}
                  >
                    {c.code}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Atelier Header */}
      <header
        className={cn(
          'sticky top-0 left-0 right-0 z-40 transition-[background-color,border-color,padding,box-shadow] duration-300 ease-atelier border-b',
          isScrolled
            ? 'bg-[#FAFAF9]/95 backdrop-blur-md border-[#D4AF37]/30 shadow-luxury py-3'
            : 'bg-[#FAFAF9]/90 backdrop-blur-sm border-[#E2D9C8]/80 py-3.5'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            {/* Mobile Menu Trigger (44x44px hit target) */}
            <button
              ref={mobileTriggerRef}
              type="button"
              className="lg:hidden min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-sm text-[#1C1917] hover:text-gold-editorial transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Atelier Monogram & Brand Lockup */}
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full border border-[#D4AF37]/70 overflow-hidden flex items-center justify-center bg-[#1C1917] shadow-sm flex-shrink-0">
                <Image
                  src="/icon-192.png"
                  alt="Unique Boutique Bahawalpur"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-normal tracking-[0.06em] text-[#1C1917] group-hover:text-gold-editorial transition-colors">
                  UNIQUE <span className="italic font-light text-gold-editorial">BOUTIQUE</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-muted-editorial -mt-0.5">
                  Digital Atelier • Bahawalpur
                </span>
              </div>
            </Link>

            {/* Desktop Editorial Navigation */}
            <nav aria-label="Primary" className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'relative text-xs uppercase tracking-[0.2em] py-1.5 transition-colors duration-200 group',
                      isActive
                        ? 'text-gold-editorial font-semibold'
                        : 'text-[#1C1917] hover:text-gold-editorial font-medium'
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        'absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-editorial transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-atelier origin-left',
                        isActive && 'scale-x-100'
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Action Group (Search & Shopping Bag) */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                ref={searchTriggerRef}
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="min-h-[42px] px-2.5 text-[#1C1917] hover:text-gold-editorial transition-colors flex items-center gap-1.5 text-xs uppercase tracking-widest font-medium rounded-sm"
                aria-label="Search catalog"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span className="hidden xl:inline-block">Search</span>
              </button>

              <button
                ref={cartTriggerRef}
                type="button"
                onClick={() => setIsCartDrawerOpen(true)}
                className="atelier-press relative min-h-[42px] px-3 py-2 border border-[#E2D9C8] hover:border-gold-editorial rounded-sm flex items-center gap-2 bg-white"
                aria-label={`Shopping bag, ${itemCount} ${itemCount === 1 ? 'piece' : 'pieces'}`}
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 text-[#1C1917]" aria-hidden="true" />
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#1C1917] text-[#F3E5AB] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-semibold tabular-nums">
                      {itemCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline-block text-xs uppercase tracking-wider font-semibold text-[#1C1917] tabular-nums">
                  Bag ({itemCount})
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out Luxury Cart Drawer */}
      <AnimatePresence>
        {isCartDrawerOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                setIsCartDrawerOpen(false);
                setTimeout(() => cartTriggerRef.current?.focus(), 40);
              }}
              aria-hidden="true"
              className="absolute inset-0 bg-[#1C1917]/70 backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="atelier-bag-title"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', duration: 0.4, bounce: 0 }}
              className="absolute inset-y-0 right-0 max-w-full flex pl-8"
            >
              <div className="w-screen max-w-md bg-[#FAFAF9] border-l border-[#E2D9C8] shadow-2xl flex flex-col justify-between overscroll-contain">
                {/* Drawer Header */}
                <div className="p-6 border-b border-[#E2D9C8] bg-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <CraftMonogram className="w-5 h-5 text-gold-editorial" />
                      <h2
                        id="atelier-bag-title"
                        className="font-serif text-xl text-[#1C1917] tracking-tight"
                      >
                        Atelier Shopping Bag
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCartDrawerOpen(false);
                        setTimeout(() => cartTriggerRef.current?.focus(), 40);
                      }}
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center text-muted-editorial hover:text-[#1C1917] transition-colors rounded-sm"
                      aria-label="Close shopping bag"
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="text-[11px] uppercase tracking-wider text-muted-editorial mt-1 tabular-nums">
                    {itemCount} {itemCount === 1 ? 'Piece' : 'Pieces'} • Handcrafted in Bahawalpur
                  </p>
                </div>

                {/* Drawer Body */}
                <div className="flex-1 overflow-y-auto overscroll-contain p-6 space-y-4">
                  {cart.length === 0 ? (
                    <div className="text-center py-16 space-y-4">
                      <div className="w-16 h-16 mx-auto border border-[#E2D9C8] bg-white rounded-full flex items-center justify-center text-gold-editorial">
                        <ShoppingBag className="w-7 h-7 stroke-[1.3]" aria-hidden="true" />
                      </div>
                      <p className="font-serif text-xl text-[#1C1917]">Your atelier bag is empty</p>
                      <p className="text-xs text-muted-editorial max-w-xs mx-auto leading-relaxed">
                        Explore our handcrafted Mukesh, Gota Patti, and Karahi ensembles for immediate checkout or bespoke tailoring.
                      </p>
                      <Link
                        href="/shop"
                        onClick={() => setIsCartDrawerOpen(false)}
                        className="atelier-press inline-flex items-center gap-2 bg-[#1C1917] text-[#FAFAF9] text-xs uppercase tracking-widest px-6 py-3.5 hover:bg-[#D4AF37] hover:text-[#1C1917] rounded-sm mt-2 font-semibold"
                      >
                        <span>Explore Bridal Ensembles</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-4 p-3.5 bg-white border border-[#E2D9C8] rounded-sm"
                      >
                        <div className="relative w-20 h-24 flex-shrink-0 bg-[#F4EFEA] overflow-hidden rounded-sm outline outline-1 -outline-offset-1 outline-black/10">
                          {item.product.images && item.product.images[0] ? (
                            <Image
                              src={item.product.images[0]}
                              alt={item.product.name}
                              fill
                              placeholder="blur"
                              blurDataURL={ATELIER_BLUR_DATA_URL}
                              className="object-cover"
                              sizes="80px"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gold-editorial">
                              <CraftMonogram className="w-6 h-6" />
                            </div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-serif text-sm font-medium text-[#1C1917] line-clamp-1">
                                {item.product.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.product.id)}
                                className="min-w-[32px] min-h-[32px] -mr-1 -mt-1 flex items-center justify-center text-muted-editorial hover:text-red-700 transition-colors rounded-sm"
                                aria-label={`Remove ${item.product.name} from bag`}
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                            <span className="text-[10px] uppercase tracking-wider text-gold-editorial font-semibold block mt-0.5">
                              {item.product.fabric} • {item.product.category}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-2.5 border-t border-[#E2D9C8]/50">
                            <div className="inline-flex items-center border border-[#E2D9C8] rounded-sm bg-[#FAFAF9]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="min-w-[34px] min-h-[34px] flex items-center justify-center hover:bg-[#F4EFEA] text-[#1C1917] transition-colors"
                                aria-label={`Decrease quantity of ${item.product.name}`}
                              >
                                <Minus className="w-3 h-3" aria-hidden="true" />
                              </button>
                              <span className="px-2.5 text-xs font-semibold text-[#1C1917] tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="min-w-[34px] min-h-[34px] flex items-center justify-center hover:bg-[#F4EFEA] text-[#1C1917] transition-colors"
                                aria-label={`Increase quantity of ${item.product.name}`}
                              >
                                <Plus className="w-3 h-3" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="text-right tabular-nums">
                              <span className="text-xs font-semibold text-[#1C1917] block">
                                {formatPrice(item.product.price * item.quantity)}
                              </span>
                              {currency !== 'PKR' && (
                                <span className="text-[10px] text-muted-editorial">
                                  PKR {(item.product.price * item.quantity).toLocaleString()}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Drawer Footer */}
                {cart.length > 0 && (
                  <div className="p-6 border-t border-[#E2D9C8] bg-white space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-editorial uppercase tracking-wider text-xs">
                        Estimated Subtotal
                      </span>
                      <div className="text-right tabular-nums">
                        <span className="font-serif text-xl font-bold text-[#1C1917] block">
                          {formatPrice(subtotal)}
                        </span>
                        {currency !== 'PKR' && (
                          <span className="text-[10px] text-muted-editorial">
                            PKR {subtotal.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-muted-editorial bg-[#FAF8F5] px-3 py-2 rounded-sm border border-[#E2D9C8]/80">
                      <ShieldCheck className="w-4 h-4 text-gold-editorial flex-shrink-0" aria-hidden="true" />
                      <span>COD, JazzCash, Easypaisa &amp; Card • 5–7 Day Insured DHL Global</span>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      <Link
                        href="/checkout"
                        onClick={() => setIsCartDrawerOpen(false)}
                        className="atelier-press w-full py-3.5 min-h-[46px] bg-[#1C1917] hover:bg-[#D4AF37] hover:text-[#1C1917] text-[#FAFAF9] text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center gap-2 rounded-sm"
                      >
                        <span>Proceed to Checkout</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>

                      <a
                        href={generateWhatsAppCartLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="atelier-press w-full py-3 min-h-[44px] bg-[#FAFAF9] border border-[#E2D9C8] hover:border-gold-editorial text-[#1C1917] text-xs font-medium uppercase tracking-[0.16em] flex items-center justify-center gap-2 rounded-sm"
                      >
                        <WhatsAppHairlineIcon className="w-4 h-4 text-gold-editorial" />
                        <span>Order or Customize on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Search Modal Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setIsSearchOpen(false);
                setTimeout(() => searchTriggerRef.current?.focus(), 40);
              }
            }}
            className="fixed inset-0 z-50 bg-[#1C1917]/75 backdrop-blur-md flex items-start pt-20 sm:pt-28 justify-center px-4 overscroll-contain"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="atelier-search-title"
              initial={{ y: -12, scale: 0.98, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: -8, scale: 0.99, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="bg-[#FAFAF9] w-full max-w-2xl rounded-sm p-6 sm:p-8 shadow-2xl border border-[#E2D9C8] space-y-6"
            >
              <div className="flex items-center justify-between border-b border-[#E2D9C8] pb-4">
                <div className="flex items-center gap-2.5">
                  <CraftMonogram className="w-5 h-5 text-gold-editorial" />
                  <h2 id="atelier-search-title" className="font-serif text-xl text-[#1C1917]">
                    Search Atelier Collection
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsSearchOpen(false);
                    setTimeout(() => searchTriggerRef.current?.focus(), 40);
                  }}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center text-muted-editorial hover:text-[#1C1917] transition-colors rounded-sm"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) {
                    router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                    setIsSearchOpen(false);
                  }
                }}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <label htmlFor="atelier-catalog-search" className="sr-only">
                  Search by craft, fabric, or ceremony
                </label>
                <input
                  id="atelier-catalog-search"
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Mukesh, 80g Chiffon Gota Patti, Tissue Silk, Barat..."
                  className="flex-1 bg-white border border-[#E2D9C8] rounded-sm px-4 py-3 text-[#1C1917] text-base sm:text-sm focus:outline-none focus:border-gold-editorial"
                />
                <button
                  type="submit"
                  className="atelier-press bg-[#1C1917] text-[#FAFAF9] px-6 py-3 min-h-[46px] text-xs font-semibold uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#1C1917] rounded-sm"
                >
                  Search
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <span className="text-muted-editorial uppercase tracking-wider mr-1">
                  Popular Searches:
                </span>
                {['Mukesh', 'Gota', 'Karahi', 'Tissue Silk', 'Chiffon'].map((tag) => (
                  <Link
                    key={tag}
                    href={`/shop?q=${encodeURIComponent(tag)}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="bg-white border border-[#E2D9C8] px-3 py-1.5 text-[#1C1917] hover:border-gold-editorial hover:text-gold-editorial transition-colors rounded-sm"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', duration: 0.38, bounce: 0 }}
            className="fixed inset-0 z-50 bg-[#FAFAF9] flex flex-col justify-between p-6 overflow-y-auto overscroll-contain lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E2D9C8] pb-4">
                <div className="flex items-center gap-2.5">
                  <CraftMonogram className="w-6 h-6 text-gold-editorial" />
                  <span className="font-serif text-lg text-[#1C1917] tracking-wider">
                    UNIQUE BOUTIQUE
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setTimeout(() => mobileTriggerRef.current?.focus(), 40);
                  }}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-muted-editorial hover:text-[#1C1917] rounded-sm"
                  aria-label="Close navigation menu"
                >
                  <X className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="space-y-1 mt-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-sm uppercase tracking-[0.22em] text-[#1C1917] hover:text-gold-editorial py-3.5 border-b border-[#E2D9C8]/50 font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Mobile Diaspora Currency Switcher */}
              <div className="mt-6 pt-4 border-t border-[#E2D9C8]/60 space-y-2">
                <span className="text-[11px] uppercase tracking-widest text-muted-editorial block font-medium">
                  Display Currency
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {availableCurrencies.map((c) => {
                    const active = currency === c.code;
                    return (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => setCurrency(c.code as CurrencyCode)}
                        aria-pressed={active}
                        className={cn(
                          'py-2.5 rounded-sm border text-xs uppercase tracking-wider font-semibold tabular-nums',
                          active
                            ? 'bg-[#1C1917] text-[#F3E5AB] border-[#1C1917]'
                            : 'bg-white text-[#1C1917] border-[#E2D9C8]'
                        )}
                      >
                        {c.code}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E2D9C8] space-y-4">
              <a
                href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
                  'Assalam-o-Alaikum Unique Boutique! I would like to request a bridal or formalwear consultation.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="atelier-press w-full py-3.5 min-h-[48px] bg-[#1C1917] text-[#FAFAF9] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 rounded-sm"
              >
                <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37]" />
                <span>WhatsApp Concierge • {WHATSAPP_DISPLAY}</span>
              </a>

              <div className="flex items-center justify-between text-xs text-muted-editorial">
                <div className="flex items-center gap-4">
                  <a
                    href="https://www.instagram.com/uni.queboutique1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-gold-editorial py-1"
                  >
                    <Instagram className="w-3.5 h-3.5 text-gold-editorial" aria-hidden="true" />
                    <span>@uni.queboutique1</span>
                  </a>
                  <a
                    href="https://www.facebook.com/share/1HpwNo9Le5/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-gold-editorial py-1"
                  >
                    <Facebook className="w-3.5 h-3.5 text-gold-editorial" aria-hidden="true" />
                    <span>Facebook</span>
                  </a>
                </div>
                <span>Bahawalpur, PK</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
