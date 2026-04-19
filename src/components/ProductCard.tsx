'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/data/products';
import { ShoppingCart, Check } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-cream rounded-sm mb-4">
          {product.images && product.images.length > 0 ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              priority={product.featured}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-cream to-ivory flex items-center justify-center">
              <div className="text-center p-4">
                <div className="w-24 h-24 mx-auto mb-4 bg-gold/20 rounded-full flex items-center justify-center">
                  <span className="text-4xl">
                    {product.category === 'gota' && '✨'}
                    {product.category === 'mukesh' && '💫'}
                    {product.category === 'karahi' && '⭐'}
                    {product.category === 'mixed' && '🌟'}
                  </span>
                </div>
                <p className="text-xs text-charcoal/60 font-medium">
                  {product.category.toUpperCase()}
                </p>
              </div>
            </div>
          )}          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="text-center">
              <span className="inline-flex items-center px-6 py-3 bg-ivory text-charcoal font-medium text-sm">
                View Details
              </span>
            </div>
          </div>

          {/* Stock Badge */}
          {!product.inStock && (
            <div className="absolute top-3 right-3 bg-red-600 text-ivory text-xs font-semibold px-3 py-1">
              Out of Stock
            </div>
          )}

          {/* Featured Badge */}
          {product.featured && product.inStock && (
            <div className="absolute top-3 left-3 bg-gold text-charcoal text-xs font-semibold px-3 py-1">
              Featured
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 className="font-serif text-lg text-charcoal group-hover:text-gold transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between pt-2">
            <span className="text-lg font-semibold text-charcoal">
              PKR {product.price.toLocaleString()}
            </span>
            {product.inStock && (
              <button 
                onClick={handleAddToCart}
                className={`p-2 transition-colors rounded-full ${isAdded ? 'text-green-600 bg-green-50' : 'text-charcoal hover:text-gold hover:bg-gold/10'}`}
                title="Add to Cart"
              >
                {isAdded ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
