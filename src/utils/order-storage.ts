import { CartItem } from '@/contexts/CartContext';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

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
  paymentMethod: 'bank-transfer' | 'cod' | 'credit-card';
  status: OrderStatus;
  createdAt: string;
}

const STORAGE_KEY = 'unique_boutique_orders';

// Save locally as fallback
export function saveOrderLocal(order: Order): void {
  const existingOrders = getAllOrdersLocal();
  const updatedOrders = [order, ...existingOrders];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedOrders));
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
  // Save locally as fallback
  saveOrderLocal(order);

  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });
    return response.ok;
  } catch (error) {
    console.error('Failed to save order to DB:', error);
    return false;
  }
}

export async function getOrderById(id: string): Promise<Order | undefined> {
  // Try DB first
  try {
    const response = await fetch(`/api/orders?id=${id}`);
    if (response.ok) {
      return await response.json();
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
