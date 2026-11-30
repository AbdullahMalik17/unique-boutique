'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal, X, Sparkles, Search } from 'lucide-react';
import { products, categories, Product } from '@/data/products';
import { ProductCardLuxury } from '@/components/ProductCardLuxury';
import { WhatsAppOrderModal } from '@/components/WhatsAppOrderModal';
import { useCurrency } from '@/contexts/CurrencyContext';
import { Button } from '@/components/ui/Button';

type CategoryFilter = 'all' | Product['category'];
type SortOption = 'featured' | 'price-low' | 'price-high';

const MAX_CATALOG_PRICE = Math.max(
  100000,
  Math.ceil(Math.max(...products.map((p) => p.price), 0) / 5000) * 5000
);

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { formatPrice } = useCurrency();

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, MAX_CATALOG_PRICE]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  // Sync URL search parameters (?category=... & ?q=...)
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const queryParam = searchParams.get('q');
    const validCategories = ['all', ...categories.map((c) => c.id)];

    if (categoryParam && validCategories.includes(categoryParam)) {
      setSelectedCategory(categoryParam as CategoryFilter);
    } else if (!categoryParam) {
      setSelectedCategory('all');
    }

    if (queryParam !== null) {
      setSearchQuery(queryParam);
    } else {
      setSearchQuery('');
    }
  }, [searchParams]);

  // Unified Filter + Search + Sort Computation (fixes search overwrite bug)
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const qLower = searchQuery.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(qLower) ||
          p.description.toLowerCase().includes(qLower) ||
          p.fabric.toLowerCase().includes(qLower) ||
          p.category.toLowerCase().includes(qLower) ||
          (p.workType && p.workType.toLowerCase().includes(qLower)) ||
          (p.occasion && p.occasion.toLowerCase().includes(qLower)) ||
          (p.collection && p.collection.toLowerCase().includes(qLower))
      );
    }

    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy, priceRange]);

  const handleOpenConsultation = (prod?: Product) => {
    setSelectedProductForModal(prod || null);
    setIsWhatsAppModalOpen(true);
  };

  const handleResetAll = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setPriceRange([0, MAX_CATALOG_PRICE]);
    setSortBy('featured');
    router.replace('/shop');
  };

  return (
    <main className="min-h-screen pt-12 pb-24 bg-[#FAFAF9]">
      {/* Editorial Collection Header */}
      <section className="bg-[#FAF8F5] py-14 border-b border-[#E2D9C8] mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-gold-editorial text-xs uppercase tracking-[0.3em] font-semibold">
            The Haute Couture Catalog
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-serif font-normal text-[#1C1917]"
          >
            Handcrafted Collections
          </motion.h1>
          <p className="text-sm text-muted-on-light max-w-xl mx-auto leading-relaxed">
            Explore authentic Gota Patti, Mukesh wirework, and Fine Karahi ensembles handcrafted in Bahawalpur.
          </p>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-[background-color,color,border-color,box-shadow] ${
                selectedCategory === 'all'
                  ? 'bg-[#1C1917] text-[#FAFAF9] shadow-sm border border-[#D4AF37]/40'
                  : 'bg-white text-[#1C1917]/80 hover:border-[#D4AF37] border border-[#E2D9C8]'
              }`}
            >
              All Pieces ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id as CategoryFilter)}
                className={`px-5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-[background-color,color,border-color,box-shadow] ${
                  selectedCategory === cat.id
                    ? 'bg-[#1C1917] text-[#FAFAF9] shadow-sm border border-[#D4AF37]/40'
                    : 'bg-white text-[#1C1917]/80 hover:border-[#D4AF37] border border-[#E2D9C8]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Workspace Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Mobile Filter Trigger */}
          <div className="lg:hidden">
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className="w-full justify-between"
            >
              <span className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gold-editorial" /> Filter Collection
              </span>
              <span>{showFilters ? 'Close' : 'Expand'}</span>
            </Button>
          </div>

          {/* Editorial Sidebar Filters (SSR-safe responsive visibility) */}
          <aside
            className={`${
              showFilters ? 'block' : 'hidden'
            } lg:block lg:w-64 space-y-7 bg-white p-6 rounded-sm border border-[#E2D9C8] h-fit shadow-sm`}
          >
            {/* Keyword Search inside Shop */}
            <div>
              <h3 className="font-serif text-lg text-[#1C1917] font-semibold mb-3 border-b border-[#E2D9C8] pb-2">
                Search Catalog
              </h3>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-muted-on-light absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Mukesh, Tissue Silk, Barat..."
                  className="w-full pl-8 pr-7 py-2 bg-[#FAFAF9] border border-[#E2D9C8] rounded-sm text-xs text-[#1C1917] focus:outline-none focus:border-[#D4AF37]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-on-light hover:text-[#1C1917]"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg text-[#1C1917] font-semibold mb-3 border-b border-[#E2D9C8] pb-2">
                Embroidery Craft
              </h3>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`block w-full text-left px-3 py-2 rounded-sm text-xs font-medium uppercase tracking-wider transition-[background-color,color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-editorial ${
                    selectedCategory === 'all'
                      ? 'bg-[#1C1917] text-[#D4AF37] font-bold'
                      : 'text-[#1C1917]/75 hover:bg-[#F4EFEA]'
                  }`}
                >
                  All Masterworks
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id as CategoryFilter)}
                    className={`block w-full text-left px-3 py-2 rounded-sm text-xs font-medium uppercase tracking-wider transition-[background-color,color] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-editorial ${
                      selectedCategory === cat.id
                        ? 'bg-[#1C1917] text-[#D4AF37] font-bold'
                        : 'text-[#1C1917]/75 hover:bg-[#F4EFEA]'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h3 className="font-serif text-lg text-[#1C1917] font-semibold mb-3 border-b border-[#E2D9C8] pb-2">
                Budget Range
              </h3>
              <div className="space-y-3">
                <input
                  type="range"
                  aria-label="Maximum budget filter"
                  min="0"
                  max={MAX_CATALOG_PRICE}
                  step="2500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value, 10)])}
                  className="w-full accent-[#D4AF37]"
                />
                <div className="flex justify-between text-xs text-muted-on-light font-medium tabular-nums">
                  <span>{formatPrice(0)}</span>
                  <span className="text-[#1C1917] font-bold">Up to {formatPrice(priceRange[1])}</span>
                </div>
              </div>
            </div>

            {/* Reset Action */}
            <Button onClick={handleResetAll} variant="outline" className="w-full text-xs">
              <X className="w-4 h-4 mr-2" /> Reset Filters
            </Button>
          </aside>

          {/* Product Grid Area */}
          <div className="flex-1 space-y-6">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white px-5 py-3.5 rounded-sm border border-[#E2D9C8] shadow-sm">
              <div className="flex items-center gap-2 text-xs text-muted-on-light font-medium">
                <span>
                  Showing <strong className="text-[#1C1917]">{filteredProducts.length}</strong> Handcrafted Ensembles
                </span>
                {searchQuery.trim() && (
                  <span className="inline-flex items-center gap-1 bg-[#F4EFEA] border border-[#D4AF37]/40 text-[#1C1917] px-2.5 py-0.5 rounded-sm text-[11px]">
                    Query: &ldquo;{searchQuery}&rdquo;
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-muted-on-light hover:text-[#1C1917]"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-3">
                <SlidersHorizontal className="w-4 h-4 text-gold-editorial" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-[#FAFAF9] border border-[#E2D9C8] rounded-sm px-3 py-1.5 text-xs text-[#1C1917] focus:outline-none focus:border-[#D4AF37] font-medium"
                >
                  <option value="featured">Sort by: Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Product Cards Grid (Unified Luxury Cards) */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCardLuxury
                    key={product.id}
                    product={product}
                    onOpenWhatsAppModal={handleOpenConsultation}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-sm border border-[#E2D9C8] p-8 space-y-4">
                <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto text-gold-editorial">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif text-[#1C1917] font-semibold">
                  No Ensembles Match Your Filters
                </h3>
                <p className="text-xs text-muted-on-light max-w-sm mx-auto">
                  Try clearing your search keyword or adjusting your budget range to view available Bahawalpur inventory.
                </p>
                <Button onClick={handleResetAll} variant="primary">
                  Reset Catalog View
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <WhatsAppOrderModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        product={selectedProductForModal}
      />
    </main>
  );
}

export default function ShopClient() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 flex items-center justify-center">
          <p className="text-xs uppercase tracking-widest text-gold-editorial animate-pulse-subtle motion-reduce:animate-none">
            Loading Luxury Catalog...
          </p>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
