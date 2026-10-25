'use client';

import React, { useState, useEffect } from 'react';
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
  ChevronDown,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';
import { useCurrency, CurrencyCode } from '@/contexts/CurrencyContext';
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
              className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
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
              className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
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
              className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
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
                className="flex items-center gap-1 text-[#D4AF37] hover:text-[#F3E5AB] transition-colors font-semibold"
                aria-label="Select Currency"
              >
                <span>{currency}</span>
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
                        key={c.code}
                        onClick={() => {
                          setCurrency(c.code);
                          setIsCurrencyMenuOpen(false);
                        }}
                        className={cn(
                          'w-full text-left px-3 py-1.5 text-[10px] tracking-wider uppercase transition-colors flex items-center justify-between',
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
          'sticky top-0 left-0 right-0 z-40 transition-all duration-500 border-b',
          isScrolled
            ? 'bg-[#FAFAF9]/92 backdrop-blur-md border-[#D4AF37]/25 shadow-luxury py-3'
            : 'bg-[#FAFAF9]/80 backdrop-blur-sm border-[#E2D9C8]/60 py-4'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Trigger */}
            <button
              className="lg:hidden p-2 rounded-sm text-[#1C1917] hover:text-[#D4AF37] transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Navigation"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Atelier Monogram & Official Brand Medallion Logo */}
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full border border-[#D4AF37]/70 overflow-hidden flex items-center justify-center group-hover:border-[#D4AF37] transition-colors bg-[#1C1917] shadow-sm flex-shrink-0">
                <Image
                  src="/products/image3.png"
                  alt="Unique Boutique Official Seal"
                  fill
                  className="object-cover"
                  sizes="40px"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-normal tracking-[0.08em] text-[#1C1917] group-hover:text-[#D4AF37] transition-colors duration-300">
                  UNIQUE <span className="italic font-light text-[#D4AF37]">BOUTIQUE</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.35em] text-[#78746E] -mt-0.5">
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
                      isActive ? 'text-[#D4AF37] font-semibold' : 'text-[#1C1917]/85 hover:text-[#D4AF37]'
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
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-[#1C1917]/80 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 text-xs uppercase tracking-widest font-medium"
                aria-label="Search Catalog"
              >
                <Search className="w-4 h-4" />
                <span className="hidden xl:inline-block">Search</span>
              </button>

              {/* Slide-out Cart Drawer Button */}
              <button
                onClick={() => setIsCartDrawerOpen(true)}
                className="relative p-2 border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-sm transition-all duration-300 flex items-center gap-2 bg-[#FAFAF9]"
                aria-label="View Shopping Bag"
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 text-[#1C1917]" />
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
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out Luxury Cart Drawer */}
      <AnimatePresence>
        {isCartDrawerOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartDrawerOpen(false)}
              className="absolute inset-0 bg-[#1C1917]/70 backdrop-blur-sm"
            />

            {/* Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="absolute inset-y-0 right-0 max-w-full flex pl-10"
            >
              <div className="w-screen max-w-md bg-[#FAFAF9] border-l border-[#D4AF37]/30 shadow-2xl flex flex-col justify-between">
                {/* Drawer Header */}
                <div className="p-6 border-b border-[#E2D9C8]/60 bg-[#FAFAF9]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CraftMonogram className="w-5 h-5 text-[#D4AF37]" />
                      <h2 className="font-serif text-xl text-[#1C1917] tracking-tight">
                        Your Atelier Bag
                      </h2>
                    </div>
                    <button
                      onClick={() => setIsCartDrawerOpen(false)}
                      className="p-1.5 text-[#78746E] hover:text-[#1C1917] transition-colors"
                      aria-label="Close Bag"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-[11px] uppercase tracking-wider text-[#78746E] mt-1">
                    {itemCount} {itemCount === 1 ? 'Piece' : 'Pieces'} Selected • Made-to-Order in Bahawalpur
                  </p>
                </div>

                {/* Drawer Body (Items List) */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {cart.length === 0 ? (
                    <div className="text-center py-16 space-y-4">
                      <div className="w-16 h-16 mx-auto border border-dashed border-[#D4AF37]/50 rounded-full flex items-center justify-center text-[#D4AF37]">
                        <ShoppingBag className="w-7 h-7 stroke-[1.2]" />
                      </div>
                      <p className="font-serif text-lg text-[#1C1917]">Your atelier bag is empty</p>
                      <p className="text-xs text-[#78746E] max-w-xs mx-auto">
                        Explore our handcrafted Mukesh, Gota Patti, and Karahi ensembles to commission your heirloom piece.
                      </p>
                      <Link
                        href="/shop"
                        onClick={() => setIsCartDrawerOpen(false)}
                        className="inline-block bg-[#1C1917] text-[#FAFAF9] text-xs uppercase tracking-widest px-6 py-3 hover:bg-[#D4AF37] hover:text-[#1C1917] transition-colors mt-2"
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
                            <div className="w-full h-full flex items-center justify-center text-[#D4AF37]">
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
                                onClick={() => removeFromCart(item.product.id)}
                                className="text-[#78746E] hover:text-red-600 transition-colors p-1"
                                aria-label="Remove item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-semibold block mt-0.5">
                              {item.product.fabric} • {item.product.category}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-[#E2D9C8]/40">
                            {/* Quantity Adjuster */}
                            <div className="flex items-center border border-[#E2D9C8] rounded-sm">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="p-1 hover:bg-[#F4EFEA] text-[#1C1917] transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-medium text-[#1C1917]">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="p-1 hover:bg-[#F4EFEA] text-[#1C1917] transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Multi-currency price */}
                            <div className="text-right">
                              <span className="text-xs font-semibold text-[#1C1917] block">
                                {formatPrice(item.product.price * item.quantity)}
                              </span>
                              {currency !== 'PKR' && (
                                <span className="text-[10px] text-[#78746E]">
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
                      <span className="text-[#78746E] uppercase tracking-wider text-xs">
                        Estimated Subtotal
                      </span>
                      <div className="text-right">
                        <span className="font-serif text-lg font-bold text-[#1C1917] block">
                          {formatPrice(subtotal)}
                        </span>
                        {currency !== 'PKR' && (
                          <span className="text-[10px] text-[#78746E]">
                            PKR {subtotal.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-[10px] text-[#78746E] leading-tight">
                      *Taxes, international tracked DHL shipping, and custom dyeing calculated at checkout.
                    </p>

                    {/* Dual Action Conversion Engine */}
                    <div className="space-y-2.5 pt-2">
                      {/* Action 1: Standard Instant Checkout */}
                      <Link
                        href="/checkout"
                        onClick={() => setIsCartDrawerOpen(false)}
                        className="w-full py-3.5 bg-[#1C1917] hover:bg-[#D4AF37] hover:text-[#1C1917] text-[#FAFAF9] text-xs font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 rounded-sm shadow-sm"
                      >
                        Proceed to Checkout <ArrowRight className="w-4 h-4" />
                      </Link>

                      {/* Action 2: 1-Click VIP WhatsApp Checkout */}
                      <a
                        href={generateWhatsAppCartLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 bg-[#FAFAF9] border border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#1C1917] text-xs font-semibold uppercase tracking-[0.18em] transition-all flex items-center justify-center gap-2 rounded-sm"
                      >
                        <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37]" />
                        1-Click VIP WhatsApp Order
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
            className="fixed inset-0 z-50 bg-[#1C1917]/80 backdrop-blur-md flex items-start pt-24 justify-center px-4"
          >
            <motion.div
              initial={{ y: -20, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -20, scale: 0.96 }}
              className="bg-[#FAFAF9] w-full max-w-2xl rounded-sm p-8 shadow-2xl border border-[#D4AF37]/40 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-[#E2D9C8]/80 pb-4">
                <div className="flex items-center gap-2">
                  <CraftMonogram className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="font-serif text-xl text-[#1C1917]">Search Atelier Inventory</h3>
                </div>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 text-[#78746E] hover:text-[#1C1917] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative">
                <input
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
                  className="w-full bg-white border border-[#E2D9C8] rounded-sm px-5 py-3.5 text-[#1C1917] text-sm focus:outline-none focus:border-[#D4AF37] transition-all"
                  autoFocus
                />
                <button
                  onClick={() => {
                    if (searchQuery.trim()) {
                      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                      setIsSearchOpen(false);
                    }
                  }}
                  className="absolute right-2.5 top-2.5 bg-[#1C1917] text-[#FAFAF9] px-4 py-2 text-xs font-bold uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#1C1917] transition-all"
                >
                  Search
                </button>
              </div>

              <div className="flex flex-wrap gap-2 pt-1 text-xs">
                <span className="text-[#78746E] uppercase tracking-wider mr-2 self-center">
                  Curated Tags:
                </span>
                {['Mukesh Wire', 'Gota Patti', 'Barat Bridal', 'Walima Silk', 'Crinkal Chiffon'].map((tag) => (
                  <Link
                    key={tag}
                    href={`/shop?q=${encodeURIComponent(tag)}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="bg-[#F4EFEA] border border-[#E2D9C8] px-3 py-1 text-[#1C1917] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#FAFAF9] flex flex-col justify-between p-6 overflow-y-auto lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E2D9C8] pb-4">
                <div className="flex items-center gap-2">
                  <CraftMonogram className="w-6 h-6 text-[#D4AF37]" />
                  <span className="font-serif text-lg text-[#1C1917] tracking-wider">
                    UNIQUE BOUTIQUE
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-[#78746E] hover:text-[#1C1917]"
                  aria-label="Close Navigation"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="space-y-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-sm uppercase tracking-[0.25em] text-[#1C1917] hover:text-[#D4AF37] py-2 border-b border-[#E2D9C8]/40"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-8 border-t border-[#E2D9C8] space-y-4">
              <a
                href="https://wa.me/923230723602?text=Assalam-o-Alaikum%20Unique%20Boutique!%20I%20would%20like%20to%20request%20a%20VIP%20Atelier%20Consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#1C1917] text-[#FAFAF9] text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 rounded-sm"
              >
                <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37]" />
                WhatsApp Atelier: +92 323 0723602
              </a>

              <div className="flex items-center justify-between text-xs text-[#78746E]">
                <div className="flex items-center gap-4">
                  <a
                    href="https://www.instagram.com/uni.queboutique1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-[#D4AF37]"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#D4AF37]" /> @uni.queboutique1
                  </a>
                  <a
                    href="https://www.facebook.com/share/1HpwNo9Le5/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-[#D4AF37]"
                  >
                    <Facebook className="w-3.5 h-3.5 text-[#D4AF37]" /> Facebook
                  </a>
                </div>
                <span>Bahawalpur, Pakistan</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
