/**
 * Enhanced useGeminiNano Hook
 * Provides conversation memory, streaming support, and context awareness
 */

import { useState, useCallback, useRef } from 'react';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  products?: any[];
  action?: string;
  quickReplies?: string[];
}

export interface AIResponse {
  message: string;
  action: string;
  productIds: string[];
  quickReplies: string[];
  products: any[];
  metadata: {
    budgetDetected: number | null;
    occasionDetected: string | null;
    styleDetected: string | null;
    confidence: number;
  };
}

export function useGeminiNano() {
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [currentContext, setCurrentContext] = useState<any>({});
  const conversationRef = useRef<any[]>([]);

  /**
   * Send message to AI Shopkeeper with conversation memory
   */
  const askGemini = useCallback(async (
    prompt: string,
    context: any = {}
  ): Promise<AIResponse> => {
    setLoading(true);

    try {
      // Update context
      setCurrentContext((prev: any) => ({ ...prev, ...context }));

      // Prepare conversation history for API
      const conversationHistory = conversationRef.current.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const res = await fetch('/api/ai/personal-shopper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          context: { ...currentContext, ...context },
          conversationHistory,
        }),
      });

      let data: any = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (!res.ok && !data?.message) {
        throw new Error(`API request failed with status ${res.status}`);
      }

      if (!data || !data.message) {
        throw new Error('Invalid response structure received from styling agent');
      }

      // Update conversation memory
      const userMessage: ChatMessage = {
        role: 'user',
        content: prompt,
        timestamp: new Date(),
      };

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: data.message,
        timestamp: new Date(),
        products: data.products || [],
        action: data.action,
        quickReplies: data.quickReplies || [],
      };

      setChatHistory((prev) => [...prev, userMessage, assistantMessage]);

      // Update conversation reference (keep last 20 messages for context)
      conversationRef.current = [
        ...conversationRef.current,
        { role: 'user', content: prompt },
        { role: 'assistant', content: data.message },
      ].slice(-20);

      return data;
    } catch (error) {
      console.error('AI Shopkeeper Error:', error);

      const errorMessage: ChatMessage = {
        role: 'assistant',
        content:
          "Assalam-o-Alaikum! I am having trouble connecting to our live styling servers at the moment. Please connect directly with our Master Craftsman on WhatsApp (+92 323 0723602) for immediate consultation, or try again in a few moments.",
        timestamp: new Date(),
        quickReplies: [
          'Connect on WhatsApp (+92 323 0723602)',
          'Browse Gota Collection',
          'Browse Mukesh Collection',
        ],
      };

      setChatHistory((prev) => [
        ...prev,
        {
          role: 'user',
          content: prompt,
          timestamp: new Date(),
        },
        errorMessage,
      ]);

      return {
        message: errorMessage.content,
        action: 'general_query',
        productIds: [],
        quickReplies: errorMessage.quickReplies || [],
        products: [],
        metadata: {
          budgetDetected: null,
          occasionDetected: null,
          styleDetected: null,
          confidence: 0,
        },
      };
    } finally {
      setLoading(false);
    }
  }, [currentContext]);

  /**
   * Quick product inquiry
   */
  const askAboutProduct = useCallback(async (productId: string): Promise<AIResponse> => {
    return await askGemini(
      `Tell me more about product ID ${productId} and similar options`,
      { focusedProduct: productId }
    );
  }, [askGemini]);

  /**
   * Get recommendations for occasion
   */
  const askForOccasion = useCallback(async (
    occasion: string,
    budget?: number
  ): Promise<AIResponse> => {
    const prompt = budget
      ? `I need outfits for a ${occasion}. My budget is around PKR ${budget.toLocaleString()}.`
      : `I need outfits for a ${occasion}.`;

    return await askGemini(prompt, { occasion, budget });
  }, [askGemini]);

  /**
   * Clear conversation history
   */
  const clearHistory = useCallback(() => {
    setChatHistory([]);
    conversationRef.current = [];
  }, []);

  /**
   * Update context without sending a message
   */
  const updateContext = useCallback((newContext: any) => {
    setCurrentContext((prev: any) => ({ ...prev, ...newContext }));
  }, []);

  return {
    askGemini,
    askAboutProduct,
    askForOccasion,
    clearHistory,
    updateContext,
    loading,
    chatHistory,
    currentContext,
  };
}
