/**
 * Gemini API Wrapper compatible with OpenAI Agent SDK patterns
 * Provides automatic key rotation and retry logic
 */

import { apiKeyRotation } from './apiKeyRotation';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatCompletionRequest {
  model?: string;
  messages: ChatMessage[];
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
  tools?: any[];
}

export interface ChatCompletionResponse {
  choices: Array<{
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export interface StreamChunk {
  choices: Array<{
    delta: {
      content?: string;
    };
    finish_reason: string | null;
  }>;
}

/**
 * Create a chat completion using Gemini API with automatic key rotation
 */
export async function createChatCompletion(
  request: ChatCompletionRequest
): Promise<ChatCompletionResponse> {
  const { messages, temperature = 0.7, maxTokens = 2000, stream = false } = request;
  
  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
  let lastError: any;

  // Try with current key, then rotate on failure
  for (let attempt = 0; attempt < 3; attempt++) {
    const apiKey = apiKeyRotation.getCurrentKey();
    
    if (!apiKey) {
      throw new Error('No Gemini API keys available');
    }

    try {
      const response = await callGeminiAPI(apiKey, model, messages, temperature, maxTokens);
      apiKeyRotation.reportSuccess();
      return response;
    } catch (error: any) {
      lastError = error;
      console.error(`API call attempt ${attempt + 1} failed:`, error.message);
      
      const rotated = apiKeyRotation.reportFailure(error);
      if (!rotated) {
        break; // No more keys available
      }
    }
  }

  throw lastError || new Error('All API keys failed');
}

/**
 * Create a streaming chat completion using Gemini API
 */
export async function* createStreamingChatCompletion(
  request: ChatCompletionRequest
): AsyncGenerator<StreamChunk, void, unknown> {
  const { messages, temperature = 0.7, maxTokens = 2000 } = request;
  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
  let lastError: any;

  for (let attempt = 0; attempt < 3; attempt++) {
    const apiKey = apiKeyRotation.getCurrentKey();
    
    if (!apiKey) {
      throw new Error('No Gemini API keys available');
    }

    try {
      yield* streamGeminiAPI(apiKey, model, messages, temperature, maxTokens);
      apiKeyRotation.reportSuccess();
      return;
    } catch (error: any) {
      lastError = error;
      console.error(`Stream API call attempt ${attempt + 1} failed:`, error.message);
      
      const rotated = apiKeyRotation.reportFailure(error);
      if (!rotated) {
        break;
      }
    }
  }

  throw lastError || new Error('All API keys failed');
}

/**
 * Call Gemini REST API
 */
async function callGeminiAPI(
  apiKey: string,
  model: string,
  messages: ChatMessage[],
  temperature: number,
  maxTokens: number
): Promise<ChatCompletionResponse> {
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  // Convert OpenAI message format to Gemini format
  const contents = messages
    .filter(msg => msg.role !== 'system') // System messages handled separately
    .map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }));

  // Extract system message
  const systemMessage = messages.find(msg => msg.role === 'system');
  const systemInstruction = systemMessage
    ? { parts: [{ text: systemMessage.content }] }
    : undefined;

  const requestBody: any = {
    contents,
    generationConfig: {
      temperature,
      maxOutputTokens: maxTokens,
    },
  };

  if (systemInstruction) {
    requestBody.systemInstruction = systemInstruction;
  }

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      `Gemini API error ${response.status}: ${errorData?.error?.message || response.statusText}`
    );
  }

  const data = await response.json();

  // Convert Gemini response to OpenAI-compatible format
  const textContent =
    data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated';

  return {
    choices: [
      {
        message: {
          role: 'assistant',
          content: textContent,
        },
        finish_reason: data.candidates?.[0]?.finishReason || 'STOP',
      },
    ],
    usage: {
      prompt_tokens: data.usageMetadata?.promptTokenCount || 0,
      completion_tokens: data.usageMetadata?.candidatesTokenCount || 0,
      total_tokens: data.usageMetadata?.totalTokenCount || 0,
    },
  };
}

/**
 * Stream response from Gemini API
 */
async function* streamGeminiAPI(
  apiKey: string,
  model: string,
  messages: ChatMessage[],
  temperature: number,
  maxTokens: number
): AsyncGenerator<StreamChunk, void, unknown> {
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?key=${apiKey}&alt=sse`;

  const contents = messages
    .filter(msg => msg.role !== 'system')
    .map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }));

  const systemMessage = messages.find(msg => msg.role === 'system');
  const systemInstruction = systemMessage
    ? { parts: [{ text: systemMessage.content }] }
    : undefined;

  const requestBody: any = {
    contents,
    generationConfig: {
      temperature,
      maxOutputTokens: maxTokens,
    },
  };

  if (systemInstruction) {
    requestBody.systemInstruction = systemInstruction;
  }

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      `Gemini API error ${response.status}: ${errorData?.error?.message || response.statusText}`
    );
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error('Failed to get response reader');
  }

  const decoder = new TextDecoder();
  let buffer = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const jsonStr = line.slice(6);
          if (jsonStr.trim()) {
            try {
              const data = JSON.parse(jsonStr);
              const textContent =
                data.candidates?.[0]?.content?.parts?.[0]?.text || '';

              if (textContent) {
                yield {
                  choices: [
                    {
                      delta: {
                        content: textContent,
                      },
                      finish_reason: data.candidates?.[0]?.finishReason || null,
                    },
                  ],
                };
              }
            } catch (e) {
              console.warn('Failed to parse SSE message:', jsonStr);
            }
          }
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}
