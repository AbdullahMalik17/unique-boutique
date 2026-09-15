/**
 * Multi-Model AI Gateway & Intelligent Router
 */

import { google } from '@ai-sdk/google';
import { generateObject, generateText } from 'ai';
import OpenAI from 'openai';
import { apiKeyRotation } from '@/lib/apiKeyRotation';
import { aiLogger } from '../observability/logger';
import {
  AIProvider,
  GenerationOptions,
  ModelProviderName,
  StandardAIResponse,
  AIExecutionMetrics,
} from './types';

export class ModelRouter {
  /**
   * Primary entry point to generate structured AI response with multi-provider fallback
   */
  async generateStructuredResponse<T>(
    agentName: string,
    prompt: string,
    schema: any,
    options: GenerationOptions = {}
  ): Promise<{ object: T; metrics: AIExecutionMetrics }> {
    const startTime = Date.now();
    let attemptsCount = 0;
    let fallbackOccurred = false;

    // Determine Provider Execution Order
    const providersToTry: ModelProviderName[] = [];
    if (options.preferredProvider) {
      providersToTry.push(options.preferredProvider);
    }
    // Default chain: OpenRouter (if key provided) -> Google Gemini -> OpenAI -> Fallback Mock
    if (process.env.OPENROUTER_API_KEY && !providersToTry.includes('openrouter')) {
      providersToTry.push('openrouter');
    }
    if (!providersToTry.includes('google')) providersToTry.push('google');
    if (!providersToTry.includes('openai')) providersToTry.push('openai');

    for (const providerName of providersToTry) {
      attemptsCount++;
      try {
        if (providerName === 'google') {
          const res = await this.executeGeminiStructured<T>(prompt, schema, options);
          const latencyMs = Date.now() - startTime;

          aiLogger.logEvent({
            agentName,
            provider: 'google',
            model: options.modelName || process.env.GEMINI_MODEL || 'gemini-2.0-flash',
            latencyMs,
            success: true,
            fallbackTriggered: fallbackOccurred,
          });

          return {
            object: res,
            metrics: {
              providerUsed: 'google',
              modelName: options.modelName || process.env.GEMINI_MODEL || 'gemini-2.0-flash',
              latencyMs,
              fallbackOccurred,
              attemptsCount,
            },
          };
        }

        if (providerName === 'openrouter' && process.env.OPENROUTER_API_KEY) {
          const res = await this.executeOpenRouterStructured<T>(prompt, schema, options);
          const latencyMs = Date.now() - startTime;
          const modelName = options.modelName || process.env.OPENROUTER_MODEL || 'google/gemini-2.0-flash-001';

          aiLogger.logEvent({
            agentName,
            provider: 'openrouter',
            model: modelName,
            latencyMs,
            success: true,
            fallbackTriggered: fallbackOccurred,
          });

          return {
            object: res,
            metrics: {
              providerUsed: 'openrouter',
              modelName,
              latencyMs,
              fallbackOccurred,
              attemptsCount,
            },
          };
        }

        if (providerName === 'openai' && process.env.OPENAI_API_KEY) {
          fallbackOccurred = true;
          const res = await this.executeOpenAIStructured<T>(prompt, schema, options);
          const latencyMs = Date.now() - startTime;

          aiLogger.logEvent({
            agentName,
            provider: 'openai',
            model: options.modelName || 'gpt-4o-mini',
            latencyMs,
            success: true,
            fallbackTriggered: true,
          });

          return {
            object: res,
            metrics: {
              providerUsed: 'openai',
              modelName: options.modelName || 'gpt-4o-mini',
              latencyMs,
              fallbackOccurred: true,
              attemptsCount,
            },
          };
        }
      } catch (err: any) {
        fallbackOccurred = true;
        console.warn(`[AI Router] Provider '${providerName}' failed:`, err?.message || err);
        aiLogger.logEvent({
          agentName,
          provider: providerName,
          model: 'unknown',
          latencyMs: Date.now() - startTime,
          success: false,
          error: err?.message || String(err),
        });
      }
    }

    // Degraded Fallback execution
    const latencyMs = Date.now() - startTime;
    return {
      object: this.generateDegradedFallback<T>(prompt),
      metrics: {
        providerUsed: 'fallback_mock',
        modelName: 'offline-degraded-fallback',
        latencyMs,
        fallbackOccurred: true,
        attemptsCount,
      },
    };
  }

  /**
   * Execute Google Gemini model via Vercel AI SDK
   */
  private async executeGeminiStructured<T>(
    prompt: string,
    schema: any,
    options: GenerationOptions
  ): Promise<T> {
    const apiKey = apiKeyRotation.getCurrentKey() || process.env.GOOGLE_GENERATIVE_AI_API_KEY || '';
    if (!apiKey) {
      throw new Error('No Google Gemini API key available');
    }
    process.env.GOOGLE_GENERATIVE_AI_API_KEY = apiKey;

    const modelName = options.modelName || process.env.GEMINI_MODEL || 'gemini-2.0-flash';
    const model = google(modelName);

    try {
      const result = await generateObject({
        model,
        schema,
        system: options.systemPrompt,
        prompt,
        temperature: options.temperature ?? 0.7,
        maxOutputTokens: options.maxTokens ?? 2000,
      });

      apiKeyRotation.reportSuccess();
      return result.object as T;
    } catch (error: any) {
      apiKeyRotation.reportFailure(error);
      throw error;
    }
  }

  /**
   * Execute OpenAI model via OpenAI SDK
   */
  private async executeOpenAIStructured<T>(
    prompt: string,
    schema: any,
    options: GenerationOptions
  ): Promise<T> {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new Error('OPENAI_API_KEY missing');

    const openai = new OpenAI({ apiKey });
    const modelName = options.modelName || 'gpt-4o-mini';

    const messages: any[] = [];
    if (options.systemPrompt) {
      messages.push({ role: 'system', content: options.systemPrompt });
    }
    messages.push({ role: 'user', content: prompt });

    const completion = await openai.chat.completions.create({
      model: modelName,
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 2000,
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0]?.message?.content || '{}';
    return JSON.parse(content) as T;
  }

  /**
   * Execute OpenRouter model via OpenAI SDK (OpenAI-compatible)
   */
  private async executeOpenRouterStructured<T>(
    prompt: string,
    schema: any,
    options: GenerationOptions
  ): Promise<T> {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) throw new Error('OPENROUTER_API_KEY missing');

    const openai = new OpenAI({
      apiKey,
      baseURL: 'https://openrouter.ai/api/v1',
      defaultHeaders: {
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'https://unique-boutique.vercel.app',
        'X-Title': 'Unique Boutique AI Atelier',
      },
    });

    const modelName = options.modelName || process.env.OPENROUTER_MODEL || 'google/gemini-2.0-flash-001';

    const messages: any[] = [];
    if (options.systemPrompt) {
      messages.push({ role: 'system', content: options.systemPrompt });
    }
    messages.push({ role: 'user', content: prompt });

    const completion = await openai.chat.completions.create({
      model: modelName,
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 2000,
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0]?.message?.content || '{}';
    return JSON.parse(content) as T;
  }

  /**
   * Generate offline degraded fallback data when all APIs fail
   */
  private generateDegradedFallback<T>(prompt: string): T {
    return {
      message: "Assalam-o-Alaikum! I'm operating in offline mode right now, but I can still present our handcrafted Gota and Mukesh collections.",
      action: 'recommend_products',
      productIds: ['1', '2', '3'],
      quickReplies: ['View Barat collection', 'View Gota work', 'Contact boutique via WhatsApp'],
      metadata: {
        budgetDetected: null,
        occasionDetected: null,
        styleDetected: null,
        confidence: 0.4,
      },
    } as unknown as T;
  }
}

export const modelRouter = new ModelRouter();
