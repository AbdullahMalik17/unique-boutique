'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, Package, Truck, CheckCircle, Clock, AlertCircle, ArrowLeft } from 'lucide-react';
import { getOrderById, Order, OrderStatus } from '@/utils/order-storage';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

function OrderTrackingContent() {
  const searchParams = useSearchParams();
  const [orderId, setOrderId] = useState(searchParams.get('id') || '');
  const [order, setOrder] = useState<Order | undefined>(undefined);
  const [hasSearched, setHasSearched] = useState(false);

  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      const id = searchParams.get('id');
      if (id) {
        setIsSearching(true);
        const foundOrder = await getOrderById(id);
        setOrder(foundOrder);
        setHasSearched(true);
        setIsSearching(false);
      }
    };
    fetchOrder();
  }, [searchParams]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId.trim()) {
      setIsSearching(true);
      const foundOrder = await getOrderById(orderId.trim());
      setOrder(foundOrder);
      setHasSearched(true);
      setIsSearching(false);
    }
  };

  const statusSteps: { status: OrderStatus; label: string; icon: any }[] = [
    { status: 'pending', label: 'Order Placed', icon: Clock },
    { status: 'processing', label: 'Processing', icon: Package },
    { status: 'shipped', label: 'Shipped', icon: Truck },
    { status: 'delivered', label: 'Delivered', icon: CheckCircle },
  ];

  const getCurrentStatusIndex = (status: OrderStatus) => {
    return statusSteps.findIndex((step) => step.status === status);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-serif font-bold text-charcoal mb-4">Track Your Order</h1>
        <p className="text-gray-600">Enter your order ID to see its current status and details.</p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="mb-12">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Enter Order ID (e.g. UB-123456)"
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-gold bg-white"
            />
          </div>
          <Button type="submit" variant="primary" size="lg" className="px-8" disabled={isSearching}>
            {isSearching ? 'Searching...' : 'Track Now'}
          </Button>
        </div>
      </form>

      {/* Results */}
      {hasSearched && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-sm shadow-sm overflow-hidden"
        >
          {order ? (
            <div>
              {/* Order Status Header */}
              <div className="bg-charcoal text-white p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Order ID</p>
                    <h2 className="text-2xl font-mono font-bold">{order.id}</h2>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Status</p>
                    <p className="text-xl font-semibold text-gold capitalize">{order.status}</p>
                  </div>
                </div>
              </div>

              {/* Status Timeline */}
              <div className="p-6 md:p-8 border-b">
                <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center space-y-8 md:space-y-0">
                  {/* Progress Line */}
                  <div className="absolute left-4 md:left-0 top-0 md:top-1/2 w-0.5 md:w-full h-full md:h-0.5 bg-gray-100 -z-10 hidden md:block"></div>
                  
                  {statusSteps.map((step, index) => {
                    const currentIndex = getCurrentStatusIndex(order.status);
                    const isCompleted = index <= currentIndex;
                    const isCurrent = index === currentIndex;
                    const Icon = step.icon;

                    return (
                      <div key={step.status} className="flex md:flex-col items-center relative z-10 w-full md:w-auto">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                            isCompleted ? 'bg-gold border-gold text-white' : 'bg-white border-gray-200 text-gray-300'
                          } ${isCurrent ? 'ring-4 ring-gold/20' : ''}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="ml-4 md:ml-0 md:mt-3 text-left md:text-center">
                          <p className={`text-sm font-semibold ${isCompleted ? 'text-charcoal' : 'text-gray-400'}`}>
                            {step.label}
                          </p>
                          {isCurrent && (
                            <p className="text-[10px] text-gold font-bold uppercase tracking-tighter">Current Step</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Details */}
              <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-serif font-bold text-lg text-charcoal mb-4">Shipping Details</h3>
                  <div className="space-y-2 text-gray-600">
                    <p className="font-medium text-charcoal">{order.customer.fullName}</p>
                    <p>{order.customer.address}</p>
                    <p>{order.customer.city}, {order.customer.postalCode}</p>
                    <p>{order.customer.phone}</p>
                    <p>{order.customer.email}</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-charcoal mb-4">Order Summary</h3>
                  <div className="space-y-3">
                    {(order.items || []).map((item: any, idx: number) => {
                      const name = item.product?.name || item.name || 'Handcrafted Ensemble';
                      const price = item.product?.price ?? item.price ?? 0;
                      const quantity = item.quantity || 1;
                      const key = item.product?.id || item.id || `item-${idx}`;
                      return (
                        <div key={key} className="flex justify-between text-sm">
                          <span className="text-gray-600 line-clamp-1 flex-1 pr-4">
                            {name} x {quantity}
                          </span>
                          <span className="font-medium text-charcoal">
                            PKR {(price * quantity).toLocaleString()}
                          </span>
                        </div>
                      );
                    })}
                    <div className="border-t pt-3 mt-3 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Subtotal</span>
                        <span>PKR {order.subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Shipping</span>
                        <span>PKR {order.shipping.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between font-bold text-charcoal text-lg pt-2 border-t border-dashed">
                        <span>Total Amount</span>
                        <span>PKR {order.total.toLocaleString()}</span>
                      </div>
                      {order.paymentMethod === 'cod' ? (
                        <div className="flex justify-between text-sm font-semibold text-green-800 bg-green-50 p-2 rounded">
                          <span>Payment Mode: Cash on Delivery</span>
                          <span>Pay Full PKR {order.total.toLocaleString()} On Delivery</span>
                        </div>
                      ) : (
                        <>
                          <div className="flex justify-between text-sm font-semibold text-gold bg-gold/5 p-2 rounded">
                            <span>50% Advance (Deposit)</span>
                            <span>PKR {(order.advanceAmount ?? Math.ceil(order.total * 0.5)).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-sm text-gray-500 italic px-2">
                            <span>Remaining Balance on Delivery</span>
                            <span>PKR {(order.balanceAmount ?? Math.floor(order.total * 0.5)).toLocaleString()}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-serif font-bold text-charcoal mb-2">Order Not Found</h3>
              <p className="text-gray-600 mb-6">
                We couldn&apos;t find an order with ID &quot;{orderId}&quot;. Please check the ID and try again.
              </p>
              <Button onClick={() => setHasSearched(false)} variant="outline">
                Try Again
              </Button>
            </div>
          )}
        </motion.div>
      )}

      {/* Help Section */}
      {!hasSearched && (
        <div className="mt-12 text-center">
          <Link href="/contact" className="text-sm text-gray-500 hover:text-gold transition-colors underline underline-offset-4">
            Need help with your order? Contact Support
          </Link>
        </div>
      )}
    </div>
  );
}

export default function OrderTrackingPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 bg-ivory">
      <Suspense fallback={<div className="text-center pt-20">Loading...</div>}>
        <OrderTrackingContent />
      </Suspense>
    </main>
  );
}
