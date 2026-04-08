/**
 * Utilities for the Gemini Nano / AI Agents
 */

/**
 * Cleans the AI response of markdown artifacts if needed
 */
export function cleanAIResponse(text: string): string {
  // Currently just returns the text, but can be used for complex filtering
  return text.trim();
}

/**
 * Format currency for AI context
 */
export function formatPKR(amount: number): string {
  return `Rs. ${amount.toLocaleString()}`;
}

/**
 * Shorten description for AI context to save tokens
 */
export function summarizeProduct(product: any): string {
  return `${product.name} (${formatPKR(product.price)}) - ${product.fabric} - ${product.category}`;
}
