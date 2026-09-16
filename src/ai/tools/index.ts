/**
 * Strict Schema-Validated AI Tool System
 */

import { z } from 'zod';
import { products, Product } from '@/data/products';

export interface ToolExecutionResult<T = any> {
  success: boolean;
  toolName: string;
  data: T;
  message: string;
}

// 1. Search Products Schema
export const SearchProductsSchema = z.object({
  query: z.string().optional().describe('Text search query matching name, fabric, or work type'),
  category: z.enum(['all', 'gota', 'mukesh', 'karahi', 'mixed']).optional().describe('Product category filter'),
  minPrice: z.number().min(0).optional().describe('Minimum budget constraint in PKR'),
  maxPrice: z.number().min(0).optional().describe('Maximum budget constraint in PKR'),
  occasion: z.string().optional().describe('Target occasion (e.g. Wedding, Barat, Mehndi, Eid, Formal)'),
});

// 2. Get Product Details Schema
export const GetProductDetailsSchema = z.object({
  productId: z.string().describe('Unique ID of the product'),
});

// 3. Filter Products Schema
export const FilterProductsSchema = z.object({
  fabric: z.string().optional(),
  workType: z.string().optional(),
  inStockOnly: z.boolean().default(true),
});

// 4. Cart Calculation Schema
export const CalculateCartSchema = z.object({
  productIds: z.array(z.string()).describe('Array of product IDs in cart'),
});

// 5. Order Tracking Schema
export const TrackOrderSchema = z.object({
  orderId: z.string().describe('Order tracking reference number'),
});

/**
 * Execute search_products tool
 */
export function searchProductsTool(args: z.infer<typeof SearchProductsSchema>): ToolExecutionResult<Product[]> {
  const { query, category, minPrice, maxPrice, occasion } = args;

  let results = products.filter(p => p.inStock);

  if (query) {
    const searchLower = query.toLowerCase();
    results = results.filter(
      p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.fabric.toLowerCase().includes(searchLower) ||
        p.category.toLowerCase().includes(searchLower) ||
        (p.workType && p.workType.toLowerCase().includes(searchLower))
    );
  }

  if (category && category !== 'all') {
    results = results.filter(p => p.category === category);
  }

  if (minPrice !== undefined) {
    results = results.filter(p => p.price >= minPrice);
  }

  if (maxPrice !== undefined) {
    results = results.filter(p => p.price <= maxPrice);
  }

  if (occasion) {
    const occLower = occasion.toLowerCase();
    results = results.filter(
      p =>
        (p.occasion && p.occasion.toLowerCase().includes(occLower)) ||
        ((occLower.includes('wedding') || occLower.includes('bridal') || occLower.includes('barat')) &&
          (p.collection?.toLowerCase().includes('bridal') ||
            p.name.toLowerCase().includes('bridal') ||
            p.description.toLowerCase().includes('bridal') ||
            p.occasion?.toLowerCase().includes('wedding')))
    );
  }

  return {
    success: true,
    toolName: 'search_products',
    data: results.slice(0, 10),
    message: `Found ${results.length} products matching your criteria`,
  };
}

/**
 * Execute get_product_details tool
 */
export function getProductDetailsTool(args: z.infer<typeof GetProductDetailsSchema>): ToolExecutionResult<Product | null> {
  const product = products.find(p => p.id === args.productId);
  return {
    success: !!product,
    toolName: 'get_product_details',
    data: product || null,
    message: product ? `Retrieved details for ${product.name}` : `Product ID ${args.productId} not found`,
  };
}

/**
 * Execute calculate_cart tool
 */
export function calculateCartTool(args: z.infer<typeof CalculateCartSchema>): ToolExecutionResult<{ items: Product[]; total: number; count: number }> {
  const matched = args.productIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const total = matched.reduce((sum, p) => sum + p.price, 0);

  return {
    success: true,
    toolName: 'calculate_cart',
    data: {
      items: matched,
      total,
      count: matched.length,
    },
    message: `Cart contains ${matched.length} item(s) totaling Rs. ${total.toLocaleString()}`,
  };
}

/**
 * Execute track_order tool
 */
export function trackOrderTool(args: z.infer<typeof TrackOrderSchema>): ToolExecutionResult<any> {
  return {
    success: true,
    toolName: 'track_order',
    data: {
      orderId: args.orderId,
      status: 'In Master Craftsmanship',
      craftsmanLocation: 'Bahawalpur Studio',
      estimatedCompletion: '2-4 Weeks',
    },
    message: `Order #${args.orderId} is currently being handcrafted in our Bahawalpur workshop.`,
  };
}

/**
 * Tool Registry Map
 */
export const aiTools = {
  search_products: {
    description: 'Search boutique products by query, category, price range, or occasion',
    schema: SearchProductsSchema,
    execute: searchProductsTool,
  },
  get_product_details: {
    description: 'Retrieve detailed fabric, pricing, and work specifications for a specific product ID',
    schema: GetProductDetailsSchema,
    execute: getProductDetailsTool,
  },
  calculate_cart: {
    description: 'Calculate subtotal and item breakdown for selected product IDs',
    schema: CalculateCartSchema,
    execute: calculateCartTool,
  },
  track_order: {
    description: 'Track handcrafted order status by order ID',
    schema: TrackOrderSchema,
    execute: trackOrderTool,
  },
};
