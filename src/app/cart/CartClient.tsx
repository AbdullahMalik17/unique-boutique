'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useCurrency } from '@/contexts/CurrencyContext';
import { Button } from '@/components/ui/Button';

export default function CartClient() {
  const { cart, removeFromCart, updateQuantity, subtotal, itemCount } = useCart();
  const { formatPrice, currency } = useCurrency();
  const shipping = itemCount > 0 ? 250 : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <main className="min-h-screen pt-20 pb-24 bg-[#FAFAF9] flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 text-center space-y-6">
          <div className="w-24 h-24 bg-[#F4EFEA] rounded-full flex items-center justify-center mx-auto border border-[#E2D9C8] text-gold-editorial shadow-sm">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-serif font-normal text-[#1C1917]">
            Your Shopping Bag is Empty
          </h1>
          <p className="text-xs text-muted-on-light leading-relaxed max-w-sm mx-auto">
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
    <main className="min-h-screen pt-14 pb-24 bg-[#FAFAF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Title */}
        <div className="border-b border-[#E2D9C8] pb-6 flex items-center justify-between">
          <div>
            <span className="text-gold-editorial text-xs uppercase tracking-[0.25em] font-semibold">
              Shopping Bag
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-normal mt-1">
              Your Atelier Selection ({itemCount})
            </h1>
          </div>
          <Link
            href="/shop"
            className="text-xs uppercase tracking-widest font-semibold text-gold-editorial hover:underline hidden sm:inline-block"
          >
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
                className="bg-white p-4 sm:p-6 rounded-sm border border-[#E2D9C8] shadow-sm flex flex-col sm:flex-row items-center sm:items-stretch gap-6"
              >
                <div className="relative w-28 aspect-[3/4] flex-shrink-0 rounded-sm overflow-hidden bg-[#F4EFEA] border border-[#E2D9C8]">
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
                      <span className="text-[10px] uppercase tracking-widest text-gold-editorial font-bold">
                        {item.product.category} • {item.product.fabric}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-muted-on-light mt-1">
                        Dispatch: {item.product.dispatchTime || '3-5 Business Days'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-muted-on-light hover:text-red-600 transition-colors p-1"
                      aria-label="Remove outfit"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#E2D9C8]">
                    <div className="flex items-center border border-[#E2D9C8] rounded-sm bg-[#FAFAF9]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-2 text-[#1C1917] hover:bg-[#F4EFEA] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 font-bold text-xs text-[#1C1917] min-w-[2rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-2 text-[#1C1917] hover:bg-[#F4EFEA] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="font-serif font-bold text-lg text-[#1C1917] block">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                      {currency !== 'PKR' && (
                        <span className="text-[10px] text-muted-on-light">
                          PKR {(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary Box */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-sm border border-[#E2D9C8] space-y-6 shadow-sm sticky top-28">
            <h2 className="font-serif text-2xl text-[#1C1917] font-semibold border-b border-[#E2D9C8] pb-4">
              Order Summary
            </h2>

            <div className="space-y-3 text-xs text-[#1C1917]/80 font-medium">
              <div className="flex justify-between">
                <span>Subtotal ({itemCount} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Nationwide Shipping</span>
                <span>{formatPrice(shipping)}</span>
              </div>
              <div className="border-t border-[#E2D9C8] pt-4 flex justify-between text-base font-serif font-bold text-[#1C1917]">
                <span>Estimated Total</span>
                <div className="text-right">
                  <span className="text-gold-editorial font-sans block">{formatPrice(total)}</span>
                  {currency !== 'PKR' && (
                    <span className="text-[10px] text-muted-on-light font-sans font-normal">
                      (PKR {total.toLocaleString()})
                    </span>
                  )}
                </div>
              </div>
            </div>

            <Button
              href="/checkout"
              variant="primary"
              size="lg"
              className="w-full justify-center shadow-luxury"
            >
              Proceed to Checkout <ArrowRight className="ml-2 w-4 h-4" />
            </Button>

            <div className="pt-2 text-[11px] text-muted-on-light space-y-2 border-t border-[#E2D9C8]">
              <div className="flex items-center gap-1.5 text-gold-editorial font-semibold">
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
