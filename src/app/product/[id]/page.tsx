'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Share2, Check, Truck, RotateCcw, Tag, Minus, Plus, Sparkles, MessageSquare, ArrowRight } from 'lucide-react';
import { getProductById } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { ZoomImage } from '@/components/ZoomImage';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/components/ui/Toast';
import { WhatsAppHairlineIcon } from '@/components/AtelierIcons';

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  const product = getProductById(productId);
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const router = useRouter();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-ivory">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-serif text-charcoal">Outfit Not Found</h1>
          <p className="text-sm text-muted-gray">The requested piece is no longer available in our active catalog.</p>
          <Button href="/shop" variant="primary">Return to Collections</Button>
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
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": product.images.map(img => `${process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique.pk'}${img}`),
    "description": product.description,
    "sku": product.designNumber || product.id,
    "brand": {
      "@type": "Brand",
      "name": "Unique Boutique"
    },
    "offers": {
      "@type": "Offer",
      "url": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique.pk'}/product/${product.id}`,
      "priceCurrency": "PKR",
      "price": product.price,
      "availability": product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "itemCondition": "https://schema.org/NewCondition",
      "seller": {
        "@type": "Organization",
        "name": "Unique Boutique"
      }
    },
    "category": product.category,
    "material": product.fabric,
    "color": product.color,
    "size": product.size,
  };

  return (
    <main className="min-h-screen pt-28 pb-24 bg-ivory">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      </head>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Editorial Breadcrumb */}
        <nav className="text-xs uppercase tracking-widest text-muted-gray flex items-center space-x-2 border-b border-stone/30 pb-4">
          <a href="/" className="hover:text-gold transition-colors">Home</a>
          <span>/</span>
          <a href="/shop" className="hover:text-gold transition-colors">Shop</a>
          <span>/</span>
          <span className="text-charcoal font-semibold">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Interactive Multi-Image Gallery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-4"
          >
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-cream border border-stone/40 shadow-luxury">
              {product.images && product.images.length > 0 ? (
                <ZoomImage src={product.images[selectedImage] || product.images[0]} alt={product.name} />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-gold">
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
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                      selectedImage === index ? 'border-gold scale-95 shadow-sm' : 'border-stone/40 opacity-70 hover:opacity-100'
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
            className="lg:col-span-5 space-y-8 bg-cream/30 p-8 rounded-2xl border border-stone/40"
          >
            <div className="space-y-2 border-b border-stone/40 pb-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold">
                  {product.category} COLLECTION • BAHARAWALPUR
                </span>
                <span className="text-xs bg-gold/10 text-gold px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                  {product.workType || product.category}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl text-charcoal font-normal">
                {product.name}
              </h1>
              <p className="text-2xl font-serif font-bold text-charcoal pt-2">
                PKR {product.price.toLocaleString()}
              </p>
            </div>

            {/* Narrative Description */}
            <div className="space-y-2">
              <h3 className="text-xs uppercase tracking-widest font-semibold text-muted-gray">Description</h3>
              <p className="text-sm text-charcoal/80 leading-relaxed font-sans">{product.description}</p>
            </div>

            {/* Spec Badges Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-ivory p-3 rounded-xl border border-stone/30">
                <span className="text-muted-gray uppercase text-[10px] tracking-wider block">Base Fabric</span>
                <strong className="text-charcoal font-medium">{product.fabric}</strong>
              </div>
              <div className="bg-ivory p-3 rounded-xl border border-stone/30">
                <span className="text-muted-gray uppercase text-[10px] tracking-wider block">Craftsmanship</span>
                <strong className="text-charcoal font-medium">{product.workType || product.category}</strong>
              </div>
              {product.color && (
                <div className="bg-ivory p-3 rounded-xl border border-stone/30">
                  <span className="text-muted-gray uppercase text-[10px] tracking-wider block">Color Palette</span>
                  <strong className="text-charcoal font-medium">{product.color}</strong>
                </div>
              )}
              {product.occasion && (
                <div className="bg-ivory p-3 rounded-xl border border-stone/30">
                  <span className="text-muted-gray uppercase text-[10px] tracking-wider block">Occasion</span>
                  <strong className="text-charcoal font-medium">{product.occasion}</strong>
                </div>
              )}
            </div>

            {/* Quantity & Actions */}
            {product.inStock ? (
              <div className="space-y-4 pt-2">
                <div className="flex items-center space-x-4">
                  <span className="text-xs uppercase tracking-wider font-semibold text-muted-gray">Quantity:</span>
                  <div className="flex items-center border border-stone/40 rounded-xl bg-ivory">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2.5 text-charcoal hover:bg-stone/30 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 font-bold text-sm text-charcoal">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2.5 text-charcoal hover:bg-stone/30 transition-colors"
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

                  {/* Secondary Concierge WhatsApp Customization */}
                  <button
                    type="button"
                    onClick={() => {
                      const phone = '923230723602';
                      const msg = `*VIP BESPOKE INQUIRY*\nPiece: ${product.name}\nSKU: ${product.designNumber || product.id}\nPrice: PKR ${product.price.toLocaleString()}\nAssalam-o-Alaikum! I would like to inquire about custom measurements or bespoke color dyeing for this piece.`;
                      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
                    }}
                    className="w-full py-3 bg-white border border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#1C1917] text-xs uppercase tracking-wider font-semibold rounded-sm transition-all flex items-center justify-center gap-2"
                  >
                    <WhatsAppHairlineIcon className="w-4 h-4 text-[#D4AF37]" />
                    <span>Customize via WhatsApp Concierge (+92 323 0723602)</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-semibold uppercase tracking-wider">
                Currently Out of Stock — Contact Atelier for Bespoke Pre-Order
              </div>
            )}

            {/* Integrated AI Styling Prompt Banner */}
            <div className="bg-deep-charcoal text-ivory p-6 rounded-2xl border border-gold/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest font-bold text-gold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Style With AI
                </span>
                <span className="text-[10px] text-ivory/50">Private Consultation</span>
              </div>
              <p className="text-xs text-ivory/80 leading-relaxed">
                Need matching jewelry, dupatta draping advice, or footwear suggestions for <strong className="text-gold">{product.name}</strong>?
              </p>
              <button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    window.dispatchEvent(
                      new CustomEvent('open-ai-stylist', {
                        detail: { prompt: `How should I style ${product.name} (${product.fabric}, ${product.category} work) for a ceremony?` },
                      })
                    );
                  }
                }}
                className="w-full bg-gold hover:bg-gold-light text-deep-charcoal font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl transition-all flex items-center justify-center gap-1"
              >
                Ask Private AI Stylist <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Shipping & Delivery Guarantee */}
            <div className="border-t border-stone/40 pt-4 space-y-2 text-xs text-muted-gray">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-gold" />
                <span>Nationwide Shipping (3-5 Business Days across Pakistan)</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-gold" />
                <span>Handcrafted Guarantee & 7-Day Exchange Policy</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
