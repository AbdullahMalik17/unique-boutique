import { CartItem } from '@/contexts/CartContext';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export type PaymentMethod =
  | 'cod'
  | 'jazzcash'
  | 'easypaisa'
  | 'bank-transfer'
  | 'safepay'
  | 'stripe'
  | 'credit-card';

export interface PaymentDetails {
  mobileNumber?: string;
  transactionRef?: string;
  cnicLast6?: string;
  cardLast4?: string;
  bankName?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  advanceAmount: number;
  balanceAmount: number;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    notes?: string;
  };
  paymentMethod: PaymentMethod;
  paymentDetails?: PaymentDetails;
  status: OrderStatus;
  createdAt: string;
}

const STORAGE_KEY = 'unique_boutique_orders';

// Save locally as fallback
export function saveOrderLocal(order: Order): void {
  const existingOrders = getAllOrdersLocal();
  const updatedOrders = [order, ...existingOrders.filter(o => o.id !== order.id)];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedOrders));
  }
}

export function getAllOrdersLocal(): Order[] {
  if (typeof window === 'undefined') return [];
  const savedOrders = localStorage.getItem(STORAGE_KEY);
  if (!savedOrders) return [];
  try {
    return JSON.parse(savedOrders);
  } catch (error) {
    console.error('Failed to parse orders:', error);
    return [];
  }
}

export function getOrderByIdLocal(id: string): Order | undefined {
  const orders = getAllOrdersLocal();
  return orders.find((order) => order.id === id);
}

// DATABASE OPERATIONS
export async function saveOrder(order: Order): Promise<boolean> {
  // Always save locally first as resilient client fallback
  saveOrderLocal(order);

  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });

    if (response.ok) {
      return true;
    }

    console.warn('Database save returned non-200 status, order safely preserved locally.');
    // Return true since local persistence succeeded and customer flow must not be blocked
    return true;
  } catch (error) {
    console.error('Failed to save order to DB, preserved in local storage:', error);
    // Return true since order was preserved locally and user should see order confirmation
    return true;
  }
}

export async function getOrderById(id: string): Promise<Order | undefined> {
  // Try DB first
  try {
    const response = await fetch(`/api/orders?id=${encodeURIComponent(id)}`);
    if (response.ok) {
      const data = await response.json();
      if (data && data.id) {
        return data;
      }
    }
  } catch (error) {
    console.error('Failed to fetch order from DB:', error);
  }

  // Fallback to local
  return getOrderByIdLocal(id);
}

export function generateOrderId(): string {
  const prefix = 'UB';
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${prefix}-${timestamp}${random}`;
}
