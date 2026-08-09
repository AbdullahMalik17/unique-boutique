# Unique Boutique — Platform Architecture

## Overview
Unique Boutique is an **Agentic AI Commerce Platform** designed for luxury Pakistani fashion (handcrafted Gota, Mukesh, and Karahi embroidery from Bahawalpur).

```mermaid
flowchart TD
    User([Customer / User]) --> WebApp[Next.js 14 App Router]
    Admin([Boutique Owner]) --> AdminPanel[Admin Trend & Control Center]

    WebApp --> AIGateway[Multi-Model AI Gateway]
    AdminPanel --> AIGateway

    AIGateway --> ModelRouter{Model Router}
    ModelRouter --> GoogleGemini[Google Gemini 2.0 Flash / 1.5]
    ModelRouter --> OpenAI[OpenAI gpt-4o-mini]
    ModelRouter --> LocalNano[Gemini Nano / Degraded Fallback]

    AIGateway --> AgentLayer[Agent System]
    AgentLayer --> PersonalShopper[Personal Shopper Agent]
    AgentLayer --> StylistAgent[Ceremony Stylist Agent]
    AgentLayer --> RecEngine[Hybrid Recommendation Engine]
    AgentLayer --> TrendAnalyst[Admin Trend Analyst Agent]

    AgentLayer --> ToolRegistry[Zod Tool Calling System]
    ToolRegistry --> Inventory[Inventory & Product Catalog]
    ToolRegistry --> CustomerMemory[Customer Preference Memory]

    AIGateway --> Guardrails[Prompt Injection & Safety Filter]
    AIGateway --> Observability[AI Tracing & Performance Logger]
```

## Key Layers
1. **Frontend Layer**: Next.js 14 App Router, TypeScript, Framer Motion, Vanilla Tailwind CSS, Toast Notifications.
2. **AI Gateway Layer**: Multi-provider router supporting Google Gemini, OpenAI, and local fallbacks with rate limiting.
3. **Agentic Layer**: Specialized autonomous agents (Personal Shopper, Ceremony Stylist, Recommendation Engine, Trend Analyst).
4. **Data & Inventory Layer**: Deterministic product catalog, hybrid recommendation scoring, customer memory.
