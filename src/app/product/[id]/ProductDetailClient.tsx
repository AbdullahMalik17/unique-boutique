'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  Check,
  Truck,
  ShieldCheck,
  Palette,
  Minus,
  Plus,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Product } from '@/data/products';
import { ZoomImage } from '@/components/ZoomImage';
import { WhatsAppOrderModal } from '@/components/WhatsAppOrderModal';
import { useCart } from '@/contexts/CartContext';
import { useCurrency, CurrencyCode } from '@/contexts/CurrencyContext';
import { useToast } from '@/components/ui/Toast';
import { WhatsAppHairlineIcon } from '@/components/AtelierIcons';
import { ATELIER_BLUR_DATA_URL, WHATSAPP_DISPLAY } from '@/lib/site';

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { formatPrice, currency, setCurrency, availableCurrencies } = useCurrency();
  const { showToast } = useToast();
  const router = useRouter();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    showToast('Added to Bag', `${quantity}× ${product.name} reserved in your atelier bag.`);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <main className="min-h-screen pt-10 pb-24 bg-[#FAFAF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Editorial Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="text-xs uppercase tracking-widest text-muted-editorial flex items-center gap-2 border-b border-[#E2D9C8] pb-4"
        >
          <Link href="/" className="hover:text-gold-editorial transition-colors">
            Atelier
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/shop" className="hover:text-gold-editorial transition-colors">
            Collections
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#1C1917] font-semibold line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: High-Clarity Garment Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-sm overflow-hidden bg-[#F4EFEA] outline outline-1 -outline-offset-1 outline-black/10 shadow-luxury">
              {product.images && product.images.length > 0 ? (
                <ZoomImage
                  src={product.images[selectedImage] || product.images[0]}
                  alt={`${product.name} — ${product.workType || product.category} handcrafted in Bahawalpur`}
                />
              ) : (
                <div className="aspect-[3/4] flex items-center justify-center text-gold-editorial">
                  <Sparkles className="w-12 h-12" aria-hidden="true" />
                </div>
              )}
            </div>

            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => {
                  const active = selectedImage === index;
                  return (
                    <button
                      key={image}
                      type="button"
                      aria-pressed={active}
                      aria-label={`View ${product.name} angle ${index + 1}`}
                      onClick={() => setSelectedImage(index)}
                      className={`atelier-press relative w-20 aspect-[3/4] rounded-sm overflow-hidden border-2 flex-shrink-0 ${
                        active
                          ? 'border-gold-editorial shadow-sm'
                          : 'border-[#E2D9C8] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={image}
                        alt=""
                        fill
                        placeholder="blur"
                        blurDataURL={ATELIER_BLUR_DATA_URL}
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Editorial Specifications & Purchase Spine */}
          <div className="lg:col-span-5 space-y-7 bg-white p-6 sm:p-8 rounded-sm border border-[#E2D9C8] shadow-sm">
            <div className="space-y-3 border-b border-[#E2D9C8] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.18em] text-muted-editorial">
                <span>
                  {product.designNumber || `Piece #${product.id}`} • {product.madeIn || 'Bahawalpur'}
                </span>
                <span className="text-gold-editorial font-semibold">
                  {product.workType || product.category}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-normal leading-[1.12]">
                {product.name}
              </h1>

              {/* Price + Inline Diaspora Switcher */}
              <div className="pt-2 space-y-2 tabular-nums">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-2xl sm:text-3xl font-serif font-semibold text-[#1C1917]">
                    {formatPrice(product.price)}
                  </p>
                  <div
                    role="group"
                    aria-label="Preview price currency"
                    className="inline-flex bg-[#F4EFEA] p-0.5 rounded-sm border border-[#E2D9C8]"
                  >
                    {availableCurrencies.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        aria-pressed={currency === c.code}
                        onClick={() => setCurrency(c.code as CurrencyCode)}
                        className={`px-2 py-0.5 text-[10px] uppercase rounded-sm ${
                          currency === c.code
                            ? 'bg-[#1C1917] text-[#FAFAF9] font-semibold'
                            : 'text-muted-editorial hover:text-[#1C1917]'
                        }`}
                      >
                        {c.code}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-editorial">
                  {currency === 'PKR'
                    ? `International guide: ≈ ${formatPrice(product.price, 'GBP')} · ${formatPrice(
                        product.price,
                        'USD'
                      )} · ${formatPrice(product.price, 'AED')}`
                    : `Base atelier price: PKR ${product.price.toLocaleString()}`}
                </p>
              </div>
            </div>

            {/* Narrative Description */}
            <div className="space-y-2">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-muted-editorial">
                Atelier Notes
              </h2>
              <p className="text-sm text-[#1C1917] leading-[1.7]">{product.description}</p>
            </div>

            {/* Specification Grid */}
            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[#FAFAF9] p-3 rounded-sm border border-[#E2D9C8]">
                <dt className="text-muted-editorial uppercase text-[10px] tracking-wider">
                  Base Fabric
                </dt>
                <dd className="text-[#1C1917] font-semibold mt-0.5">{product.fabric}</dd>
              </div>
              <div className="bg-[#FAFAF9] p-3 rounded-sm border border-[#E2D9C8]">
                <dt className="text-muted-editorial uppercase text-[10px] tracking-wider">
                  Craftsmanship
                </dt>
                <dd className="text-[#1C1917] font-semibold mt-0.5">
                  {product.workType || product.category}
                </dd>
              </div>
              {product.color && (
                <div className="bg-[#FAFAF9] p-3 rounded-sm border border-[#E2D9C8]">
                  <dt className="text-muted-editorial uppercase text-[10px] tracking-wider">
                    Color Palette
                  </dt>
                  <dd className="text-[#1C1917] font-semibold mt-0.5">{product.color}</dd>
                </div>
              )}
              <div className="bg-[#FAFAF9] p-3 rounded-sm border border-[#E2D9C8]">
                <dt className="text-muted-editorial uppercase text-[10px] tracking-wider">
                  Lead Time
                </dt>
                <dd className="text-[#1C1917] font-semibold mt-0.5">
                  {product.dispatchTime || 'Made-to-Order'}
                </dd>
              </div>
            </dl>

            {/* Purchase & Concierge CTAs */}
            {product.inStock ? (
              <div className="space-y-4 pt-1">
                <div className="flex items-center gap-4">
                  <span className="text-xs uppercase tracking-wider font-semibold text-muted-editorial">
                    Quantity
                  </span>
                  <div className="inline-flex items-center border border-[#E2D9C8] rounded-sm bg-[#FAFAF9]">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#1C1917] hover:bg-[#F4EFEA] transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="px-4 font-semibold text-sm text-[#1C1917] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#1C1917] hover:bg-[#F4EFEA] transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product, quantity);
                        router.push('/checkout');
                      }}
                      className="atelier-press flex-1 min-h-[48px] px-6 py-3.5 bg-[#1C1917] hover:bg-[#D4AF37] hover:text-[#1C1917] text-[#FAFAF9] text-xs font-semibold uppercase tracking-[0.18em] rounded-sm shadow-sm flex items-center justify-center gap-2"
                    >
                      <span>Buy Now (Checkout)</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="atelier-press flex-1 min-h-[48px] px-5 py-3.5 bg-white border border-[#1C1917] hover:bg-[#FAF8F5] text-[#1C1917] text-xs font-semibold uppercase tracking-[0.16em] rounded-sm flex items-center justify-center gap-2"
                    >
                      {addedToCart ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                          <span>Add to Bag</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsWhatsAppModalOpen(true)}
                    className="atelier-press w-full py-3.5 min-h-[46px] bg-[#FAF8F5] border border-[#D4AF37] hover:bg-[#D4AF37]/15 text-[#1C1917] text-xs uppercase tracking-[0.15em] font-semibold rounded-sm flex items-center justify-center gap-2"
                  >
                    <WhatsAppHairlineIcon className="w-4 h-4 text-gold-editorial" />
                    <span>Customize Dye &amp; Measurements ({WHATSAPP_DISPLAY})</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-[#FAF8F5] border border-[#E2D9C8] rounded-sm text-[#1C1917] text-xs font-semibold uppercase tracking-wider">
                Archived Piece — Contact WhatsApp Concierge ({WHATSAPP_DISPLAY}) to Commission
              </div>
            )}

            {/* Scannable Payment, Shipping & Dye Strike-Off Assurances Right Next to CTAs */}
            <ul className="border-t border-[#E2D9C8] pt-5 space-y-2.5 text-xs text-muted-editorial">
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-gold-editorial flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#1C1917] font-medium">On-Site Checkout:</strong> Cash on Delivery (COD), JazzCash, Easypaisa &amp; Credit/Debit Card
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-gold-editorial flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#1C1917] font-medium">5–7 Day Global Express:</strong> Insured DHL Express / FedEx to UK, USA, UAE &amp; nationwide Pakistan
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Palette className="w-4 h-4 text-gold-editorial flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#1C1917] font-medium">Custom Pantone Dyeing:</strong> Physical dye strike-offs shared on WhatsApp before handwork begins
                </span>
              </li>
            </ul>

            {/* Private AI Styling Prompt */}
            <div className="bg-[#1C1917] text-[#FAFAF9] p-5 rounded-sm border border-[#D4AF37]/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest font-semibold text-[#F3E5AB] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Style With Atelier AI</span>
                </span>
                <span className="text-[10px] text-[#B8AFA2]">Ceremony Pairing</span>
              </div>
              <p className="text-xs text-[#E2D9C8] leading-relaxed">
                Ask for jewelry pairing, dupatta draping, or custom shade ideas for{' '}
                <strong className="text-[#F3E5AB] font-medium">{product.name}</strong>.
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
                className="atelier-press w-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-[#1C1917] font-semibold text-xs uppercase tracking-wider py-2.5 min-h-[40px] rounded-sm flex items-center justify-center gap-1.5"
              >
                <span>Ask Atelier Stylist</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {product.careInstructions && (
              <p className="text-[11px] text-muted-editorial border-t border-[#E2D9C8]/70 pt-4">
                <strong className="text-[#1C1917] font-medium">Heirloom Care:</strong>{' '}
                {product.careInstructions}
              </p>
            )}
          </div>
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
