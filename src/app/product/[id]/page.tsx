'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  Check,
  Truck,
  RotateCcw,
  Minus,
  Plus,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { getProductById } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { ZoomImage } from '@/components/ZoomImage';
import { WhatsAppOrderModal } from '@/components/WhatsAppOrderModal';
import { useCart } from '@/contexts/CartContext';
import { useCurrency } from '@/contexts/CurrencyContext';
import { useToast } from '@/components/ui/Toast';
import { WhatsAppHairlineIcon } from '@/components/AtelierIcons';

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  const product = getProductById(productId);
  const { addToCart } = useCart();
  const { formatPrice, currency } = useCurrency();
  const { showToast } = useToast();
  const router = useRouter();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-[#FAFAF9]">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-serif text-[#1C1917]">Outfit Not Found</h1>
          <p className="text-sm text-[#78746E]">
            The requested piece is no longer available in our active catalog.
          </p>
          <Button href="/shop" variant="primary">
            Return to Collections
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    showToast('Added to Bag', `${quantity}x ${product.name} added to your cart.`);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images.map(
      (img) => `${process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique.pk'}${img}`
    ),
    description: product.description,
    sku: product.designNumber || product.id,
    brand: {
      '@type': 'Brand',
      name: 'Unique Boutique',
    },
    offers: {
      '@type': 'Offer',
      url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique.pk'}/product/${product.id}`,
      priceCurrency: 'PKR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'Unique Boutique',
      },
    },
    category: product.category,
    material: product.fabric,
    color: product.color,
    size: product.size,
  };

  return (
    <main className="min-h-screen pt-14 pb-24 bg-[#FAFAF9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Editorial Breadcrumb */}
        <nav className="text-xs uppercase tracking-widest text-[#78746E] flex items-center space-x-2 border-b border-[#E2D9C8] pb-4">
          <Link href="/" className="hover:text-[#D4AF37] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#D4AF37] transition-colors">
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#1C1917] font-semibold line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Interactive Multi-Image Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-4"
          >
            <div className="relative aspect-[3/4] w-full rounded-sm overflow-hidden bg-[#F4EFEA] border border-[#E2D9C8] shadow-luxury">
              {product.images && product.images.length > 0 ? (
                <ZoomImage
                  src={product.images[selectedImage] || product.images[0]}
                  alt={product.name}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-[#D4AF37]">
                  <Sparkles className="w-12 h-12" />
                </div>
              )}
            </div>

            {/* Thumbnail Navigation */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 aspect-[3/4] rounded-sm overflow-hidden border-2 transition-all flex-shrink-0 ${
                      selectedImage === index
                        ? 'border-[#D4AF37] scale-95 shadow-sm'
                        : 'border-[#E2D9C8] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right Column: Editorial Product Information & Specs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 space-y-8 bg-white p-8 rounded-sm border border-[#E2D9C8] shadow-sm"
          >
            <div className="space-y-2 border-b border-[#E2D9C8] pb-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#D4AF37]">
                  {product.category.toUpperCase()} COLLECTION • BAHAWALPUR
                </span>
                <span className="text-[11px] bg-[#D4AF37]/15 text-[#1C1917] border border-[#D4AF37]/40 px-3 py-1 rounded-sm font-bold uppercase tracking-wider">
                  {product.workType || product.category}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-normal">
                {product.name}
              </h1>
              <div className="pt-2">
                <p className="text-2xl font-serif font-bold text-[#1C1917]">
                  {formatPrice(product.price)}
                </p>
                {currency !== 'PKR' && (
                  <span className="text-xs text-[#78746E] uppercase tracking-wider">
                    PKR {product.price.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            {/* Narrative Description */}
            <div className="space-y-2">
              <h3 className="text-xs uppercase tracking-widest font-semibold text-[#78746E]">
                Atelier Notes
              </h3>
              <p className="text-sm text-[#1C1917]/85 leading-relaxed font-sans">
                {product.description}
              </p>
            </div>

            {/* Spec Badges Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[#FAFAF9] p-3 rounded-sm border border-[#E2D9C8]">
                <span className="text-[#78746E] uppercase text-[10px] tracking-wider block">
                  Base Fabric
                </span>
                <strong className="text-[#1C1917] font-medium">{product.fabric}</strong>
              </div>
              <div className="bg-[#FAFAF9] p-3 rounded-sm border border-[#E2D9C8]">
                <span className="text-[#78746E] uppercase text-[10px] tracking-wider block">
                  Craftsmanship
                </span>
                <strong className="text-[#1C1917] font-medium">
                  {product.workType || product.category}
                </strong>
              </div>
              {product.color && (
                <div className="bg-[#FAFAF9] p-3 rounded-sm border border-[#E2D9C8]">
                  <span className="text-[#78746E] uppercase text-[10px] tracking-wider block">
                    Color Palette
                  </span>
                  <strong className="text-[#1C1917] font-medium">{product.color}</strong>
                </div>
              )}
              {product.occasion && (
                <div className="bg-[#FAFAF9] p-3 rounded-sm border border-[#E2D9C8]">
                  <span className="text-[#78746E] uppercase text-[10px] tracking-wider block">
                    Occasion
                  </span>
                  <strong className="text-[#1C1917] font-medium">{product.occasion}</strong>
                </div>
              )}
            </div>

            {/* Quantity & Actions */}
            {product.inStock ? (
              <div className="space-y-4 pt-2">
                <div className="flex items-center space-x-4">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#78746E]">
                    Quantity:
                  </span>
                  <div className="flex items-center border border-[#E2D9C8] rounded-sm bg-[#FAFAF9]">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2.5 text-[#1C1917] hover:bg-[#F4EFEA] transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 font-bold text-sm text-[#1C1917]">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2.5 text-[#1C1917] hover:bg-[#F4EFEA] transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={handleAddToCart}
                      variant="outline"
                      size="lg"
                      className="flex-1 justify-center"
                    >
                      {addedToCart ? (
                        <>
                          <Check className="w-4 h-4 mr-2 text-green-600" /> Added to Bag
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 mr-2" /> Add to Shopping Bag
                        </>
                      )}
                    </Button>

                    <Button
                      onClick={() => {
                        addToCart(product, quantity);
                        router.push('/checkout');
                      }}
                      variant="primary"
                      size="lg"
                      className="flex-1 justify-center shadow-luxury"
                    >
                      Buy Now (Checkout) <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>

                  {/* Secondary Concierge WhatsApp Customization Modal Trigger */}
                  <button
                    type="button"
                    onClick={() => setIsWhatsAppModalOpen(true)}
                    className="w-full py-3 bg-[#FAFAF9] border border-[#D4AF37] hover:bg-[#D4AF37]/15 text-[#1C1917] text-xs uppercase tracking-wider font-semibold rounded-sm transition-all flex items-center justify-center gap-2"
                  >
                    <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37]" />
                    <span>Customize Color &amp; Size on WhatsApp (+92 323 0723602)</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-red-50 border border-red-200 rounded-sm text-red-700 text-xs font-semibold uppercase tracking-wider">
                Currently Out of Stock — Contact Atelier for Bespoke Pre-Order
              </div>
            )}

            {/* Integrated AI Styling Prompt Banner */}
            <div className="bg-[#1C1917] text-[#FAFAF9] p-6 rounded-sm border border-[#D4AF37]/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest font-bold text-[#D4AF37] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Style With AI
                </span>
                <span className="text-[10px] text-[#FAFAF9]/50">Private Consultation</span>
              </div>
              <p className="text-xs text-[#E2D9C8]/85 leading-relaxed">
                Need matching jewelry, dupatta draping advice, or custom color ideas for{' '}
                <strong className="text-[#D4AF37]">{product.name}</strong>?
              </p>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(
                      new CustomEvent('open-ai-stylist', {
                        detail: {
                          prompt: `How should I style ${product.name} (${product.fabric}, ${product.category} work) for a ceremony?`,
                        },
                      })
                    );
                  }
                }}
                className="w-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] font-bold text-xs uppercase tracking-wider py-2.5 rounded-sm transition-all flex items-center justify-center gap-1"
              >
                Ask Private AI Stylist <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Shipping & Delivery Guarantee */}
            <div className="border-t border-[#E2D9C8] pt-4 space-y-2 text-xs text-[#78746E]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#D4AF37]" />
                <span>Nationwide Delivery &amp; Worldwide Tracked DHL Express</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-[#D4AF37]" />
                <span>100% Bahawalpur Handcrafted Guarantee &amp; Custom Fit Support</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <WhatsAppOrderModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        product={product}
      />
    </main>
  );
}
