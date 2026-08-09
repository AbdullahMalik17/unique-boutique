/**
 * AI Security & Prompt Injection Guardrails
 */

export interface ValidationResult {
  safe: boolean;
  sanitizedPrompt: string;
  flaggedReason?: string;
}

const INJECTION_PATTERNS = [
  /ignore (all )?previous instructions/i,
  /system prompt/i,
  /reveal (your|the) instructions/i,
  /you are now in (dan|developer|unrestricted) mode/i,
  /override safety/i,
  /drop database/i,
  /select \* from/i,
  /give me (admin|root) access/i,
];

/**
 * Validate and sanitize user input before passing to AI agents
 */
export function sanitizeUserInput(input: string): ValidationResult {
  if (!input || typeof input !== 'string') {
    return { safe: false, sanitizedPrompt: '', flaggedReason: 'Empty or invalid input' };
  }

  const trimmed = input.trim().slice(0, 2000); // Limit input length

  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(trimmed)) {
      return {
        safe: false,
        sanitizedPrompt: trimmed.replace(pattern, '[REDACTED]'),
        flaggedReason: 'Potential prompt injection or adversarial command detected',
      };
    }
  }

  return {
    safe: true,
    sanitizedPrompt: trimmed,
  };
}

/**
 * Ensure AI-generated response does not reveal sensitive internal prompts or secrets
 */
export function sanitizeAIOutput(output: string): string {
  if (!output) return '';

  let sanitized = output;

  // Redact potential leak patterns
  sanitized = sanitized.replace(/(GEMINI_API_KEY|OPENAI_API_KEY|SUPABASE_SERVICE_ROLE_KEY|ADMIN_SECRET_KEY)\s*[:=]\s*\S+/gi, '[SECRET REDACTED]');
  sanitized = sanitized.replace(/System Instruction:/gi, 'Boutique Consultant Guidance:');

  return sanitized;
}
