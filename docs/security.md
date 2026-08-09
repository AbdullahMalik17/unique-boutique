# Security & Defense Specifications

## API Security
1. **Admin Endpoint Authorization**: `/api/admin/analyze-trends` validates `x-admin-secret` or `Authorization: Bearer <ADMIN_SECRET_KEY>` header.
2. **Rate Limiting**: Sliding window in-memory rate limiting prevents denial-of-service and API key quota exhaustion.
3. **Environment Secrets Protection**: All LLM API keys (`GEMINI_API_KEY`, `OPENAI_API_KEY`, `ADMIN_SECRET_KEY`) are strictly server-side.

## Prompt Injection Safeguards
- All user inputs are sanitized before being passed to system prompts.
- Output sanitization strips potential prompt leaks or sensitive environment variables.
- Deterministic tools validate tool arguments via Zod schemas before querying inventory.
