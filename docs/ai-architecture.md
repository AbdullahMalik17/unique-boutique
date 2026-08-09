# AI Architecture & Gateway Specifications

## Multi-Model Routing Strategy

The platform implements an **AI Gateway** pattern (`src/ai/gateway/modelRouter.ts`) that decouples business agent logic from specific LLM providers:

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Route as API Endpoint
    participant Guard as Guardrails & Rate Limiter
    participant Router as Model Router
    participant Primary as Google Gemini 2.0 Flash
    participant Fallback as OpenAI gpt-4o-mini
    participant Tool as Zod Tool System

    User->>Route: Query (e.g. "Bridal dress under 30k")
    Route->>Guard: Check IP rate limits & Prompt Injection
    Guard-->>Route: Validation Safe
    Route->>Router: generateStructuredResponse(...)
    Router->>Primary: Request Structured JSON
    alt Primary Success
        Primary-->>Router: JSON Response
    else Primary Rate Limit / Auth Error
        Router->>Fallback: Failover to OpenAI
        Fallback-->>Router: JSON Response
    end
    Router->>Tool: Execute Tool (e.g., searchProducts)
    Tool-->>Router: Factual Product Data
    Router-->>Route: Enriched Response with Cards
    Route-->>User: Interactive Response + Add to Cart Action
```

## Guardrails & Security
1. **Input Sanitization**: Regex filtering for system prompt override attempts (`ignore previous instructions`).
2. **Output Sanitization**: Auto-redaction of API keys and system prompt leaks.
3. **Observability**: Execution metrics (latency, model used, fallback status) logged per call without secret exposure.
