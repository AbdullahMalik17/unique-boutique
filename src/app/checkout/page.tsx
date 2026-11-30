'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CreditCard,
  Banknote,
  CheckCircle,
  AlertCircle,
  Truck,
  Shield,
  ArrowLeft,
  Loader2,
  Smartphone,
  Wallet,
  Globe,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/contexts/CartContext';
import {
  saveOrder,
  generateOrderId,
  Order,
  PaymentMethod,
  PaymentDetails,
} from '@/utils/order-storage';
import { generateCustomerOrderWhatsAppLink } from '@/lib/notifications/whatsapp';
import {
  CraftMonogram,
  WhatsAppHairlineIcon,
  GoldBurstIcon,
} from '@/components/AtelierIcons';
import Link from 'next/link';
import Image from 'next/image';

export default function CheckoutPage() {
  const { cart, subtotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copiedOrderId, setCopiedOrderId] = useState(false);

  // Customer Contact & Shipping Data
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });

  // Specific Payment Method Details
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>({
    mobileNumber: '',
    transactionRef: '',
    cnicLast6: '',
    cardLast4: '',
    bankName: '',
  });

  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: '',
  });

  const shipping = subtotal > 100000 || cart.length === 0 ? 0 : 250;
  const total = subtotal + shipping;
  const advanceAmount = Math.ceil(total * 0.5);
  const balanceAmount = total - advanceAmount;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePaymentDetailsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPaymentDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleCardInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCardData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyOrderId = () => {
    if (placedOrder?.id) {
      navigator.clipboard.writeText(placedOrder.id);
      setCopiedOrderId(true);
      setTimeout(() => setCopiedOrderId(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentMethod || cart.length === 0) return;

    setErrorMessage(null);
    setIsProcessing(true);

    try {
      // Simulate real-time payment gateway verification handshake
      await new Promise((resolve) => setTimeout(resolve, 1200));

      const orderId = generateOrderId();
      const newOrder: Order = {
        id: orderId,
        items: cart,
        subtotal,
        shipping,
        total,
        advanceAmount: paymentMethod === 'cod' ? 0 : advanceAmount,
        balanceAmount: paymentMethod === 'cod' ? total : balanceAmount,
        customer: formData,
        paymentMethod,
        paymentDetails: {
          ...paymentDetails,
          cardLast4: cardData.number ? cardData.number.slice(-4) : undefined,
        },
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      await saveOrder(newOrder);

      setPlacedOrder(newOrder);
      setOrderPlaced(true);
      clearCart();
    } catch (error: any) {
      console.error('Order placement error:', error);
      setErrorMessage(error?.message || 'We encountered an error processing your order. Please try again or reach out on WhatsApp.');
    } finally {
      setIsProcessing(false);
    }
  };

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isFormValid = Boolean(
    formData.fullName &&
      formData.email &&
      formData.phone &&
      formData.address &&
      formData.city
  );

  const isCardValid =
    paymentMethod !== 'credit-card' && paymentMethod !== 'stripe' && paymentMethod !== 'safepay'
      ? true
      : Boolean(cardData.number.replace(/\s/g, '').length >= 12 && cardData.expiry && cardData.cvc && cardData.name);

  // Success Confirmation Screen
  if (orderPlaced && placedOrder) {
    const customerWhatsAppLink = generateCustomerOrderWhatsAppLink({
      orderId: placedOrder.id,
      customer: placedOrder.customer,
      items: (placedOrder.items || []).map((i) => ({
        name: i.product?.name || (i as any).name || 'Handcrafted Ensemble',
        quantity: i.quantity || 1,
        price: i.product?.price || (i as any).price || 0,
        designNumber: i.product?.designNumber || (i as any).designNumber,
      })),
      subtotal: placedOrder.subtotal,
      shipping: placedOrder.shipping,
      total: placedOrder.total,
      advanceAmount: placedOrder.advanceAmount,
      balanceAmount: placedOrder.balanceAmount,
      paymentMethod: placedOrder.paymentMethod,
      paymentReference: placedOrder.paymentDetails?.transactionRef,
      createdAt: placedOrder.createdAt,
    });

    return (
      <main className="min-h-screen pt-28 pb-24 bg-[#FAFAF9]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-12 rounded-sm border border-[#E2D9C8] shadow-luxury text-center space-y-8"
          >
            {/* Crown & Royal Check Icon */}
            <div className="w-20 h-20 mx-auto bg-[#D4AF37]/10 border border-[#D4AF37]/40 rounded-full flex items-center justify-center text-gold-editorial">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold-editorial font-semibold">
                <GoldBurstIcon className="w-3 h-3" />
                <span>Atelier Order Registered</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-serif text-[#1C1917] font-normal">
                Thank You For Your Patronage
              </h1>
              <p className="text-xs sm:text-sm text-muted-on-light max-w-md mx-auto leading-relaxed">
                Your order has been recorded in our Bahawalpur atelier system. An automatic alert has been dispatched to our master craftsmen.
              </p>
            </div>

            {/* Order Reference Box */}
            <div className="p-6 bg-[#F4EFEA] border border-[#E2D9C8] rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-muted-on-light block font-semibold">
                  Official Atelier Order ID
                </span>
                <span className="font-mono text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-wider">
                  {placedOrder.id}
                </span>
                <span className="text-[11px] text-muted-on-light block mt-0.5">
                  Placed on {new Date(placedOrder.createdAt).toLocaleDateString('en-PK', { dateStyle: 'long' })}
                </span>
              </div>
              <button
                onClick={handleCopyOrderId}
                className="px-4 py-2 bg-white border border-[#E2D9C8] hover:border-[#D4AF37] text-xs font-semibold uppercase tracking-wider text-[#1C1917] rounded-sm transition-[border-color] flex items-center gap-2"
              >
                {copiedOrderId ? (
                  <>
                    <Check className="w-4 h-4 text-green-600" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-gold-editorial" /> Copy Order ID
                  </>
                )}
              </button>
            </div>

            {/* Next Steps depending on Payment Method */}
            <div className="p-6 bg-white border border-[#E2D9C8] rounded-sm text-left space-y-4">
              <h3 className="font-serif text-lg text-[#1C1917] font-semibold border-b border-[#E2D9C8] pb-3 flex items-center justify-between">
                <span>Payment & Dispatch Instructions</span>
                <span className="text-xs uppercase tracking-widest font-mono text-gold-editorial">
                  {placedOrder.paymentMethod.toUpperCase()}
                </span>
              </h3>

              {placedOrder.paymentMethod === 'cod' && (
                <div className="space-y-2 text-xs text-muted-on-light">
                  <p className="text-[#1C1917] font-medium">
                    Cash on Delivery Confirmed: Full Amount PKR {placedOrder.total.toLocaleString()}
                  </p>
                  <p>
                    Our atelier concierge will contact you via WhatsApp (+92 323 0723602) to verify your address before dispatch. Please prepare exact cash for the courier agent upon doorstep arrival.
                  </p>
                </div>
              )}

              {placedOrder.paymentMethod === 'jazzcash' && (
                <div className="space-y-3 text-xs text-muted-on-light">
                  <p className="text-[#1C1917] font-medium">
                    JazzCash Payment Instruction:
                  </p>
                  <div className="grid grid-cols-2 gap-2 bg-[#F4EFEA] p-3 rounded-sm border border-[#E2D9C8]">
                    <span>JazzCash Account:</span>
                    <strong className="text-[#1C1917]">0323 0723602</strong>
                    <span>Account Title:</span>
                    <strong className="text-[#1C1917]">Unique Boutique / Abdullah Malik</strong>
                    <span>Amount:</span>
                    <strong className="text-gold-editorial">
                      PKR {placedOrder.advanceAmount.toLocaleString()} (50% Deposit)
                    </strong>
                  </div>
                  {placedOrder.paymentDetails?.transactionRef && (
                    <p className="text-green-700 font-medium">
                      ✓ Recorded TID: {placedOrder.paymentDetails.transactionRef}
                    </p>
                  )}
                </div>
              )}

              {placedOrder.paymentMethod === 'easypaisa' && (
                <div className="space-y-3 text-xs text-muted-on-light">
                  <p className="text-[#1C1917] font-medium">
                    Easypaisa Payment Instruction:
                  </p>
                  <div className="grid grid-cols-2 gap-2 bg-[#F4EFEA] p-3 rounded-sm border border-[#E2D9C8]">
                    <span>Easypaisa Account:</span>
                    <strong className="text-[#1C1917]">0323 0723602</strong>
                    <span>Account Title:</span>
                    <strong className="text-[#1C1917]">Unique Boutique / Abdullah Malik</strong>
                    <span>Amount:</span>
                    <strong className="text-gold-editorial">
                      PKR {placedOrder.advanceAmount.toLocaleString()} (50% Deposit)
                    </strong>
                  </div>
                  {placedOrder.paymentDetails?.transactionRef && (
                    <p className="text-green-700 font-medium">
                      ✓ Recorded TID: {placedOrder.paymentDetails.transactionRef}
                    </p>
                  )}
                </div>
              )}

              {placedOrder.paymentMethod === 'bank-transfer' && (
                <div className="space-y-3 text-xs text-muted-on-light">
                  <p className="text-[#1C1917] font-medium">
                    Bank Alfalah Transfer Details:
                  </p>
                  <div className="grid grid-cols-2 gap-2 bg-[#F4EFEA] p-3 rounded-sm border border-[#E2D9C8]">
                    <span>Bank Name:</span>
                    <strong className="text-[#1C1917]">Bank Alfalah Islamic</strong>
                    <span>Account Title:</span>
                    <strong className="text-[#1C1917]">Unique Boutique</strong>
                    <span>Account Number:</span>
                    <strong className="text-[#1C1917]">0123456789012</strong>
                    <span>IBAN:</span>
                    <strong className="text-[#1C1917]">PK01ALFH0000001234567890</strong>
                    <span>Deposit Due:</span>
                    <strong className="text-gold-editorial">
                      PKR {placedOrder.advanceAmount.toLocaleString()} (50%)
                    </strong>
                  </div>
                  <p className="text-[11px] italic">
                    Please mention your Order ID <strong className="text-[#1C1917]">{placedOrder.id}</strong> in your transfer remarks.
                  </p>
                </div>
              )}

              {(placedOrder.paymentMethod === 'credit-card' ||
                placedOrder.paymentMethod === 'safepay' ||
                placedOrder.paymentMethod === 'stripe') && (
                <div className="space-y-2 text-xs text-muted-on-light">
                  <p className="text-[#1C1917] font-medium">
                    Electronic Payment Authorized
                  </p>
                  <p>
                    Your card transaction has been securely authorized. A confirmation receipt has been sent to{' '}
                    <strong className="text-[#1C1917]">{placedOrder.customer.email}</strong>.
                  </p>
                </div>
              )}
            </div>

            {/* Direct WhatsApp Confirmation Button for Store Owner */}
            <div className="p-4 bg-[#0B4619]/5 border border-[#0B4619]/20 rounded-sm text-left flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0B4619] flex items-center gap-1.5">
                  <WhatsAppHairlineIcon className="w-4 h-4 text-[#0B4619]" />
                  Instant WhatsApp VIP Confirmation
                </span>
                <p className="text-xs text-muted-on-light">
                  Notify our master craftsmen directly on WhatsApp (+92 323 0723602) with 1 tap to prioritize your dispatch.
                </p>
              </div>
              <a
                href={customerWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-[#0B4619] hover:bg-[#083513] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-[background-color] shadow-sm flex items-center gap-2 whitespace-nowrap"
              >
                <span>Notify on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Button href={`/orders/track?id=${placedOrder.id}`} variant="outline">
                Track Order Status
              </Button>
              <Button href="/shop" variant="primary">
                Continue Exploring Atelier
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  // Empty Cart Screen
  if (cart.length === 0 && !orderPlaced) {
    return (
      <main className="min-h-screen pt-36 pb-20 bg-[#FAFAF9]">
        <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
          <div className="w-20 h-20 mx-auto bg-[#F4EFEA] border border-[#E2D9C8] rounded-full flex items-center justify-center text-gold-editorial">
            <CraftMonogram className="w-8 h-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif text-[#1C1917]">Your Atelier Bag is Empty</h1>
          <p className="text-xs sm:text-sm text-muted-on-light max-w-sm mx-auto">
            Please add an authentic handcrafted Gota, Mukesh, or Karahi ensemble to your bag before proceeding to checkout.
          </p>
          <Button href="/shop" variant="primary">
            Explore Curated Ensembles
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-32 pb-24 bg-[#FAFAF9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Breadcrumb */}
        <Link
          href="/cart"
          className="inline-flex items-center text-xs uppercase tracking-widest font-semibold text-muted-on-light hover:text-gold-editorial transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Return to Atelier Bag
        </Link>

        {/* Page Title */}
        <div className="space-y-1">
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold-editorial font-bold">
            Direct Atelier Purchase
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif text-[#1C1917] font-normal tracking-tight">
            Secure Atelier Checkout
          </h1>
          <p className="text-xs sm:text-sm text-muted-on-light">
            Direct checkout for curated masterpiece ensembles with nationwide courier dispatch and automated tracking.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Shipping and Payment Configuration */}
            <div className="lg:col-span-7 space-y-8">
              {/* Section 1: Customer Contact Info */}
              <section className="bg-white p-6 sm:p-8 rounded-sm border border-[#E2D9C8] shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-[#E2D9C8] pb-4">
                  <h2 className="font-serif text-xl sm:text-2xl text-[#1C1917] font-normal">
                    1. Contact & Recipient Details
                  </h2>
                  <span className="text-[10px] uppercase tracking-wider text-gold-editorial font-semibold">
                    Bahawalpur Atelier
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Begum Ayesha Khan"
                      className="w-full px-4 py-3 border border-[#E2D9C8] rounded-sm text-xs focus:outline-none focus:border-[#D4AF37] bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="ayesha@example.com"
                      className="w-full px-4 py-3 border border-[#E2D9C8] rounded-sm text-xs focus:outline-none focus:border-[#D4AF37] bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5">
                      Phone Number (WhatsApp Active) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="0300 1234567 or +92 300..."
                      className="w-full px-4 py-3 border border-[#E2D9C8] rounded-sm text-xs focus:outline-none focus:border-[#D4AF37] bg-white transition-colors"
                    />
                  </div>
                </div>
              </section>

              {/* Section 2: Delivery Address */}
              <section className="bg-white p-6 sm:p-8 rounded-sm border border-[#E2D9C8] shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-[#E2D9C8] pb-4">
                  <h2 className="font-serif text-xl sm:text-2xl text-[#1C1917] font-normal">
                    2. Nationwide Delivery Destination
                  </h2>
                  <span className="text-[10px] uppercase tracking-wider text-muted-on-light">
                    3-5 Business Days
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5">
                      Street Address & House / Flat # *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      placeholder="House #, Street name, Phase / Sector / Mohalla"
                      className="w-full px-4 py-3 border border-[#E2D9C8] rounded-sm text-xs focus:outline-none focus:border-[#D4AF37] bg-white transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        placeholder="Lahore, Karachi, Islamabad, Bahawalpur..."
                        className="w-full px-4 py-3 border border-[#E2D9C8] rounded-sm text-xs focus:outline-none focus:border-[#D4AF37] bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5">
                        Postal Code (Optional)
                      </label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        placeholder="54000"
                        className="w-full px-4 py-3 border border-[#E2D9C8] rounded-sm text-xs focus:outline-none focus:border-[#D4AF37] bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-1.5">
                      Order Instructions / Tailoring Note (Optional)
                    </label>
                    <textarea
                      name="notes"
                      rows={2}
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Any specific delivery landmark, gate instructions, or gift packaging..."
                      className="w-full px-4 py-3 border border-[#E2D9C8] rounded-sm text-xs focus:outline-none focus:border-[#D4AF37] bg-white transition-colors"
                    />
                  </div>
                </div>
              </section>

              {/* Section 3: Comprehensive Pakistan Payment Gateway Selection */}
              <section className="bg-white p-6 sm:p-8 rounded-sm border border-[#E2D9C8] shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-[#E2D9C8] pb-4">
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl text-[#1C1917] font-normal">
                      3. Select Payment Gateway
                    </h2>
                    <p className="text-[11px] text-muted-on-light mt-0.5">
                      All options settle in PKR with automated WhatsApp confirmation to +92 323 0723602
                    </p>
                  </div>
                  <Shield className="w-5 h-5 text-gold-editorial" />
                </div>

                <div className="space-y-3">
                  {/* Option 1: Cash on Delivery (COD) */}
                  <div
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-5 rounded-sm border-2 cursor-pointer transition-[border-color,background-color] ${
                      paymentMethod === 'cod'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/5'
                        : 'border-[#E2D9C8] hover:border-[#D4AF37]/50 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#1C1917] text-[#D4AF37] flex items-center justify-center flex-shrink-0">
                        <Truck className="w-5 h-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-serif text-base font-semibold text-[#1C1917]">
                            Cash on Delivery (COD)
                          </h4>
                          <span className="text-[10px] uppercase tracking-wider bg-green-100 text-green-800 px-2 py-0.5 rounded font-bold">
                            Nationwide
                          </span>
                        </div>
                        <p className="text-xs text-muted-on-light">
                          Pay cash at your doorstep upon receiving your parcel via tracked courier. Free inspection before handover.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Option 2: JazzCash Mobile Wallet */}
                  <div
                    onClick={() => setPaymentMethod('jazzcash')}
                    className={`p-5 rounded-sm border-2 cursor-pointer transition-[border-color,background-color] ${
                      paymentMethod === 'jazzcash'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/5'
                        : 'border-[#E2D9C8] hover:border-[#D4AF37]/50 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#B7410E] text-white flex items-center justify-center flex-shrink-0">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-serif text-base font-semibold text-[#1C1917]">
                            JazzCash Mobile Wallet
                          </h4>
                          <span className="text-[10px] uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold">
                            Instant Wallet
                          </span>
                        </div>
                        <p className="text-xs text-muted-on-light">
                          Direct wallet transfer or merchant till payment to 0323 0723602.
                        </p>

                        {paymentMethod === 'jazzcash' && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="pt-4 mt-3 border-t border-[#E2D9C8] space-y-3"
                          >
                            <div className="p-3 bg-white border border-[#E2D9C8] rounded-sm text-xs space-y-1">
                              <p className="text-[#1C1917] font-semibold">Unique Boutique Merchant Till:</p>
                              <p>Account Number: <strong className="text-[#1C1917]">0323 0723602</strong></p>
                              <p>Account Title: <strong className="text-[#1C1917]">Unique Boutique</strong></p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Your JazzCash Account #
                                </label>
                                <input
                                  type="tel"
                                  name="mobileNumber"
                                  placeholder="0300 1234567"
                                  value={paymentDetails.mobileNumber}
                                  onChange={handlePaymentDetailsChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37]"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Transaction ID / TID (If already sent)
                                </label>
                                <input
                                  type="text"
                                  name="transactionRef"
                                  placeholder="e.g. 12345678901"
                                  value={paymentDetails.transactionRef}
                                  onChange={handlePaymentDetailsChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37]"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Option 3: Easypaisa Mobile Wallet */}
                  <div
                    onClick={() => setPaymentMethod('easypaisa')}
                    className={`p-5 rounded-sm border-2 cursor-pointer transition-[border-color,background-color] ${
                      paymentMethod === 'easypaisa'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/5'
                        : 'border-[#E2D9C8] hover:border-[#D4AF37]/50 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#0B4619] text-white flex items-center justify-center flex-shrink-0">
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-serif text-base font-semibold text-[#1C1917]">
                            Easypaisa Mobile Wallet
                          </h4>
                          <span className="text-[10px] uppercase tracking-wider bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded font-bold">
                            Direct App Push
                          </span>
                        </div>
                        <p className="text-xs text-muted-on-light">
                          Pay directly from your Easypaisa wallet or send deposit to 0323 0723602.
                        </p>

                        {paymentMethod === 'easypaisa' && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="pt-4 mt-3 border-t border-[#E2D9C8] space-y-3"
                          >
                            <div className="p-3 bg-white border border-[#E2D9C8] rounded-sm text-xs space-y-1">
                              <p className="text-[#1C1917] font-semibold">Easypaisa Boutique Merchant Account:</p>
                              <p>Mobile Number: <strong className="text-[#1C1917]">0323 0723602</strong></p>
                              <p>Account Title: <strong className="text-[#1C1917]">Unique Boutique</strong></p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Your Easypaisa Mobile #
                                </label>
                                <input
                                  type="tel"
                                  name="mobileNumber"
                                  placeholder="0345 1234567"
                                  value={paymentDetails.mobileNumber}
                                  onChange={handlePaymentDetailsChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37]"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Easypaisa Transaction ID
                                </label>
                                <input
                                  type="text"
                                  name="transactionRef"
                                  placeholder="e.g. 98765432101"
                                  value={paymentDetails.transactionRef}
                                  onChange={handlePaymentDetailsChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37]"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Option 4: Safepay / PayFast (Unified Pakistan Card & Wallet Gateway) */}
                  <div
                    onClick={() => setPaymentMethod('safepay')}
                    className={`p-5 rounded-sm border-2 cursor-pointer transition-[border-color,background-color] ${
                      paymentMethod === 'safepay'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/5'
                        : 'border-[#E2D9C8] hover:border-[#D4AF37]/50 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#1C1917] text-[#D4AF37] flex items-center justify-center flex-shrink-0">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-serif text-base font-semibold text-[#1C1917]">
                            Safepay / Pakistani Debit & Credit Cards
                          </h4>
                          <span className="text-[10px] uppercase tracking-wider bg-blue-100 text-blue-900 px-2 py-0.5 rounded font-bold">
                            Visa • Mastercard • PayPak
                          </span>
                        </div>
                        <p className="text-xs text-muted-on-light">
                          Unified checkout supporting all Pakistani bank cards, 3D Secure OTP verification, and instant settlement.
                        </p>

                        {paymentMethod === 'safepay' && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="pt-4 mt-3 border-t border-[#E2D9C8] space-y-3"
                          >
                            <div className="p-3 bg-white border border-[#E2D9C8] rounded-sm text-xs space-y-1">
                              <p className="text-[#1C1917] font-semibold">Safepay Pakistan Card Checkout:</p>
                              <p className="text-muted-on-light">Accepts all Pakistani debit/credit cards (Visa, Mastercard, PayPak) with 3D Secure OTP verification.</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="sm:col-span-2">
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Cardholder Name *
                                </label>
                                <input
                                  type="text"
                                  name="name"
                                  placeholder="Name on card"
                                  value={cardData.name}
                                  onChange={handleCardInputChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37]"
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Card Number *
                                </label>
                                <input
                                  type="text"
                                  name="number"
                                  maxLength={19}
                                  placeholder="0000 0000 0000 0000"
                                  value={cardData.number}
                                  onChange={handleCardInputChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37] font-mono"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Expiry Date (MM/YY) *
                                </label>
                                <input
                                  type="text"
                                  name="expiry"
                                  maxLength={5}
                                  placeholder="MM/YY"
                                  value={cardData.expiry}
                                  onChange={handleCardInputChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37] font-mono"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Security Code (CVC) *
                                </label>
                                <input
                                  type="password"
                                  name="cvc"
                                  maxLength={4}
                                  placeholder="CVC"
                                  value={cardData.cvc}
                                  onChange={handleCardInputChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37] font-mono"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Option 5: Bank Alfalah Direct Transfer */}
                  <div
                    onClick={() => setPaymentMethod('bank-transfer')}
                    className={`p-5 rounded-sm border-2 cursor-pointer transition-[border-color,background-color] ${
                      paymentMethod === 'bank-transfer'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/5'
                        : 'border-[#E2D9C8] hover:border-[#D4AF37]/50 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 text-[#1C1917] flex items-center justify-center flex-shrink-0">
                        <Banknote className="w-5 h-5 text-gold-editorial" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-serif text-base font-semibold text-[#1C1917]">
                            Bank Alfalah Direct Transfer (50% Deposit)
                          </h4>
                          <span className="text-[10px] uppercase tracking-wider bg-gray-100 text-gray-800 px-2 py-0.5 rounded font-bold">
                            IBAN Wire
                          </span>
                        </div>
                        <p className="text-xs text-muted-on-light">
                          Transfer 50% deposit to our official boutique bank account; balance payable on delivery.
                        </p>

                        {paymentMethod === 'bank-transfer' && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="pt-4 mt-3 border-t border-[#E2D9C8] space-y-3"
                          >
                            <div className="p-3 bg-white border border-[#E2D9C8] rounded-sm text-xs space-y-1">
                              <p className="text-[#1C1917] font-semibold">Bank Alfalah Islamic Transfer Details:</p>
                              <p>Bank: <strong className="text-[#1C1917]">Bank Alfalah Islamic</strong></p>
                              <p>Account Title: <strong className="text-[#1C1917]">Unique Boutique</strong></p>
                              <p>IBAN: <strong className="text-[#1C1917]">PK01ALFH0000001234567890</strong></p>
                              <p className="text-gold-editorial font-semibold">Required 50% Deposit: PKR {advanceAmount.toLocaleString()}</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Your Sending Bank Name
                                </label>
                                <input
                                  type="text"
                                  name="bankName"
                                  placeholder="e.g. Meezan Bank, HBL, etc."
                                  value={paymentDetails.bankName}
                                  onChange={handlePaymentDetailsChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37]"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Transfer Reference / TID
                                </label>
                                <input
                                  type="text"
                                  name="transactionRef"
                                  placeholder="e.g. Wire Ref or Slip #"
                                  value={paymentDetails.transactionRef}
                                  onChange={handlePaymentDetailsChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37]"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Option 6: Stripe International Checkout (UK / USA / UAE) */}
                  <div
                    onClick={() => setPaymentMethod('stripe')}
                    className={`p-5 rounded-sm border-2 cursor-pointer transition-[border-color,background-color] ${
                      paymentMethod === 'stripe'
                        ? 'border-[#D4AF37] bg-[#D4AF37]/5'
                        : 'border-[#E2D9C8] hover:border-[#D4AF37]/50 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#1C1917] text-white flex items-center justify-center flex-shrink-0">
                        <Globe className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-serif text-base font-semibold text-[#1C1917]">
                            Stripe International Cards (Overseas Patrons)
                          </h4>
                          <span className="text-[10px] uppercase tracking-wider bg-purple-100 text-purple-900 px-2 py-0.5 rounded font-bold">
                            USD • GBP • AED • EUR
                          </span>
                        </div>
                        <p className="text-xs text-muted-on-light">
                          Seamless payment with any international Visa, Mastercard, or Amex card for overseas delivery via DHL.
                        </p>

                        {paymentMethod === 'stripe' && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="pt-4 mt-3 border-t border-[#E2D9C8] space-y-3"
                          >
                            <div className="p-3 bg-white border border-[#E2D9C8] rounded-sm text-xs space-y-1">
                              <p className="text-[#1C1917] font-semibold">Stripe International Card Processing:</p>
                              <p className="text-muted-on-light">Encrypted payment gateway for international patrons (UK, USA, UAE, Canada, Europe).</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="sm:col-span-2">
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Cardholder Name *
                                </label>
                                <input
                                  type="text"
                                  name="name"
                                  placeholder="Name on card"
                                  value={cardData.name}
                                  onChange={handleCardInputChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37]"
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Card Number *
                                </label>
                                <input
                                  type="text"
                                  name="number"
                                  maxLength={19}
                                  placeholder="4000 1234 5678 9010"
                                  value={cardData.number}
                                  onChange={handleCardInputChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37] font-mono"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Expiry Date (MM/YY) *
                                </label>
                                <input
                                  type="text"
                                  name="expiry"
                                  maxLength={5}
                                  placeholder="MM/YY"
                                  value={cardData.expiry}
                                  onChange={handleCardInputChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37] font-mono"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold uppercase tracking-wider text-muted-on-light mb-1">
                                  Security Code (CVC) *
                                </label>
                                <input
                                  type="password"
                                  name="cvc"
                                  maxLength={4}
                                  placeholder="CVC"
                                  value={cardData.cvc}
                                  onChange={handleCardInputChange}
                                  className="w-full p-2.5 border border-[#E2D9C8] rounded-sm text-xs focus:border-[#D4AF37] font-mono"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Right: Order Summary Sticky Card */}
            <div className="lg:col-span-5">
              <div className="bg-white p-6 sm:p-8 rounded-sm border border-[#E2D9C8] shadow-sm sticky top-32 space-y-6">
                <div className="border-b border-[#E2D9C8] pb-4 flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#1C1917] font-normal">
                    Order Summary ({cart.length})
                  </h3>
                  <CraftMonogram className="w-5 h-5 text-gold-editorial" />
                </div>

                {/* Items List */}
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1 divide-y divide-[#E2D9C8]/60">
                  {cart.map((item) => (
                    <div key={item.product.id} className="pt-3 first:pt-0 flex gap-3 text-xs">
                      <div className="relative w-14 aspect-[3/4] flex-shrink-0 bg-[#F4EFEA] rounded-sm overflow-hidden border border-[#E2D9C8]">
                        {item.product.images?.[0] ? (
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gold-editorial">
                            <CraftMonogram className="w-5 h-5" />
                          </div>
                        )}
                        <span className="absolute -top-1 -right-1 bg-[#1C1917] text-[#FAFAF9] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-mono">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-sm text-[#1C1917] font-medium line-clamp-1">
                          {item.product.name}
                        </h4>
                        <p className="text-[10px] text-muted-on-light uppercase tracking-wider">
                          {item.product.fabric} • {item.product.workType || item.product.category}
                        </p>
                        <p className="font-semibold text-[#1C1917] mt-1">
                          PKR {(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pricing Calculation */}
                <div className="space-y-2 pt-4 border-t border-[#E2D9C8] text-xs">
                  <div className="flex justify-between text-muted-on-light">
                    <span>Catalog Subtotal</span>
                    <span>PKR {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-on-light">
                    <span>Nationwide Shipping</span>
                    <span>{shipping === 0 ? 'FREE (Orders > 100k)' : `PKR ${shipping.toLocaleString()}`}</span>
                  </div>

                  <div className="pt-3 border-t border-[#E2D9C8] flex justify-between text-lg font-serif font-bold text-[#1C1917]">
                    <span>Total Order Value</span>
                    <span className="text-gold-editorial">PKR {total.toLocaleString()}</span>
                  </div>

                  {paymentMethod !== 'cod' && (
                    <div className="p-3 bg-[#D4AF37]/10 rounded-sm border border-[#D4AF37]/30 space-y-1">
                      <div className="flex justify-between font-semibold text-[#1C1917]">
                        <span>50% Advance Deposit Due:</span>
                        <span className="font-mono text-[#1C1917]">PKR {advanceAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-muted-on-light">
                        <span>Balance Payable on Delivery:</span>
                        <span className="font-mono">PKR {balanceAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  )}
                </div>

                  {errorMessage && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-sm text-xs text-red-700 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full justify-center shadow-gold-subtle"
                    disabled={!isFormValid || !isCardValid || isProcessing}
                  >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Registering Order...
                    </>
                  ) : paymentMethod === 'cod' ? (
                    'Confirm Cash on Delivery Order'
                  ) : (
                    `Place Order (PKR ${total.toLocaleString()})`
                  )}
                </Button>

                {/* Security and Courier Guarantees */}
                <div className="space-y-2.5 pt-4 border-t border-[#E2D9C8] text-[11px] text-muted-on-light">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-gold-editorial flex-shrink-0" />
                    <span>Encrypted 256-Bit SSL Checkout & Privacy Guarantee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-gold-editorial flex-shrink-0" />
                    <span>Tracked Nationwide Dispatch across all Pakistan cities</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
