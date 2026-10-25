/**
 * Multi-Model AI Gateway & Intelligent Router
 * Supports Google Gemini (via explicit key & createGoogleGenerativeAI), OpenRouter, Anthropic Claude, OpenAI,
 * with intelligent catalog-grounded fallback.
 */

import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { generateObject, generateText } from 'ai';
import OpenAI from 'openai';
import { apiKeyRotation } from '@/lib/apiKeyRotation';
import { aiLogger } from '../observability/logger';
import { products } from '@/data/products';
import {
  AIProvider,
  GenerationOptions,
  ModelProviderName,
  StandardAIResponse,
  AIExecutionMetrics,
} from './types';

/**
 * Robust JSON extractor and parser
 * Strips reasoning tokens (<think>...</think>), markdown code fences (```json),
 * and extracts the core JSON object safely.
 */
export function extractAndParseJson<T>(rawText: string, fallback?: T): T {
  if (!rawText) {
    if (fallback) return fallback;
    throw new Error('Empty text received from model');
  }

  // 1. Remove reasoning tags from thinking models (e.g. DeepSeek R1)
  let cleaned = rawText.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();

  // 2. Strip markdown code block wrappers
  cleaned = cleaned.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();

  // 3. Extract between first '{' and last '}'
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  try {
    return JSON.parse(cleaned) as T;
  } catch (err: any) {
    // Attempt removing trailing commas before closing braces/brackets
    const withoutTrailingCommas = cleaned.replace(/,\s*([}\]])/g, '$1');
    try {
      return JSON.parse(withoutTrailingCommas) as T;
    } catch {
      if (fallback) return fallback;
      throw new Error(`Failed to parse AI JSON: ${err?.message || err}. Snippet: ${cleaned.slice(0, 120)}`);
    }
  }
}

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

    // Provider priority order:
    // 1. OpenRouter (if OPENROUTER_API_KEY set)
    // 2. Google Gemini (if GEMINI_API_KEY or GOOGLE_GENERATIVE_AI_API_KEY set)
    // 3. Anthropic Claude (if ANTHROPIC_API_KEY set)
    // 4. OpenAI (if OPENAI_API_KEY set)
    if (process.env.OPENROUTER_API_KEY && !providersToTry.includes('openrouter')) {
      providersToTry.push('openrouter');
    }
    if (!providersToTry.includes('google')) {
      providersToTry.push('google');
    }
    if (process.env.ANTHROPIC_API_KEY && !providersToTry.includes('anthropic')) {
      providersToTry.push('anthropic');
    }
    if (process.env.OPENAI_API_KEY && !providersToTry.includes('openai')) {
      providersToTry.push('openai');
    }

    for (const providerName of providersToTry) {
      attemptsCount++;
      try {
        if (providerName === 'google') {
          const res = await this.executeGeminiStructured<T>(prompt, schema, options);
          const latencyMs = Date.now() - startTime;
          const modelName = options.modelName || process.env.GEMINI_MODEL || 'gemini-2.5-flash';

          aiLogger.logEvent({
            agentName,
            provider: 'google',
            model: modelName,
            latencyMs,
            success: true,
            fallbackTriggered: fallbackOccurred,
          });

          return {
            object: res,
            metrics: {
              providerUsed: 'google',
              modelName,
              latencyMs,
              fallbackOccurred,
              attemptsCount,
            },
          };
        }

        if (providerName === 'openrouter' && process.env.OPENROUTER_API_KEY) {
          const res = await this.executeOpenRouterStructured<T>(prompt, schema, options);
          const latencyMs = Date.now() - startTime;
          const modelName = options.modelName || process.env.OPENROUTER_MODEL || 'google/gemini-2.5-flash';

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

        if (providerName === 'anthropic' && process.env.ANTHROPIC_API_KEY) {
          const res = await this.executeAnthropicStructured<T>(prompt, schema, options);
          const latencyMs = Date.now() - startTime;
          const modelName = options.modelName || process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022';

          aiLogger.logEvent({
            agentName,
            provider: 'anthropic',
            model: modelName,
            latencyMs,
            success: true,
            fallbackTriggered: fallbackOccurred,
          });

          return {
            object: res,
            metrics: {
              providerUsed: 'anthropic',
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

    // Grounded Catalog Fallback execution when external AI providers fail or keys are absent
    const latencyMs = Date.now() - startTime;
    return {
      object: this.generateDegradedFallback<T>(prompt),
      metrics: {
        providerUsed: 'fallback_mock',
        modelName: 'grounded-catalog-fallback',
        latencyMs,
        fallbackOccurred: true,
        attemptsCount,
      },
    };
  }

  /**
   * Execute Google Gemini model via Vercel AI SDK with dynamic key injection and text fallback
   */
  private async executeGeminiStructured<T>(
    prompt: string,
    schema: any,
    options: GenerationOptions
  ): Promise<T> {
    const rawKey =
      apiKeyRotation.getCurrentKey() ||
      process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
      process.env.GEMINI_API_KEY ||
      '';

    const apiKey = rawKey.trim().replace(/^["']|["']$/g, '');

    if (!apiKey) {
      throw new Error('No Google Gemini API key available in environment');
    }

    const google = createGoogleGenerativeAI({ apiKey });
    
    // Modern Gemini model candidate sequence: prioritize 2.5-flash -> 1.5-flash
    const candidateModels = Array.from(
      new Set([
        options.modelName,
        process.env.GEMINI_MODEL,
        'gemini-2.5-flash',
        'gemini-1.5-flash',
        'gemini-2.0-flash',
      ].filter(Boolean) as string[])
    );

    let lastError: any = null;

    for (const modelName of candidateModels) {
      try {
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
        } catch (schemaErr: any) {
          // Schema enforcement issue or structured output unsupported on specific endpoint;
          // fall back to generateText with extractAndParseJson
          const textResult = await generateText({
            model,
            system: `${options.systemPrompt || ''}\n\nIMPORTANT: Return ONLY a valid, raw JSON object conforming strictly to the requested schema. Do not include markdown ticks (\`\`\`).`,
            prompt,
            temperature: options.temperature ?? 0.7,
            maxOutputTokens: options.maxTokens ?? 2000,
          });

          const parsed = extractAndParseJson<T>(textResult.text);
          apiKeyRotation.reportSuccess();
          return parsed;
        }
      } catch (err: any) {
        lastError = err;
        const msg = String(err?.message || err);
        // If it's a 404 (model not found), proceed to try the next model candidate
        if (msg.includes('404') || msg.includes('not found') || msg.includes('unsupported')) {
          console.warn(`[Gemini Model] Model '${modelName}' not available, trying next candidate...`);
          continue;
        }
        // If auth error or rate limit, report and rethrow
        apiKeyRotation.reportFailure(err);
        throw err;
      }
    }

    apiKeyRotation.reportFailure(lastError);
    throw lastError || new Error('All Gemini model candidates exhausted');
  }

  /**
   * Execute Anthropic Claude model via Anthropic Messages API
   */
  private async executeAnthropicStructured<T>(
    prompt: string,
    schema: any,
    options: GenerationOptions
  ): Promise<T> {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) throw new Error('ANTHROPIC_API_KEY missing');

    const modelName = options.modelName || process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022';
    const system = `${options.systemPrompt || ''}\n\nCRITICAL: Return ONLY a valid JSON object matching the requested schema. No conversational filler, no code blocks.`;

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: modelName,
        max_tokens: options.maxTokens || 2000,
        system,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Anthropic API error ${res.status}: ${errText}`);
    }

    const data = await res.json();
    const rawText = data.content?.[0]?.text || '{}';
    const cleanJson = rawText.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJson) as T;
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
    return extractAndParseJson<T>(content);
  }

  /**
   * Execute OpenRouter model via OpenAI SDK (OpenAI-compatible)
   * Supports auto-fallback between primary and free tier models, and handles response_format rejections.
   */
  private async executeOpenRouterStructured<T>(
    prompt: string,
    schema: any,
    options: GenerationOptions
  ): Promise<T> {
    const rawKey = process.env.OPENROUTER_API_KEY || '';
    const apiKey = rawKey.trim().replace(/^["']|["']$/g, '');
    if (!apiKey) throw new Error('OPENROUTER_API_KEY missing');

    const openai = new OpenAI({
      apiKey,
      baseURL: 'https://openrouter.ai/api/v1',
      defaultHeaders: {
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'https://uniqueboutique1.vercel.app',
        'X-Title': 'Unique Boutique AI Atelier',
      },
    });

    // Priority sequence of models: User preference -> Gemini 2.5 Flash -> Flash Lite -> Free models
    const modelCandidates = Array.from(
      new Set([
        options.modelName,
        process.env.OPENROUTER_MODEL,
        'google/gemini-2.5-flash',
        'google/gemini-2.5-flash-lite',
        'google/gemma-4-31b-it:free',
        'meta-llama/llama-3.3-70b-instruct:free',
      ].filter(Boolean) as string[])
    );

    const systemPrompt = `${options.systemPrompt || ''}\n\nCRITICAL: You must return ONLY a single valid raw JSON object matching the requested schema. Do not include markdown ticks (\`\`\`), code fences, or explanatory text.`;

    const messages: any[] = [];
    messages.push({ role: 'system', content: systemPrompt });
    messages.push({ role: 'user', content: prompt });

    let lastError: any = null;

    for (const modelName of modelCandidates) {
      try {
        let completion;
        try {
          // Attempt with json_object response_format
          completion = await openai.chat.completions.create({
            model: modelName,
            messages,
            temperature: options.temperature ?? 0.7,
            max_tokens: options.maxTokens ?? 2000,
            response_format: { type: 'json_object' },
          });
        } catch (formatErr: any) {
          const errMsg = String(formatErr?.message || formatErr).toLowerCase();
          // If the model rejects response_format (common on OpenRouter), retry in standard mode
          if (errMsg.includes('response_format') || errMsg.includes('400') || errMsg.includes('not supported')) {
            console.warn(`[OpenRouter] Model ${modelName} does not support json_object mode, retrying with raw prompt instruction...`);
            completion = await openai.chat.completions.create({
              model: modelName,
              messages,
              temperature: options.temperature ?? 0.7,
              max_tokens: options.maxTokens ?? 2000,
            });
          } else {
            throw formatErr;
          }
        }

        const rawContent = completion.choices[0]?.message?.content || '';
        const parsed = extractAndParseJson<T>(rawContent);
        return parsed;
      } catch (modelErr: any) {
        lastError = modelErr;
        const msg = String(modelErr?.message || modelErr);
        console.warn(`[OpenRouter] Model candidate '${modelName}' failed: ${msg}. Attempting next candidate...`);
        continue;
      }
    }

    throw lastError || new Error('All OpenRouter model candidates failed');
  }

  /**
   * Generate intelligent, catalog-grounded fallback response when external AI providers are unavailable
   */
  private generateDegradedFallback<T>(prompt: string): T {
    const p = prompt.toLowerCase();

    // 1. Budget detection (supporting 60k, 60000, 60,000, 1.5 lakh)
    let detectedBudget: number | null = null;
    const kMatch = prompt.match(/(?:under|below|budget|rs\.?|pkr)?\s*(\d+(?:\.\d+)?)\s*k\b/i);
    if (kMatch) {
      detectedBudget = Math.round(parseFloat(kMatch[1]) * 1000);
    } else {
      const lakhMatch = prompt.match(/(?:under|below|budget|rs\.?|pkr)?\s*(\d+(?:\.\d+)?)\s*(?:lakh|lac)\b/i);
      if (lakhMatch) {
        detectedBudget = Math.round(parseFloat(lakhMatch[1]) * 100000);
      } else {
        const directMatch = prompt.match(/(?:under|below|budget|rs\.?|pkr)\s*(\d[\d,]*)/i);
        if (directMatch) {
          const num = parseInt(directMatch[1].replace(/,/g, ''), 10);
          if (num > 0) detectedBudget = num;
        }
      }
    }

    // 2. Ceremony / Occasion detection
    let detectedOccasion: string | null = null;
    if (p.includes('barat')) detectedOccasion = 'Barat';
    else if (p.includes('walima') || p.includes('peshwas')) detectedOccasion = 'Walima';
    else if (p.includes('mehndi') || p.includes('mayun') || p.includes('sangeet')) detectedOccasion = 'Mehndi';
    else if (p.includes('eid') || p.includes('festive')) detectedOccasion = 'Festive Eid';
    else if (p.includes('wedding') || p.includes('bridal') || p.includes('shadi')) detectedOccasion = 'Wedding';

    // 3. Category / Technique detection
    let detectedCategory: string | null = null;
    if (p.includes('mukesh') || p.includes('badla')) detectedCategory = 'mukesh';
    else if (p.includes('gota')) detectedCategory = 'gota';
    else if (p.includes('karahi') || p.includes('zardozi')) detectedCategory = 'karahi';
    else if (p.includes('mirror') || p.includes('dana') || p.includes('mixed')) detectedCategory = 'mixed';

    // 3b. Fabric detection
    let detectedFabric: string | null = null;
    if (p.includes('tissue')) detectedFabric = 'Tissue Silk';
    else if (p.includes('raw silk')) detectedFabric = 'Raw Silk';
    else if (p.includes('gaggi')) detectedFabric = 'Gaggi Silk';
    else if (p.includes('chiffon')) detectedFabric = 'Chiffon';

    // 4. Grounded Product Matching from real catalog
    let availableProducts = products.filter((prod) => prod.inStock);

    if (detectedBudget) {
      const budgetMatched = availableProducts.filter((prod) => prod.price <= detectedBudget!);
      if (budgetMatched.length > 0) {
        availableProducts = budgetMatched;
      }
    }

    if (detectedFabric) {
      const fabricMatched = availableProducts.filter((prod) =>
        prod.fabric.toLowerCase().includes(detectedFabric!.toLowerCase())
      );
      if (fabricMatched.length > 0) {
        availableProducts = fabricMatched;
      }
    }

    if (detectedCategory) {
      const categoryMatched = availableProducts.filter(
        (prod) =>
          prod.category === detectedCategory ||
          (prod.workType && prod.workType.toLowerCase().includes(detectedCategory!))
      );
      if (categoryMatched.length > 0) {
        availableProducts = categoryMatched;
      }
    }

    if (detectedOccasion) {
      const occLower = detectedOccasion.toLowerCase();
      const occasionMatched = availableProducts.filter(
        (prod) =>
          (prod.occasion && prod.occasion.toLowerCase().includes(occLower)) ||
          (occLower === 'wedding' &&
            (prod.collection?.toLowerCase().includes('bridal') ||
              prod.description?.toLowerCase().includes('bridal') ||
              prod.occasion?.toLowerCase().includes('wedding')))
      );
      if (occasionMatched.length > 0) {
        availableProducts = occasionMatched;
      }
    }

    // Pick top 3 matched products
    const selected = availableProducts.slice(0, 3);
    const productNames = selected
      .map((prod) => `"${prod.name}" (PKR ${prod.price.toLocaleString()})`)
      .join(', ');

    let message = '';
    let quickReplies = [
      'Ask about custom measurements',
      'Can I customize the color?',
      'UK Diaspora Wedding Delivery Timeline',
      'Connect on WhatsApp (+92 323 0723602)',
    ];

    if (detectedCategory === 'mukesh') {
      message = `Assalam-o-Alaikum! Our Bahawalpur Mukesh masterpieces are crafted by piercing pure flattened gold and silver wire (Badla) through translucent tissue silk and 80g crinkal chiffon into gleaming Dana & Chhalla constellations. Here are my top Mukesh recommendations (${productNames}):`;
      quickReplies = [
        'Show Gota Artistry',
        'Show Fine Karahi Work',
        'Can I customize the color?',
        'Connect on WhatsApp (+92 323 0723602)',
      ];
    } else if (detectedCategory === 'gota') {
      message = `Assalam-o-Alaikum! Our Royal Gota Patti collection honors Bahawalpur's princely durbar heritage—each metallic gold and silver ribbon is hand-folded into scalloped floral petals and finished with traditional Kiran fringe. I have selected ${productNames} for your consideration:`;
      quickReplies = [
        'Mukesh masterpieces',
        'Show Fine Karahi Work',
        'Ask about custom measurements',
        'Connect on WhatsApp (+92 323 0723602)',
      ];
    } else if (detectedCategory === 'karahi') {
      message = `Assalam-o-Alaikum! Our Fine Karahi & Zardozi collection features raised dimensional metallic embroidery interwoven with geometric mirror jaal and bullion threadwork. Here are our signature Karahi ensembles (${productNames}):`;
      quickReplies = [
        'Mukesh masterpieces',
        'Gota Artistry',
        'Ask about custom measurements',
        'Connect on WhatsApp (+92 323 0723602)',
      ];
    } else if (detectedOccasion) {
      const budgetText = detectedBudget ? ` within PKR ${detectedBudget.toLocaleString()}` : '';
      message = `Assalam-o-Alaikum! For your upcoming ${detectedOccasion} celebration${budgetText}, I have curated ${productNames} from our Bahawalpur atelier. Every ensemble can be vat-dyed to your custom Pantone shade and tailored to your exact measurements:`;
    } else if (selected.length > 0) {
      message = `Assalam-o-Alaikum! Welcome to Unique Boutique's Digital Atelier. Based on your inquiry, I have curated ${productNames} from our Bahawalpur studio. Would you like to explore a specific craft (Mukesh, Gota Patti, or Fine Karahi), custom Pantone dyeing, or bespoke sizing?`;
    } else {
      message = `Assalam-o-Alaikum! I have reviewed our Bahawalpur digital atelier inventory. For bespoke bridal and custom formal wear tailored to your exact measurements and Pantone shade, our Master Craftsman is available directly on WhatsApp at +92 323 0723602.`;
    }

    return {
      message,
      stylingAdvice: message,
      ceremonyEtiquette: detectedOccasion
        ? `High-formality handcrafted attire appropriate for royal ${detectedOccasion} festivities.`
        : 'Timeless handcrafted Bahawalpur formal attire.',
      recommendedProductIds: selected.map((prod) => prod.id),
      stylingTips: [
        'Pair with antique gold jhumkas and handcrafted khussa footwear.',
        'Drape the handcrafted dupatta with metallic kiran facing forward for photography.',
        'Opt for bespoke silk trousers dyed to match your chosen Bahawalpur colorway.',
      ],
      action: 'recommend_products',
      productIds: selected.map((prod) => prod.id),
      quickReplies,
      metadata: {
        budgetDetected: detectedBudget,
        occasionDetected: detectedOccasion,
        styleDetected: detectedCategory,
        confidence: 0.9,
      },
    } as unknown as T;
  }
}

export const modelRouter = new ModelRouter();
