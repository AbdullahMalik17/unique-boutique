/**
 * AI Gateway & Provider Abstraction Types
 */

export type ModelProviderName = 'openai' | 'google' | 'openrouter' | 'anthropic' | 'local_nano' | 'fallback_mock';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface GenerationOptions {
  temperature?: number;
  maxTokens?: number;
  systemPrompt?: string;
  preferredProvider?: ModelProviderName;
  modelName?: string;
  tools?: Record<string, any>;
  conversationHistory?: ChatMessage[];
}

export interface AIExecutionMetrics {
  providerUsed: ModelProviderName;
  modelName: string;
  latencyMs: number;
  promptTokens?: number;
  completionTokens?: number;
  fallbackOccurred: boolean;
  attemptsCount: number;
}

export interface StandardAIResponse<T = any> {
  message: string;
  action: string;
  productIds: string[];
  quickReplies: string[];
  structuredData?: T;
  metrics: AIExecutionMetrics;
  rawText?: string;
}

export interface AIProvider {
  name: ModelProviderName;
  isAvailable(): boolean;
  generateText(prompt: string, options?: GenerationOptions): Promise<{ text: string; metrics: Partial<AIExecutionMetrics> }>;
  generateStructured<T>(prompt: string, schema: any, options?: GenerationOptions): Promise<{ object: T; text: string; metrics: Partial<AIExecutionMetrics> }>;
}
