'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/Button';

export default function CartClient() {
  const { cart, removeFromCart, updateQuantity, subtotal, itemCount } = useCart();
  const shipping = itemCount > 0 ? 250 : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <main className="min-h-screen pt-32 pb-24 bg-ivory flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 text-center space-y-6">
          <div className="w-24 h-24 bg-cream rounded-full flex items-center justify-center mx-auto border border-stone/40 text-gold shadow-sm">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-serif font-normal text-charcoal">Your Shopping Bag is Empty</h1>
          <p className="text-xs text-muted-gray leading-relaxed max-w-sm mx-auto">
            Explore our handcrafted Gota, Mukesh, and Karahi formal collections to add royal elegance to your wardrobe.
          </p>
          <Button href="/shop" variant="primary" size="lg" className="w-full justify-center">
            Explore Collections <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-28 pb-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Title */}
        <div className="border-b border-stone/30 pb-6 flex items-center justify-between">
          <div>
            <span className="text-gold text-xs uppercase tracking-[0.25em] font-semibold">Shopping Bag</span>
            <h1 className="font-serif text-3xl sm:text-4xl text-charcoal font-normal mt-1">
              Your Atelier Selection ({itemCount})
            </h1>
          </div>
          <Link href="/shop" className="text-xs uppercase tracking-widest font-semibold text-gold hover:underline hidden sm:inline-block">
            Continue Shopping →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-cream/40 p-4 sm:p-6 rounded-2xl border border-stone/40 shadow-sm flex flex-col sm:flex-row items-center sm:items-stretch gap-6"
              >
                <div className="relative w-28 aspect-[3/4] flex-shrink-0 rounded-xl overflow-hidden bg-cream border border-stone/30">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between space-y-4 w-full">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-gold font-bold">
                        {item.product.category} • {item.product.fabric}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-charcoal">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-muted-gray mt-1">
                        Dispatch: {item.product.dispatchTime || '3-5 Business Days'}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-stone-400 hover:text-red-600 transition-colors p-1"
                      aria-label="Remove outfit"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-stone/30">
                    <div className="flex items-center border border-stone/40 rounded-xl bg-ivory">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-2 text-charcoal hover:bg-stone/30 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 font-bold text-xs text-charcoal min-w-[2rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-2 text-charcoal hover:bg-stone/30 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-serif font-bold text-lg text-charcoal">
                      PKR {(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary Box */}
          <div className="lg:col-span-4 bg-cream/60 p-6 sm:p-8 rounded-2xl border border-stone/40 space-y-6 shadow-sm sticky top-28">
            <h2 className="font-serif text-2xl text-charcoal font-semibold border-b border-stone/40 pb-4">
              Order Summary
            </h2>

            <div className="space-y-3 text-xs text-charcoal/80 font-medium">
              <div className="flex justify-between">
                <span>Subtotal ({itemCount} items)</span>
                <span>PKR {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Nationwide Shipping</span>
                <span>PKR {shipping.toLocaleString()}</span>
              </div>
              <div className="border-t border-stone/40 pt-4 flex justify-between text-base font-serif font-bold text-charcoal">
                <span>Estimated Total</span>
                <span className="text-gold font-sans">PKR {total.toLocaleString()}</span>
              </div>
            </div>

            <Button href="/checkout" variant="primary" size="lg" className="w-full justify-center shadow-luxury">
              Proceed to Checkout <ArrowRight className="ml-2 w-4 h-4" />
            </Button>

            <div className="pt-2 text-[11px] text-muted-gray space-y-2 border-t border-stone/40">
              <div className="flex items-center gap-1.5 text-gold font-semibold">
                <ShieldCheck className="w-4 h-4" /> 100% Authentic Handcrafted Guarantee
              </div>
              <p>Prices include all taxes. Delivery nationwide in 3-5 business days.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
