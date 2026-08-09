'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Banknote, CheckCircle, AlertCircle, Truck, Shield, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/contexts/CartContext';
import { saveOrder, generateOrderId, Order } from '@/utils/order-storage';
import Link from 'next/link';
import Image from 'next/image';

type PaymentMethod = 'bank-transfer' | 'cod' | 'credit-card';

export default function CheckoutPage() {
  const { cart, subtotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });

  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: '',
  });

  const shipping = cart.length > 0 ? 250 : 0;
  const total = subtotal + shipping;
  const advanceAmount = Math.ceil(total * 0.5);
  const balanceAmount = total - advanceAmount;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCardInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCardData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod && cart.length > 0) {
      setIsProcessing(true);
      
      // Simulate payment processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const orderId = generateOrderId();
      const newOrder: Order = {
        id: orderId,
        items: cart,
        subtotal,
        shipping,
        total,
        advanceAmount,
        balanceAmount,
        customer: formData,
        paymentMethod,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      const success = await saveOrder(newOrder);
      if (success) {
        setPlacedOrderId(orderId);
        setOrderPlaced(true);
        clearCart();
      } else {
        alert('Failed to save order to database. Please try again.');
      }
      setIsProcessing(false);
    }
  };

  const isFormValid = formData.fullName && formData.email && formData.phone && formData.address && formData.city;
  const isCardValid = paymentMethod === 'credit-card' ? (cardData.number && cardData.expiry && cardData.cvc && cardData.name) : true;

  if (orderPlaced) {
    return (
      <main className="min-h-screen pt-20 pb-20 bg-ivory">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-12 rounded-sm text-center shadow-sm"
          >
            <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-4">
              Order Placed Successfully!
            </h1>
            <p className="text-gray-600 mb-2">
              Thank you for your order. Your Order ID is:
            </p>
            <p className="text-2xl font-mono font-bold text-gold mb-6 tracking-wider">
              {placedOrderId}
            </p>
            <p className="text-gray-600 mb-8">
              We have sent a confirmation email to <span className="font-medium text-charcoal">{formData.email}</span>.
            </p>

            {paymentMethod === 'bank-transfer' && (
              <div className="bg-cream p-6 rounded-sm text-left mb-8 border border-gold/20">
                <h3 className="font-serif font-semibold text-charcoal mb-4">Next Steps: Bank Transfer (50% Advance)</h3>
                <div className="space-y-3 text-sm">
                  <p className="text-gray-600 mb-2 font-medium">Please transfer <span className="text-gold font-bold">PKR {advanceAmount.toLocaleString()}</span> (50% deposit) to:</p>
                  <div className="grid grid-cols-2 gap-2">
                    <span className="text-gray-600">Bank Name:</span>
                    <span className="font-medium text-charcoal">Bank Alfalah</span>
                    <span className="text-gray-600">Account Title:</span>
                    <span className="font-medium text-charcoal">Unique Boutique</span>
                    <span className="text-gray-600">Account Number:</span>
                    <span className="font-medium text-charcoal">0123456789012</span>
                    <span className="text-gray-600">IBAN:</span>
                    <span className="font-medium text-charcoal">PK01ALFH0000001234567890</span>
                  </div>
                  <div className="pt-3 mt-3 border-t border-gold/10">
                    <p className="text-gray-600 text-xs italic">
                      Please use <span className="font-bold text-charcoal">{placedOrderId}</span> as your payment reference. 
                      Your order will be started once the <span className="font-bold text-charcoal">50% advance payment</span> is verified. 
                      The remaining <span className="font-bold">PKR {balanceAmount.toLocaleString()}</span> is due on delivery.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
              <Button href={`/orders/track?id=${placedOrderId}`} variant="outline">
                Track Order
              </Button>
              <Button href="/shop" variant="primary">
                Continue Shopping
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  if (cart.length === 0 && !orderPlaced) {
    return (
      <main className="min-h-screen pt-32 pb-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-serif font-bold text-charcoal mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">You need to add items to your cart before checking out.</p>
          <Button href="/shop" variant="primary">Start Shopping</Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-32 pb-20 bg-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to Cart */}
        <Link href="/cart" className="inline-flex items-center text-gray-600 hover:text-gold transition-colors mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Cart
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-2">Checkout</h1>
          <p className="text-gray-600">Complete your order with our secure checkout</p>
        </motion.div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact Information */}
              <section className="bg-white p-6 md:p-8 rounded-sm shadow-sm">
                <h2 className="text-2xl font-serif font-semibold text-charcoal mb-6">
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                      placeholder="+92 300 1234567"
                      required
                    />
                  </div>
                </div>
              </section>

              {/* Shipping Address */}
              <section className="bg-white p-6 md:p-8 rounded-sm shadow-sm">
                <h2 className="text-2xl font-serif font-semibold text-charcoal mb-6">
                  Shipping Address
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                      placeholder="House #, Street, Area"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                        placeholder="Lahore"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-2">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                        placeholder="54000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">
                      Order Notes (Optional)
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                      placeholder="Any special instructions for your order..."
                    />
                  </div>
                </div>
              </section>

              {/* Payment Method */}
              <section className="bg-white p-6 md:p-8 rounded-sm shadow-sm">
                <h2 className="text-2xl font-serif font-semibold text-charcoal mb-6">
                  Payment Method
                </h2>
                <div className="space-y-4">
                  {/* Credit Card (Mock) */}
                  <div
                    onClick={() => setPaymentMethod('credit-card')}
                    className={`border-2 rounded-md p-6 cursor-pointer transition-all ${
                      paymentMethod === 'credit-card'
                        ? 'border-gold bg-gold/5'
                        : 'border-gray-200 hover:border-gold/50'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <CreditCard className="w-6 h-6 text-gold" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif font-semibold text-charcoal mb-2">
                          Credit/Debit Card
                        </h3>
                        <p className="text-sm text-gray-600 mb-4">
                          Secure payment via your credit or debit card. (Simulation)
                        </p>
                        
                        {paymentMethod === 'credit-card' && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="space-y-4 pt-4 border-t"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="md:col-span-2">
                                <label className="block text-xs font-medium text-gray-500 mb-1">Card Number</label>
                                <input
                                  type="text"
                                  name="number"
                                  placeholder="0000 0000 0000 0000"
                                  value={cardData.number}
                                  onChange={handleCardInputChange}
                                  className="w-full px-3 py-2 border rounded-md text-sm"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Expiry (MM/YY)</label>
                                <input
                                  type="text"
                                  name="expiry"
                                  placeholder="MM/YY"
                                  value={cardData.expiry}
                                  onChange={handleCardInputChange}
                                  className="w-full px-3 py-2 border rounded-md text-sm"
                                />
                              </div>
                              <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">CVC</label>
                                <input
                                  type="text"
                                  name="cvc"
                                  placeholder="123"
                                  value={cardData.cvc}
                                  onChange={handleCardInputChange}
                                  className="w-full px-3 py-2 border rounded-md text-sm"
                                />
                              </div>
                              <div className="md:col-span-2">
                                <label className="block text-xs font-medium text-gray-500 mb-1">Name on Card</label>
                                <input
                                  type="text"
                                  name="name"
                                  placeholder="John Doe"
                                  value={cardData.name}
                                  onChange={handleCardInputChange}
                                  className="w-full px-3 py-2 border rounded-md text-sm"
                                />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bank Transfer */}
                  <div
                    onClick={() => setPaymentMethod('bank-transfer')}
                    className={`border-2 rounded-md p-6 cursor-pointer transition-all ${
                      paymentMethod === 'bank-transfer'
                        ? 'border-gold bg-gold/5'
                        : 'border-gray-200 hover:border-gold/50'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Banknote className="w-6 h-6 text-gold" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif font-semibold text-charcoal mb-2">
                          Bank Transfer
                        </h3>
                        <p className="text-sm text-gray-600">
                          Transfer directly to our bank account. We will process your order 
                          once the payment is verified.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Cash on Delivery */}
                  <div
                    onClick={() => setPaymentMethod('cod')}
                    className={`border-2 rounded-md p-6 cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-gold bg-gold/5'
                        : 'border-gray-200 hover:border-gold/50'
                    }`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Truck className="w-6 h-6 text-gold" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif font-semibold text-charcoal mb-2">
                          Cash on Delivery
                        </h3>
                        <p className="text-sm text-gray-600">
                          Pay when your order is delivered to your doorstep.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 md:p-8 rounded-sm shadow-sm sticky top-32">
                <h2 className="text-2xl font-serif font-semibold text-charcoal mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex space-x-3 text-sm">
                      <div className="relative w-12 h-16 flex-shrink-0">
                        {item.product.images && item.product.images.length > 0 ? (
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            className="object-cover rounded-sm"
                            sizes="48px"
                          />
                        ) : (
                          <div className="w-full h-full bg-cream rounded-sm" />
                        )}
                        <span className="absolute -top-2 -right-2 bg-charcoal text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-charcoal font-medium line-clamp-2">{item.product.name}</p>
                        <p className="text-gray-500">PKR {item.product.price.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-6 pt-6 border-t">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span>PKR {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Shipping</span>
                    <span>PKR {shipping.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-3 space-y-2">
                    <div className="flex justify-between text-lg font-bold text-charcoal">
                      <span>Total</span>
                      <span>PKR {total.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold text-gold bg-gold/5 p-2 rounded">
                      <span>Advance (50% Deposit)</span>
                      <span>PKR {advanceAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500 italic px-2">
                      <span>Remaining Balance</span>
                      <span>PKR {balanceAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={!isFormValid || !paymentMethod || !isCardValid || isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </Button>

                <div className="mt-6 space-y-3 border-t pt-6">
                  <div className="flex items-center space-x-3 text-xs text-gray-500">
                    <Shield className="w-4 h-4 text-gold flex-shrink-0" />
                    <span>Secure encrypted checkout</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-gray-500">
                    <Truck className="w-4 h-4 text-gold flex-shrink-0" />
                    <span>Free shipping on orders over PKR 100,000</span>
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
