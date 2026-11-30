'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Search, Sparkles, MapPin, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/contexts/CartContext';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Collections' },
    { href: '/our-craft', label: 'Our Craft' },
    { href: '/orders/track', label: 'Track Order' },
    { href: '/contact', label: 'Atelier Contact' },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,box-shadow,padding] duration-500 border-b border-transparent',
          isScrolled
            ? 'bg-ivory/90 backdrop-blur-md border-stone/40 shadow-luxury py-3'
            : 'bg-gradient-to-b from-charcoal/20 to-transparent py-5'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Trigger */}
            <button
              className={cn(
                'lg:hidden p-2 rounded-full transition-colors',
                isScrolled ? 'text-charcoal hover:bg-cream' : 'text-ivory hover:bg-white/10'
              )}
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Mobile Menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Brand Logo */}
            <Link href="/" className="group flex items-center gap-2">
              <span className={cn(
                'font-serif text-2xl sm:text-3xl font-bold tracking-tight transition-colors duration-300',
                isScrolled ? 'text-charcoal group-hover:text-gold' : 'text-ivory group-hover:text-gold-light'
              )}>
                UNIQUE <span className="font-light italic text-gold">BOUTIQUE</span>
              </span>
            </Link>

            {/* Desktop Editorial Navigation */}
            <nav className="hidden lg:flex items-center space-x-10">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'relative text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 py-1 group',
                      isScrolled
                        ? isActive ? 'text-gold' : 'text-charcoal/80 hover:text-gold'
                        : isActive ? 'text-gold-light' : 'text-ivory/90 hover:text-gold-light'
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        'absolute bottom-0 left-0 w-full h-[1.5px] bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left',
                        isActive && 'scale-x-100'
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Action Bar (Search & Cart) */}
            <div className="flex items-center space-x-4 sm:space-x-6">
              {/* Search Toggle */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className={cn(
                  'p-2 rounded-full transition-colors flex items-center gap-2 text-xs uppercase tracking-widest font-medium',
                  isScrolled ? 'text-charcoal hover:text-gold' : 'text-ivory hover:text-gold-light'
                )}
                aria-label="Search Collection"
              >
                <Search className="w-5 h-5" />
                <span className="hidden sm:inline-block">Search</span>
              </button>

              {/* Cart Button */}
              <Link
                href="/cart"
                className={cn(
                  'relative p-2 rounded-full transition-colors flex items-center gap-2 text-xs uppercase tracking-widest font-medium',
                  isScrolled ? 'text-charcoal hover:text-gold' : 'text-ivory hover:text-gold-light'
                )}
              >
                <div className="relative">
                  <ShoppingBag className="w-5 h-5" />
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-gold text-deep-charcoal text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">
                      {itemCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline-block">Bag ({itemCount})</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Search Modal Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 glass-dark-editorial flex items-start pt-32 justify-center px-4"
          >
            <motion.div
              initial={{ y: -30, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -30, scale: 0.95 }}
              className="bg-ivory w-full max-w-2xl rounded-2xl p-8 shadow-2xl border border-stone/50 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-stone/40 pb-4">
                <h3 className="font-serif text-xl text-charcoal font-semibold">Search Our Collection</h3>
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 text-charcoal/50 hover:text-gold transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      window.location.href = `/shop?q=${encodeURIComponent(searchQuery.trim())}`;
                    }
                  }}
                  placeholder="Type category (Gota, Mukesh, Karahi) or keyword..."
                  className="w-full bg-cream border border-stone/50 rounded-xl px-5 py-4 text-charcoal text-base focus:outline-none focus:border-gold transition-[border-color]"
                  autoFocus
                />
                <button
                  onClick={() => {
                    if (searchQuery.trim()) {
                      window.location.href = `/shop?q=${encodeURIComponent(searchQuery.trim())}`;
                    }
                  }}
                  className="absolute right-3 top-3 bg-gold text-deep-charcoal px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider hover:bg-gold-light transition-[background-color]"
                >
                  Search
                </button>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <span className="text-xs text-charcoal/50 self-center uppercase tracking-wider mr-2">Popular:</span>
                {['Barat', 'Gota Work', 'Mukesh', 'Wedding', 'Tissue Silk'].map((tag) => (
                  <Link
                    key={tag}
                    href={`/shop?q=${encodeURIComponent(tag)}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="text-xs bg-cream border border-stone/40 px-3 py-1.5 rounded-full text-charcoal hover:bg-gold hover:text-deep-charcoal transition-[background-color,color]"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85%] max-w-md bg-deep-charcoal text-ivory z-50 lg:hidden flex flex-col justify-between p-8 border-r border-gold/20"
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-gold/20 pb-6">
                  <span className="font-serif text-xl font-bold tracking-wider text-ivory">
                    UNIQUE <span className="text-gold italic font-light">BOUTIQUE</span>
                  </span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-ivory/60 hover:text-gold transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="space-y-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block font-serif text-2xl font-normal text-ivory/90 hover:text-gold transition-colors flex items-center justify-between group"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 text-gold transition-opacity" />
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-8 border-t border-gold/20 space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gold">
                  <MapPin className="w-4 h-4" />
                  Bahawalpur Atelier, Pakistan
                </div>
                <p className="text-xs text-ivory/50">
                  Handcrafted Gota, Mukesh & Karahi embroidery tailored for grand occasions.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
