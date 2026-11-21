/**
 * Enhanced useGeminiNano Hook
 * Provides optimistic UI updates, conversation memory, error recovery/retry, and context awareness.
 */

import { useState, useCallback, useRef } from 'react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  products?: any[];
  action?: string;
  quickReplies?: string[];
  failed?: boolean;
  retryPrompt?: string;
  retryContext?: Record<string, any>;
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

function createMessageId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function useGeminiNano() {
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [currentContext, setCurrentContext] = useState<Record<string, any>>({});
  const contextRef = useRef<Record<string, any>>({});
  const conversationRef = useRef<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  const inFlightRef = useRef(false);

  /**
   * Send message to AI Shopkeeper with optimistic user message rendering & retry support
   */
  const askGemini = useCallback(
    async (
      prompt: string,
      context: Record<string, any> = {},
      options: { isRetry?: boolean; replaceFailedId?: string } = {}
    ): Promise<AIResponse> => {
      const trimmedPrompt = prompt.trim();
      if (!trimmedPrompt || inFlightRef.current) {
        return {
          message: '',
          action: 'general_query',
          productIds: [],
          quickReplies: [],
          products: [],
          metadata: {
            budgetDetected: null,
            occasionDetected: null,
            styleDetected: null,
            confidence: 0,
          },
        };
      }

      inFlightRef.current = true;
      setLoading(true);

      const mergedContext = { ...contextRef.current, ...context };
      contextRef.current = mergedContext;
      setCurrentContext(mergedContext);

      // Optimistically render the user's message immediately (or clear previous failed error bubble on retry)
      if (options.isRetry && options.replaceFailedId) {
        setChatHistory((prev) => prev.filter((msg) => msg.id !== options.replaceFailedId));
      } else {
        const optimisticUserMessage: ChatMessage = {
          id: createMessageId('user'),
          role: 'user',
          content: trimmedPrompt,
          timestamp: new Date(),
        };
        setChatHistory((prev) => [...prev, optimisticUserMessage]);
      }

      try {
        const conversationHistory = conversationRef.current.map((msg) => ({
          role: msg.role,
          content: msg.content,
        }));

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 25000);

        let res: Response;
        try {
          res = await fetch('/api/ai/personal-shopper', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              prompt: trimmedPrompt,
              context: mergedContext,
              conversationHistory,
            }),
            signal: controller.signal,
          });
        } finally {
          clearTimeout(timeoutId);
        }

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

        const assistantMessage: ChatMessage = {
          id: createMessageId('assistant'),
          role: 'assistant',
          content: data.message,
          timestamp: new Date(),
          products: data.products || [],
          action: data.action,
          quickReplies: data.quickReplies || [],
        };

        setChatHistory((prev) => [...prev, assistantMessage]);

        // Update conversation reference (keep last 20 messages for context)
        conversationRef.current = [
          ...conversationRef.current,
          { role: 'user' as const, content: trimmedPrompt },
          { role: 'assistant' as const, content: String(data.message) },
        ].slice(-20);

        return data;
      } catch (error) {
        console.error('AI Shopkeeper Error:', error);

        const errorMessage: ChatMessage = {
          id: createMessageId('error'),
          role: 'assistant',
          content:
            'Assalam-o-Alaikum! I could not reach our live styling desk just now. You can retry your question below or connect directly with our Master Craftsman on WhatsApp (+92 323 0723602).',
          timestamp: new Date(),
          failed: true,
          retryPrompt: trimmedPrompt,
          retryContext: mergedContext,
          quickReplies: [
            'Connect on WhatsApp (+92 323 0723602)',
            'Browse Gota Collection',
            'Browse Mukesh Collection',
          ],
        };

        setChatHistory((prev) => [...prev, errorMessage]);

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
        inFlightRef.current = false;
        setLoading(false);
      }
    },
    []
  );

  /**
   * Retry a failed assistant turn without duplicating the user bubble
   */
  const retryMessage = useCallback(
    async (failedMessageId: string, prompt: string, context: Record<string, any> = {}) => {
      return await askGemini(prompt, context, {
        isRetry: true,
        replaceFailedId: failedMessageId,
      });
    },
    [askGemini]
  );

  /**
   * Quick product inquiry
   */
  const askAboutProduct = useCallback(
    async (productId: string): Promise<AIResponse> => {
      return await askGemini(
        `Tell me more about product ID ${productId} and similar options`,
        { focusedProduct: productId }
      );
    },
    [askGemini]
  );

  /**
   * Get recommendations for occasion
   */
  const askForOccasion = useCallback(
    async (occasion: string, budget?: number): Promise<AIResponse> => {
      const prompt = budget
        ? `I need outfits for a ${occasion}. My budget is around PKR ${budget.toLocaleString()}.`
        : `I need outfits for a ${occasion}.`;

      return await askGemini(prompt, { occasion, budget });
    },
    [askGemini]
  );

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
  const updateContext = useCallback((newContext: Record<string, any>) => {
    const merged = { ...contextRef.current, ...newContext };
    contextRef.current = merged;
    setCurrentContext(merged);
  }, []);

  return {
    askGemini,
    retryMessage,
    askAboutProduct,
    askForOccasion,
    clearHistory,
    updateContext,
    loading,
    chatHistory,
    currentContext,
  };
}
