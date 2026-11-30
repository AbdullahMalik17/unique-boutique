'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import {
  Menu,
  X,
  ShoppingBag,
  Search,
  Instagram,
  Facebook,
  ChevronDown,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';
import { useCurrency } from '@/contexts/CurrencyContext';
import {
  CraftMonogram,
  WhatsAppHairlineIcon,
  GoldBurstIcon,
  ArchitecturalDivider,
} from '@/components/AtelierIcons';

export function NavbarAtelier() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isCurrencyMenuOpen, setIsCurrencyMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const pathname = usePathname();
  const router = useRouter();
  const { cart, itemCount, subtotal, removeFromCart, updateQuantity } = useCart();
  const { currency, setCurrency, formatPrice, availableCurrencies } = useCurrency();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Atelier' },
    { href: '/#artisan-loom', label: 'The Loom' },
    { href: '/shop', label: 'Creations' },
    { href: '/#bespoke-configurator', label: 'Bespoke Studio' },
    { href: '/our-craft', label: 'Our Heritage' },
    { href: '/orders/track', label: 'Track Order' },
    { href: '/contact', label: 'Contact' },
  ];

  // Helper for 1-Click WhatsApp Bag Order
  const generateWhatsAppCartLink = () => {
    const phone = '923230723602';
    if (cart.length === 0) {
      return `https://wa.me/${phone}?text=${encodeURIComponent(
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

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <Dialog.Root
      open={isCartDrawerOpen || isSearchOpen || isMobileMenuOpen}
      onOpenChange={(open) => {
        if (!open) {
          setIsCartDrawerOpen(false);
          setIsSearchOpen(false);
          setIsMobileMenuOpen(false);
        }
      }}
    >
      <>
      {/* Top Editorial Bar */}
      <div className="bg-[#1C1917] text-[#FAFAF9] text-[11px] uppercase tracking-[0.25em] py-2 px-4 border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GoldBurstIcon className="text-[#D4AF37] w-3 h-3" />
            <span className="font-light hidden sm:inline text-[#E2D9C8]">
              Royal Bahawalpur Needlework • Certified 100% Handcrafted
            </span>
            <span className="font-light sm:hidden text-[#E2D9C8]">
              Bahawalpur Haute Couture
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#E2D9C8]">
            {/* VIP WhatsApp Direct */}
            <a
              href="https://wa.me/923230723602?text=Assalam-o-Alaikum%20Unique%20Boutique!%20I%20am%20interested%20in%20a%20VIP%20Atelier%20Consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-1.5 transition-colors hover:text-[#D4AF37]"
            >
              <WhatsAppHairlineIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="font-medium tracking-wider hidden md:inline">VIP Concierge: +92 323 0723602</span>
              <span className="font-medium tracking-wider md:hidden">WhatsApp</span>
            </a>

            <span className="text-[#D4AF37]/40">|</span>

            {/* Instagram Link */}
            <a
              href="https://www.instagram.com/uni.queboutique1/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-1 transition-colors hover:text-[#D4AF37]"
              aria-label="Instagram @uni.queboutique1"
            >
              <Instagram className="w-3 h-3 text-[#D4AF37]" />
              <span className="hidden sm:inline">@uni.queboutique1</span>
            </a>

            <span className="text-[#D4AF37]/40">|</span>

            {/* Facebook Link */}
            <a
              href="https://www.facebook.com/share/1HpwNo9Le5/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-1 transition-colors hover:text-[#D4AF37]"
              aria-label="Unique Boutique Facebook Page"
            >
              <Facebook className="w-3 h-3 text-[#D4AF37]" />
              <span className="hidden md:inline">Facebook</span>
            </a>

            <span className="text-[#D4AF37]/40">|</span>

            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setIsCurrencyMenuOpen(!isCurrencyMenuOpen)}
                aria-expanded={isCurrencyMenuOpen}
                className="flex min-h-11 items-center gap-1 text-[#D4AF37] transition-colors hover:text-[#F3E5AB] font-semibold"
                aria-label={`Select currency. Current currency: ${currency}`}
              >
                <span className="hidden sm:inline">PKR · GBP £ · USD $ · AED</span>
                <span className="sm:hidden">{currency}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              <AnimatePresence>
                {isCurrencyMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute right-0 top-full mt-1 bg-[#1C1917] border border-[#D4AF37]/30 shadow-2xl rounded-sm py-1 z-50 min-w-[100px]"
                  >
                    {availableCurrencies.map((c) => (
                      <button
                        type="button"
                        key={c.code}
                        onClick={() => {
                          setCurrency(c.code);
                          setIsCurrencyMenuOpen(false);
                        }}
                        className={cn(
                          'min-h-11 w-full text-left px-3 py-2 text-[10px] tracking-wider uppercase transition-colors flex items-center justify-between',
                          currency === c.code
                            ? 'text-[#D4AF37] bg-[#D4AF37]/10 font-bold'
                            : 'text-[#FAFAF9]/80 hover:bg-[#2C2724] hover:text-[#D4AF37]'
                        )}
                      >
                        <span>{c.code}</span>
                        <span className="text-[9px] text-[#FAFAF9]/50">{c.symbol}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Main Liquid-Glass Atelier Header */}
      <header
        className={cn(
          'sticky top-0 left-0 right-0 z-40 transition-[background-color,border-color,box-shadow] duration-300 border-b',
          isScrolled
            ? 'bg-[#FAFAF9]/92 backdrop-blur-md border-[#D4AF37]/25 shadow-luxury py-3'
            : 'bg-[#FAFAF9]/80 backdrop-blur-sm border-[#E2D9C8]/60 py-4'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Trigger */}
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="lg:hidden min-h-11 min-w-11 rounded-sm text-[#1C1917] hover:text-gold-editorial transition-colors"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open navigation"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>

            {/* Atelier Monogram & Official Brand Medallion Logo */}
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full border border-[#D4AF37]/70 overflow-hidden flex items-center justify-center group-hover:border-[#D4AF37] transition-colors bg-[#1C1917] shadow-sm flex-shrink-0">
                <Image
                  src="/icon-64.png"
                  alt="Unique Boutique Official Seal"
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-normal tracking-[0.08em] text-[#1C1917] group-hover:text-gold-editorial transition-colors duration-300">
                  UNIQUE <span className="italic font-light text-gold-editorial">BOUTIQUE</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.35em] text-[#6B6660] -mt-0.5">
                  Digital Atelier • Bahawalpur
                </span>
              </div>
            </Link>

            {/* Desktop Editorial Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'relative text-xs uppercase tracking-[0.22em] font-medium transition-colors duration-300 py-1 group',
                      isActive ? 'text-gold-editorial font-semibold' : 'text-[#1C1917]/85 hover:text-gold-editorial'
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        'absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left',
                        isActive && 'scale-x-100'
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Action Group (Search, Currency, Bag Drawer) */}
            <div className="flex items-center space-x-3 sm:space-x-5">
              {/* Search Toggle */}
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(true)}
                  className="flex min-h-11 min-w-11 items-center gap-1.5 p-2 text-xs font-medium uppercase tracking-widest text-[#1C1917]/80 transition-colors hover:text-gold-editorial"
                  aria-label="Search catalog"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden xl:inline-block">Search</span>
                </button>
              </Dialog.Trigger>

              {/* Slide-out Cart Drawer Button */}
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  onClick={() => setIsCartDrawerOpen(true)}
                  className="relative min-h-11 border border-[#D4AF37]/30 bg-[#FAFAF9] p-2 rounded-sm transition-[border-color] duration-150 hover:border-[#D4AF37] flex items-center gap-2"
                  aria-label={`View shopping bag, ${itemCount} items`}
                >
                  <div className="relative">
                    <ShoppingBag className="w-4 h-4 text-[#1C1917]" aria-hidden="true" />
                    {itemCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-[#1C1917] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">
                        {itemCount}
                      </span>
                    )}
                  </div>
                  <span className="hidden sm:inline-block text-xs uppercase tracking-wider font-semibold text-[#1C1917]">
                    Bag ({itemCount})
                  </span>
                </button>
              </Dialog.Trigger>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out Luxury Cart Drawer */}
      {isCartDrawerOpen && (
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#1C1917]/70 backdrop-blur-sm" />
          <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex max-w-full overflow-y-auto overscroll-contain pl-10 outline-none">
              <div className="w-screen max-w-md bg-[#FAFAF9] border-l border-[#D4AF37]/30 shadow-2xl flex flex-col justify-between">
                {/* Drawer Header */}
                <div className="p-6 border-b border-[#E2D9C8]/60 bg-[#FAFAF9]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CraftMonogram className="w-5 h-5 text-gold-editorial" />
                      <Dialog.Title className="font-serif text-xl text-[#1C1917] tracking-tight">
                        Your Atelier Bag
                      </Dialog.Title>
                    </div>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        className="min-h-11 min-w-11 text-[#6B6660] hover:text-[#1C1917] transition-colors"
                        aria-label="Close bag"
                      >
                        <X className="mx-auto h-5 w-5" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>
                  <Dialog.Description className="text-[11px] uppercase tracking-wider text-muted-on-light mt-1">
                    {itemCount} {itemCount === 1 ? 'Piece' : 'Pieces'} Selected • Made-to-Order in Bahawalpur
                  </Dialog.Description>
                </div>

                {/* Drawer Body (Items List) */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {cart.length === 0 ? (
                    <div className="text-center py-16 space-y-4">
                      <div className="w-16 h-16 mx-auto border border-dashed border-[#D4AF37]/50 rounded-full flex items-center justify-center text-gold-editorial">
                        <ShoppingBag className="w-7 h-7 stroke-[1.2]" />
                      </div>
                      <p className="font-serif text-lg text-[#1C1917]">Your atelier bag is empty</p>
                      <p className="text-xs text-muted-on-light max-w-xs mx-auto">
                        Explore our handcrafted Mukesh, Gota Patti, and Karahi ensembles to commission your heirloom piece.
                      </p>
                      <Link
                        href="/shop"
                        onClick={() => setIsCartDrawerOpen(false)}
                        className="mt-2 inline-flex min-h-11 items-center bg-[#1C1917] px-6 py-3 text-xs uppercase tracking-widest text-[#FAFAF9] transition-colors hover:bg-[#D4AF37] hover:text-[#1C1917]"
                      >
                        Explore Creations
                      </Link>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-4 p-3 bg-white border border-[#E2D9C8]/60 rounded-sm shadow-sm"
                      >
                        <div className="relative w-20 h-24 flex-shrink-0 bg-[#F4EFEA] overflow-hidden">
                          {item.product.images && item.product.images[0] ? (
                            <Image
                              src={item.product.images[0]}
                              alt={item.product.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gold-editorial">
                              <CraftMonogram className="w-6 h-6" />
                            </div>
                          )}
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-serif text-sm font-medium text-[#1C1917] line-clamp-1">
                                {item.product.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.product.id)}
                                className="min-h-11 min-w-11 text-[#6B6660] hover:text-red-600 transition-colors"
                                aria-label={`Remove ${item.product.name} from bag`}
                              >
                                <Trash2 className="mx-auto h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                            <span className="text-[10px] uppercase tracking-wider text-gold-editorial font-semibold block mt-0.5">
                              {item.product.fabric} • {item.product.category}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-[#E2D9C8]/40">
                            {/* Quantity Adjuster */}
                            <div className="flex items-center border border-[#E2D9C8] rounded-sm">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="min-h-11 min-w-11 hover:bg-[#F4EFEA] text-[#1C1917] transition-colors"
                                aria-label={`Decrease ${item.product.name} quantity`}
                              >
                                <Minus className="mx-auto h-3 w-3" aria-hidden="true" />
                              </button>
                              <span className="px-2 text-xs font-medium text-[#1C1917]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="min-h-11 min-w-11 hover:bg-[#F4EFEA] text-[#1C1917] transition-colors"
                                aria-label={`Increase ${item.product.name} quantity`}
                              >
                                <Plus className="mx-auto h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>

                            {/* Multi-currency price */}
                            <div className="text-right">
                              <span className="text-xs font-semibold text-[#1C1917] block">
                                {formatPrice(item.product.price * item.quantity)}
                              </span>
                              {currency !== 'PKR' && (
                                <span className="text-[10px] text-muted-on-light">
                                  (PKR {(item.product.price * item.quantity).toLocaleString()})
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Drawer Footer (Subtotal & Dual Conversion Actions) */}
                {cart.length > 0 && (
                  <div className="p-6 border-t border-[#E2D9C8]/80 bg-white space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-on-light uppercase tracking-wider text-xs">
                        Estimated Subtotal
                      </span>
                      <div className="text-right">
                        <span className="font-serif text-lg font-bold text-[#1C1917] block">
                          {formatPrice(subtotal)}
                        </span>
                        {currency !== 'PKR' && (
                          <span className="text-[10px] text-muted-on-light">
                            PKR {subtotal.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-[10px] text-muted-on-light leading-tight">
                      *Taxes, international tracked DHL shipping, and custom dyeing calculated at checkout.
                    </p>

                    {/* Dual Action Conversion Engine */}
                    <div className="space-y-2.5 pt-2">
                      {/* Action 1: Standard Instant Checkout */}
                      <Link
                        href="/checkout"
                        onClick={() => setIsCartDrawerOpen(false)}
                        className="min-h-11 w-full rounded-sm bg-[#1C1917] py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FAFAF9] shadow-sm transition-[background-color,color] hover:bg-[#D4AF37] hover:text-[#1C1917] flex items-center justify-center gap-2"
                      >
                        Proceed to Checkout <ArrowRight className="w-4 h-4" />
                      </Link>

                      {/* Action 2: 1-Click VIP WhatsApp Checkout */}
                      <a
                        href={generateWhatsAppCartLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-11 w-full rounded-sm border border-[#D4AF37] bg-[#FAFAF9] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] transition-[background-color] hover:bg-[#D4AF37]/10 flex items-center justify-center gap-2"
                      >
                        <WhatsAppHairlineIcon className="w-4 h-4 text-gold-editorial" />
                        1-Click VIP WhatsApp Order
                      </a>
                    </div>
                  </div>
                )}
              </div>
          </Dialog.Content>
        </Dialog.Portal>
      )}

      {/* Search Modal Overlay */}
      {isSearchOpen && (
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#1C1917]/80 backdrop-blur-md" />
          <Dialog.Content className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto overscroll-contain px-4 pt-24 outline-none">
            <div className="w-full max-w-2xl space-y-6 rounded-sm border border-[#D4AF37]/40 bg-[#FAFAF9] p-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#E2D9C8]/80 pb-4">
                <div className="flex items-center gap-2">
                  <CraftMonogram className="w-5 h-5 text-gold-editorial" />
                  <Dialog.Title className="font-serif text-xl text-[#1C1917]">
                    Search Atelier Inventory
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">
                    Search the atelier inventory by craft or fabric.
                  </Dialog.Description>
                </div>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    onClick={() => setIsSearchOpen(false)}
                    aria-label="Close search"
                    className="min-h-11 min-w-11 text-[#6B6660] hover:text-[#1C1917] transition-colors"
                  >
                    <X className="mx-auto h-5 w-5" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>

              <div className="relative">
                <label htmlFor="atelier-search" className="sr-only">
                  Search the atelier inventory
                </label>
                <input
                  id="atelier-search"
                  name="search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                      setIsSearchOpen(false);
                    }
                  }}
                  placeholder="Search by craft (Mukesh, Gota, Karahi) or fabric (Tissue Silk, Chiffon)..."
                  className="w-full rounded-sm border border-[#E2D9C8] bg-white px-5 py-3.5 text-base text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6914] sm:text-sm"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => {
                    if (searchQuery.trim()) {
                      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                      setIsSearchOpen(false);
                    }
                  }}
                  className="absolute right-2.5 top-2.5 min-h-11 bg-[#1C1917] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FAFAF9] transition-[background-color,color] hover:bg-[#D4AF37] hover:text-[#1C1917]"
                >
                  Search
                </button>
              </div>

              <div className="flex flex-wrap gap-2 pt-1 text-xs">
                <span className="text-muted-on-light uppercase tracking-wider mr-2 self-center">
                  Curated Tags:
                </span>
                {['Mukesh Wire', 'Gota Patti', 'Barat Bridal', 'Walima Silk', 'Crinkal Chiffon'].map((tag) => (
                  <Link
                    key={tag}
                    href={`/shop?q=${encodeURIComponent(tag)}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="flex min-h-11 items-center border border-[#E2D9C8] bg-[#F4EFEA] px-3 py-1 text-[#1C1917] transition-[border-color,color] hover:border-gold-editorial hover:text-gold-editorial"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      )}

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#1C1917]/60 lg:hidden" />
          <Dialog.Content className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto overscroll-contain bg-[#FAFAF9] p-6 outline-none lg:hidden">
            <div>
              <div className="flex items-center justify-between border-b border-[#E2D9C8] pb-4">
                <div className="flex items-center gap-2">
                  <CraftMonogram className="w-6 h-6 text-gold-editorial" />
                  <Dialog.Title className="font-serif text-lg text-[#1C1917] tracking-wider">
                    UNIQUE BOUTIQUE
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">
                    Browse collections, track orders, and choose a display currency.
                  </Dialog.Description>
                </div>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className="min-h-11 min-w-11 text-[#6B6660] hover:text-[#1C1917]"
                    aria-label="Close navigation"
                  >
                    <X className="mx-auto h-6 w-6" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>

              <nav className="space-y-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block min-h-11 border-b border-[#E2D9C8]/40 py-2 text-sm uppercase tracking-[0.25em] text-[#1C1917] hover:text-gold-editorial"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 space-y-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B6660]">
                  Display currency
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {availableCurrencies.map((availableCurrency) => (
                    <button
                      key={availableCurrency.code}
                      type="button"
                      onClick={() => setCurrency(availableCurrency.code)}
                      aria-pressed={currency === availableCurrency.code}
                      className={`min-h-11 border px-2 text-xs font-medium transition-[background-color,color,border-color] ${
                        currency === availableCurrency.code
                          ? 'border-[#1C1917] bg-[#1C1917] text-[#FAFAF9]'
                          : 'border-[#E2D9C8] bg-white text-[#1C1917] hover:border-gold-editorial'
                      }`}
                    >
                      {availableCurrency.code} {availableCurrency.symbol}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-[#E2D9C8] space-y-4">
              <a
                href="https://wa.me/923230723602?text=Assalam-o-Alaikum%20Unique%20Boutique!%20I%20would%20like%20to%20request%20a%20VIP%20Atelier%20Consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#1C1917] py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FAFAF9]"
              >
                <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37]" />
                WhatsApp Atelier: +92 323 0723602
              </a>

              <div className="flex items-center justify-between text-xs text-muted-on-light">
                <div className="flex items-center gap-4">
                  <a
                    href="https://www.instagram.com/uni.queboutique1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center gap-1 hover:text-gold-editorial"
                  >
                    <Instagram className="w-3.5 h-3.5 text-gold-editorial" /> @uni.queboutique1
                  </a>
                  <a
                    href="https://www.facebook.com/share/1HpwNo9Le5/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center gap-1 hover:text-gold-editorial"
                  >
                    <Facebook className="w-3.5 h-3.5 text-gold-editorial" /> Facebook
                  </a>
                </div>
                <span>Bahawalpur, Pakistan</span>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      )}
      </>
    </Dialog.Root>
  );
}
