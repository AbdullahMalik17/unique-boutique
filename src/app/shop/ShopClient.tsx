'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import { products, categories } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/Button';

type CategoryFilter = 'all' | 'gota' | 'mukesh' | 'karahi' | 'mixed';
type SortOption = 'featured' | 'price-low' | 'price-high' | 'newest';

function ShopContent() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 85000]);
  const [showFilters, setShowFilters] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState(products);

  // Sync URL search parameters
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const queryParam = searchParams.get('q');

    if (categoryParam && ['gota', 'mukesh', 'karahi', 'mixed'].includes(categoryParam)) {
      setSelectedCategory(categoryParam as CategoryFilter);
    }

    if (queryParam) {
      const qLower = queryParam.toLowerCase();
      const matched = products.filter(p =>
        p.name.toLowerCase().includes(qLower) ||
        p.description.toLowerCase().includes(qLower) ||
        p.category.toLowerCase().includes(qLower) ||
        (p.occasion && p.occasion.toLowerCase().includes(qLower))
      );
      setFilteredProducts(matched);
    }
  }, [searchParams]);

  // Filter and Sort Logic
  useEffect(() => {
    let result = [...products];

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'featured':
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  }, [selectedCategory, sortBy, priceRange]);

  return (
    <main className="min-h-screen pt-28 pb-24 bg-ivory">
      {/* Editorial Collection Header */}
      <section className="bg-cream/60 py-16 border-b border-stone/30 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold">The Haute Couture Catalog</span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-serif font-normal text-charcoal"
          >
            Handcrafted Collections
          </motion.h1>
          <p className="text-sm text-muted-gray max-w-xl mx-auto leading-relaxed">
            Explore authentic Gota, Mukesh, and Karahi traditional ensembles handcrafted by Bahawalpuri artisans.
          </p>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-6">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gold text-deep-charcoal shadow-sm'
                  : 'bg-ivory text-charcoal/80 hover:bg-stone/50 border border-stone/40'
              }`}
            >
              All Pieces ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as CategoryFilter)}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gold text-deep-charcoal shadow-sm'
                    : 'bg-ivory text-charcoal/80 hover:bg-stone/50 border border-stone/40'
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
                <Filter className="w-4 h-4 text-gold" /> Filter Collection
              </span>
              <span>{showFilters ? 'Close' : 'Expand'}</span>
            </Button>
          </div>

          {/* Editorial Sidebar Filters */}
          <AnimatePresence>
            {(showFilters || (typeof window !== 'undefined' && window.innerWidth >= 1024)) && (
              <motion.aside
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="lg:w-64 space-y-8 bg-cream/40 p-6 rounded-2xl border border-stone/40 h-fit"
              >
                <div>
                  <h3 className="font-serif text-lg text-charcoal font-semibold mb-4 border-b border-stone/40 pb-2">
                    Embroidery Craft
                  </h3>
                  <div className="space-y-2">
                    {['all', 'gota', 'mukesh', 'karahi', 'mixed'].map((c) => (
                      <button
                        key={c}
                        onClick={() => setSelectedCategory(c as CategoryFilter)}
                        className={`block w-full text-left px-3 py-2 rounded-lg text-xs font-medium uppercase tracking-wider transition-all ${
                          selectedCategory === c
                            ? 'bg-gold text-deep-charcoal font-bold'
                            : 'text-charcoal/70 hover:bg-ivory'
                        }`}
                      >
                        {c === 'all' ? 'All Masterworks' : `${c} Work`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <h3 className="font-serif text-lg text-charcoal font-semibold mb-4 border-b border-stone/40 pb-2">
                    Budget Constraint
                  </h3>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="85000"
                      step="2500"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value, 10)])}
                      className="w-full accent-gold bg-stone/40"
                    />
                    <div className="flex justify-between text-xs text-muted-gray font-medium">
                      <span>PKR 0</span>
                      <span className="text-gold font-bold">Up to PKR {priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Reset Action */}
                <Button
                  onClick={() => {
                    setSelectedCategory('all');
                    setPriceRange([0, 85000]);
                    setSortBy('featured');
                  }}
                  variant="outline"
                  className="w-full text-xs"
                >
                  <X className="w-4 h-4 mr-2" /> Reset Filters
                </Button>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Product Grid Area */}
          <div className="flex-1 space-y-6">
            {/* Top Toolbar */}
            <div className="flex items-center justify-between bg-cream/40 px-6 py-4 rounded-xl border border-stone/40">
              <span className="text-xs text-muted-gray font-medium">
                Showing <strong className="text-charcoal">{filteredProducts.length}</strong> Handcrafted Outfits
              </span>

              <div className="flex items-center space-x-3">
                <SlidersHorizontal className="w-4 h-4 text-gold" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-ivory border border-stone/40 rounded-lg px-3 py-1.5 text-xs text-charcoal focus:outline-none focus:border-gold font-medium"
                >
                  <option value="featured">Sort by: Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Product Cards Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-cream/30 rounded-2xl border border-stone/40 p-8 space-y-4">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto text-gold">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif text-charcoal font-semibold">No Outfits Match Your Filters</h3>
                <p className="text-xs text-muted-gray max-w-sm mx-auto">
                  Try adjusting your maximum budget or category selection to view available boutique inventory.
                </p>
                <Button
                  onClick={() => {
                    setSelectedCategory('all');
                    setPriceRange([0, 85000]);
                  }}
                  variant="primary"
                >
                  Reset Catalog View
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ShopClient() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <p className="text-xs uppercase tracking-widest text-gold animate-pulse">Loading Luxury Catalog...</p>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
