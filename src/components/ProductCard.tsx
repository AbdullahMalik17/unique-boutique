'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/data/products';
import { ShoppingBag, Heart, Check, Sparkles } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/components/ui/Toast';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [isAdded, setIsAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    showToast('Added to Cart', `${product.name} added to your shopping bag.`);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    showToast(
      isWishlisted ? 'Removed from Wishlist' : 'Saved to Wishlist',
      `${product.name} has been ${isWishlisted ? 'removed from' : 'saved to'} your wishlist.`
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      className="group flex flex-col h-full"
    >
      <Link href={`/product/${product.id}`} className="block flex-1 flex flex-col">
        {/* Image Container with 3:4 Aspect Ratio */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-cream border border-stone/30 mb-4 shadow-sm">
          {product.images && product.images.length > 0 ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-cream to-ivory flex items-center justify-center">
              <div className="text-center p-4">
                <div className="w-20 h-20 mx-auto mb-3 bg-gold/15 rounded-full flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-gold" />
                </div>
                <p className="text-xs text-charcoal/60 font-medium tracking-widest uppercase">
                  {product.category}
                </p>
              </div>
            </div>
          )}

          {/* Floating Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 p-2.5 rounded-full transition-[background-color,color] duration-300 backdrop-blur-md shadow-sm z-10 ${
              isWishlisted
                ? 'bg-gold text-deep-charcoal'
                : 'bg-ivory/80 text-charcoal hover:bg-gold hover:text-deep-charcoal'
            }`}
            aria-label="Save to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          {/* Featured Badge */}
          {product.featured && product.inStock && (
            <span className="absolute top-3 left-3 bg-deep-charcoal/80 backdrop-blur-md text-gold text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-gold/30">
              Featured Piece
            </span>
          )}

          {/* Out of Stock Overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center">
              <span className="bg-ivory text-charcoal text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                Out of Stock
              </span>
            </div>
          )}

          {/* Quick Add Hover Drawer */}
          {product.inStock && (
            <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
              <button
                onClick={handleAddToCart}
                className={`w-full py-3 rounded-lg font-bold text-xs uppercase tracking-widest transition-[background-color,color] shadow-lg flex items-center justify-center gap-2 ${
                  isAdded
                    ? 'bg-green-600 text-ivory'
                    : 'bg-gold hover:bg-gold-light text-deep-charcoal'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Quick Add to Bag
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-1.5 px-1 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] text-muted-gray uppercase tracking-widest mb-1">
              <span>{product.category} • {product.fabric}</span>
              {product.workType && <span className="text-gold font-medium">{product.workType}</span>}
            </div>
            <h3 className="font-serif text-base text-charcoal group-hover:text-gold transition-colors line-clamp-1 font-medium">
              {product.name}
            </h3>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-stone/30">
            <span className="text-sm font-semibold text-charcoal">
              PKR {product.price.toLocaleString()}
            </span>
            <span className="text-xs text-gold font-medium group-hover:underline flex items-center gap-0.5">
              View Specs →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
