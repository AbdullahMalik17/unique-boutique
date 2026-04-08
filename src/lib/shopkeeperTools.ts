/**
 * AI Shopkeeper Tools
 * Tool calling support for cart, orders, and product browsing
 */

import { products, Product } from '@/data/products';

export interface ToolResult {
  success: boolean;
  data: any;
  message: string;
}

/**
 * Tool: Get product details by ID
 */
export function getProductTool(productId: string): ToolResult {
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return {
      success: false,
      data: null,
      message: `Product with ID ${productId} not found`,
    };
  }

  return {
    success: true,
    data: product,
    message: `Found: ${product.name}`,
  };
}

/**
 * Tool: Search products by query
 */
export function searchProductsTool(
  query: string,
  filters?: {
    category?: string;
    maxPrice?: number;
    minPrice?: number;
    occasion?: string;
    inStock?: boolean;
  }
): ToolResult {
  let results = products.filter(p => p.inStock);

  // Text search
  if (query) {
    const searchLower = query.toLowerCase();
    results = results.filter(
      p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.fabric.toLowerCase().includes(searchLower) ||
        p.category.toLowerCase().includes(searchLower) ||
        (p.occasion && p.occasion.toLowerCase().includes(searchLower)) ||
        (p.color && p.color.toLowerCase().includes(searchLower))
    );
  }

  // Apply filters
  if (filters?.category && filters.category !== 'all') {
    results = results.filter(p => p.category === filters.category);
  }

  if (filters?.maxPrice) {
    results = results.filter(p => p.price <= filters.maxPrice!);
  }

  if (filters?.minPrice) {
    results = results.filter(p => p.price >= filters.minPrice!);
  }

  if (filters?.occasion) {
    results = results.filter(
      p => p.occasion && p.occasion.toLowerCase().includes(filters.occasion!.toLowerCase())
    );
  }

  if (filters?.inStock) {
    results = results.filter(p => p.inStock);
  }

  return {
    success: true,
    data: results.slice(0, 10), // Limit to 10 results
    message: `Found ${results.length} products`,
  };
}

/**
 * Tool: Get products by category
 */
export function getProductsByCategoryTool(category: string): ToolResult {
  const categoryProducts = products.filter(
    p => p.category === category && p.inStock
  );

  if (categoryProducts.length === 0) {
    return {
      success: false,
      data: [],
      message: `No products found in ${category} category`,
    };
  }

  return {
    success: true,
    data: categoryProducts,
    message: `Found ${categoryProducts.length} products in ${category}`,
  };
}

/**
 * Tool: Get products by occasion
 */
export function getProductsByOccasionTool(occasion: string): ToolResult {
  const occasionProducts = products.filter(
    p => p.inStock && p.occasion && p.occasion.toLowerCase().includes(occasion.toLowerCase())
  );

  if (occasionProducts.length === 0) {
    return {
      success: false,
      data: [],
      message: `No products found for ${occasion}`,
    };
  }

  return {
    success: true,
    data: occasionProducts,
    message: `Found ${occasionProducts.length} products for ${occasion}`,
  };
}

/**
 * Tool: Get price range products
 */
export function getProductsByPriceRangeTool(
  minPrice: number,
  maxPrice: number
): ToolResult {
  const priceProducts = products.filter(
    p => p.inStock && p.price >= minPrice && p.price <= maxPrice
  );

  if (priceProducts.length === 0) {
    return {
      success: false,
      data: [],
      message: `No products found in price range PKR ${minPrice.toLocaleString()} - ${maxPrice.toLocaleString()}`,
    };
  }

  return {
    success: true,
    data: priceProducts,
    message: `Found ${priceProducts.length} products in your budget range`,
  };
}

/**
 * Tool: Get featured products
 */
export function getFeaturedProductsTool(): ToolResult {
  const featuredProducts = products.filter(p => p.featured && p.inStock);

  return {
    success: true,
    data: featuredProducts,
    message: `Here are our featured products`,
  };
}

/**
 * Tool: Get similar products by product ID
 */
export function getSimilarProductsTool(productId: string): ToolResult {
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return {
      success: false,
      data: null,
      message: `Product with ID ${productId} not found`,
    };
  }

  // Find similar products by category and price range
  const similarProducts = products.filter(
    p =>
      p.id !== productId &&
      p.inStock &&
      (p.category === product.category ||
        Math.abs(p.price - product.price) / product.price < 0.3)
  ).slice(0, 4);

  return {
    success: true,
    data: {
      original: product,
      similar: similarProducts,
    },
    message: `Found ${similarProducts.length} similar products to ${product.name}`,
  };
}

/**
 * Tool: Get cart information (placeholder - integrate with actual cart system)
 */
export function getCartInfoTool(cartItems?: string[]): ToolResult {
  if (!cartItems || cartItems.length === 0) {
    return {
      success: true,
      data: { items: [], total: 0 },
      message: 'Your cart is currently empty',
    };
  }

  const cartProducts = cartItems
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  const total = cartProducts.reduce((sum, p) => sum + (p?.price || 0), 0);

  return {
    success: true,
    data: {
      items: cartProducts,
      total,
      itemCount: cartProducts.length,
    },
    message: `You have ${cartProducts.length} item(s) in your cart`,
  };
}

/**
 * Tool: Get order tracking info (placeholder - integrate with actual order system)
 */
export function trackOrderTool(orderId?: string): ToolResult {
  if (!orderId) {
    return {
      success: false,
      data: null,
      message: 'Please provide your order number to track',
    };
  }

  // Placeholder - integrate with actual order tracking system
  return {
    success: true,
    data: {
      orderId,
      status: 'In Production',
      estimatedDelivery: '2-4 weeks',
      message: `Your order ${orderId} is currently being handcrafted with care`,
    },
    message: `Order ${orderId} is in production`,
  };
}

/**
 * Tool: Get brand/craft information
 */
export function getBrandInfoTool(): ToolResult {
  return {
    success: true,
    data: {
      name: 'Unique Boutique',
      location: 'Bahawalpur, Pakistan',
      specialization: 'Handcrafted Gota, Mukesh, Karahi, and Mixed embroidery work',
      heritage: 'Traditional Pakistani craftsmanship passed down through generations',
      contact: {
        email: 'uniqueboutique.pk@gmail.com',
        phone: '+92-323-0723602',
        instagram: '@uni.queboutique1',
      },
    },
    message: 'Learn more about Unique Boutique',
  };
}

/**
 * Tool Registry - Maps tool names to functions
 */
export const toolRegistry = {
  get_product: getProductTool,
  search_products: searchProductsTool,
  get_by_category: getProductsByCategoryTool,
  get_by_occasion: getProductsByOccasionTool,
  get_by_price_range: getProductsByPriceRangeTool,
  get_featured: getFeaturedProductsTool,
  get_similar: getSimilarProductsTool,
  get_cart_info: getCartInfoTool,
  track_order: trackOrderTool,
  get_brand_info: getBrandInfoTool,
};

export type ToolName = keyof typeof toolRegistry;

/**
 * Execute a tool by name
 */
export function executeTool(
  toolName: ToolName,
  ...args: any[]
): ToolResult {
  const toolFn = toolRegistry[toolName];
  
  if (!toolFn) {
    return {
      success: false,
      data: null,
      message: `Unknown tool: ${toolName}`,
    };
  }

  try {
    return (toolFn as any)(...args);
  } catch (error: any) {
    return {
      success: false,
      data: null,
      message: `Tool execution failed: ${error.message}`,
    };
  }
}
