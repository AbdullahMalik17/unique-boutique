'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Banknote, CheckCircle, AlertCircle, Truck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/Button';

type PaymentMethod = 'bank-transfer' | 'cod';

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod) {
      // Here you would typically send the order to your backend
      setOrderPlaced(true);
    }
  };

  const isFormValid = formData.fullName && formData.email && formData.phone && formData.address && formData.city;

  if (orderPlaced) {
    return (
      <main className="min-h-screen pt-20 pb-20 bg-ivory">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-12 rounded-sm text-center"
          >
            <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-4">
              Order Placed Successfully!
            </h1>
            <p className="text-gray-600 mb-8">
              Thank you for your order. We will contact you shortly to confirm the details.
            </p>

            {paymentMethod === 'bank-transfer' && (
              <div className="bg-cream p-6 rounded-sm text-left mb-8">
                <h3 className="font-serif font-semibold text-charcoal mb-4">Bank Transfer Details</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-600">Bank Name:</span>
                    <span className="block font-medium text-charcoal">Bank Alfalah</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Account Title:</span>
                    <span className="block font-medium text-charcoal">Unique Boutique</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Account Number:</span>
                    <span className="block font-medium text-charcoal">0123456789012</span>
                  </div>
                  <div>
                    <span className="text-gray-600">IBAN:</span>
                    <span className="block font-medium text-charcoal">PK01ALFH0000001234567890</span>
                  </div>
                  <div className="pt-3 mt-3 border-t">
                    <p className="text-gray-600 text-xs">
                      Please use your Order ID as the payment reference. Send payment proof to 
                      <span className="font-medium text-charcoal"> payments@uniqueboutique.pk</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="bg-cream p-6 rounded-sm text-left mb-8">
                <h3 className="font-serif font-semibold text-charcoal mb-4">Cash on Delivery</h3>
                <p className="text-gray-600 text-sm">
                  Please keep the exact amount ready when your order arrives. Our delivery partner 
                  will contact you before delivery.
                </p>
              </div>
            )}

            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Order Confirmation sent to: <span className="font-medium">{formData.email}</span>
              </p>
              <Button href="/shop" variant="primary">
                Continue Shopping
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-20 pb-20 bg-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-2">Checkout</h1>
          <p className="text-gray-600">Complete your order with secure payment options</p>
        </motion.div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-6 md:p-8 rounded-sm"
              >
                <h2 className="text-2xl font-serif font-semibold text-charcoal mb-6">
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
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
              </motion.div>

              {/* Shipping Address */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white p-6 md:p-8 rounded-sm"
              >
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
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white p-6 md:p-8 rounded-sm"
              >
                <h2 className="text-2xl font-serif font-semibold text-charcoal mb-6">
                  Payment Method
                </h2>
                <div className="space-y-4">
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
                        <p className="text-sm text-gray-600 mb-3">
                          Transfer directly to our Bank Alfalah account. Order will be processed 
                          after payment confirmation.
                        </p>
                        <div className="bg-white p-4 rounded text-sm space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Bank:</span>
                            <span className="font-medium text-charcoal">Bank Alfalah</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Account:</span>
                            <span className="font-medium text-charcoal">Unique Boutique</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Account #:</span>
                            <span className="font-medium text-charcoal">0123456789012</span>
                          </div>
                        </div>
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
                        <CreditCard className="w-6 h-6 text-gold" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif font-semibold text-charcoal mb-2">
                          Cash on Delivery
                        </h3>
                        <p className="text-sm text-gray-600">
                          Pay when you receive your order. Please keep exact change ready. 
                          Available for orders within Pakistan.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="lg:col-span-1"
            >
              <div className="bg-white p-6 md:p-8 rounded-sm sticky top-24">
                <h2 className="text-2xl font-serif font-semibold text-charcoal mb-6">
                  Order Summary
                </h2>

                {/* Sample Order Items */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium text-charcoal">PKR 0</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium text-charcoal">Calculated at next step</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between text-lg font-semibold">
                    <span className="text-charcoal">Total</span>
                    <span className="text-charcoal">PKR 0</span>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-6 py-6 border-t">
                  <div className="flex items-center space-x-3 text-sm">
                    <Truck className="w-5 h-5 text-gold" />
                    <span className="text-gray-600">Nationwide Delivery</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <Shield className="w-5 h-5 text-gold" />
                    <span className="text-gray-600">Secure Payment</span>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={!isFormValid || !paymentMethod}
                >
                  {!paymentMethod ? 'Select Payment Method' : 'Place Order'}
                </Button>

                {!isFormValid && (
                  <div className="mt-4 flex items-start space-x-2 text-xs text-gray-500">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <p>Please fill in all required fields to proceed with your order</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </form>
      </div>
    </main>
  );
}
