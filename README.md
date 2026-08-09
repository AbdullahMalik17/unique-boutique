# Unique Boutique — Agentic AI Commerce Platform

[![Next.js 14](https://img.shields.io/badge/Next.js-14.2.5-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Supported-3ecf8e?style=flat-square&logo=supabase)](https://supabase.com/)
[![AI Evaluation](https://img.shields.io/badge/AI_Eval-100%25_Passed-success?style=flat-square)](#testing--evaluations)

> **Unique Boutique** is a production-grade **Agentic AI Commerce Platform** designed for luxury Pakistani traditional fashion (handcrafted Gota, Mukesh, and Karahi embroidery from Bahawalpur).

---

## Project Showcase & Differentiator

### The Problem
Traditional boutique e-commerce platforms force customers to navigate through static filters and manually guess which fabric, silhouette, or embroidery technique matches their specific ceremony (Barat, Mehndi, Walima, Nikah) and budget constraints.

### The Solution
Unique Boutique introduces an **Agentic AI System** that understands natural customer intent, queries real inventory using schema-validated tools, ranks outfits using hybrid deterministic scoring, and assists boutique owners with AI demand forecasting.

```mermaid
flowchart LR
    Customer([Customer Prompt]) --> Understand[1. Intent Understanding]
    Understand --> ToolExec[2. Schema Tool Invocations]
    ToolExec --> HybridRank[3. Hybrid Inventory Ranking]
    HybridRank --> Reason[4. Craft & Style Reasoning]
    Reason --> Output[5. Interactive Cards & Direct Add-to-Cart]
```

---

## Key Features

- **Royal UI/UX Design System**: Tailored ivory, gold, and deep charcoal palette celebrating Pakistani heritage with smooth Framer Motion micro-animations, skeleton loaders, and accessible toast notifications.
- **Multi-Model AI Gateway**: Seamless provider abstraction supporting **Google Gemini (2.0/1.5)**, **OpenAI (gpt-4o-mini)**, and **Local Browser Capabilities (Gemini Nano)** with automatic failover chaining.
- **Strict Schema-Validated Tools**: LLM tool registry (`search_products`, `get_product_details`, `calculate_cart`, `track_order`) enforced via Zod schemas.
- **Hybrid Recommendation Engine**: Combines budget ratio, occasion alignment, category craft, color matching, and featured weights.
- **AI Trend & Demand Intelligence**: Admin Control Center (`/admin/trends`) evaluating inventory pricing against luxury market benchmarks while strictly separating observed metrics from AI projections.
- **Security & Prompt Injection Protection**: Input sanitization against adversarial instruction override attempts, sliding window API rate limiting, and redacting secret keys in AI outputs.
- **Automated AI Evaluation Suite**: Pre-built evaluation runner (`npm run test:ai`) validating budget enforcement, anti-hallucination, prompt injection defense, and tool schema accuracy.

---

## High-Level Architecture

```mermaid
flowchart TD
    User([Customer]) --> WebApp[Next.js 14 App Router]
    Admin([Boutique Owner]) --> ControlCenter[Admin Trend & Control Center]

    WebApp --> AIGateway[Multi-Model AI Gateway]
    ControlCenter --> AIGateway

    AIGateway --> Router{Model Router}
    Router --> Gemini[Google Gemini 2.0 Flash]
    Router --> OpenAI[OpenAI gpt-4o-mini]
    Router --> DegradedFallback[Degraded Offline Fallback]

    AIGateway --> Agents[Agent System]
    Agents --> PersonalShopper[Personal Shopper Agent]
    Agents --> Stylist[Ceremony Stylist Agent]
    Agents --> RecommendationEngine[Hybrid Recommendation Engine]
    Agents --> TrendAnalyst[Admin Trend Analyst Agent]

    Agents --> Tools[Zod Tool Registry]
    Tools --> Data[Products Catalog & Inventory]
    Tools --> Memory[Customer Preferences Store]
```

---

## Agent System Architecture

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant PersonalShopper as Personal Shopper Agent
    participant Gateway as AI Gateway
    participant Tool as Search Tool
    participant Catalog as Inventory Catalog

    Customer->>PersonalShopper: "I need a Gota dress for a wedding under 25,000 PKR"
    PersonalShopper->>Gateway: Route query with Prompt Guardrails
    Gateway->>Tool: execute({ maxPrice: 25000, occasion: "wedding" })
    Tool->>Catalog: Filter in-stock inventory
    Catalog-->>Tool: Matched items
    Tool-->>PersonalShopper: Factual Products Data
    PersonalShopper-->>Customer: Structured Response + Interactive Product Cards
```

---

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: Vanilla CSS / [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **AI Engine**: Vercel AI SDK (`@ai-sdk/google`), OpenAI SDK (`openai`), Google Generative AI
- **Schema Validation**: [Zod](https://zod.dev/)
- **Database**: [Supabase](https://supabase.com/) (`@supabase/supabase-js`)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## Project Structure

```
unique-boutique/
├── docs/                       # Comprehensive Technical Specifications
│   ├── architecture.md         # System Architecture Diagrams
│   ├── ai-architecture.md      # Multi-Model AI Gateway Specs
│   ├── agents.md               # Autonomous Agent Definitions
│   ├── tools.md                # Zod Tool System Manual
│   └── security.md             # Rate Limiting & Guardrails
├── src/
│   ├── agents/                 # Specialized Agent Definitions
│   │   ├── personalShopper/    # Customer Consultation Agent
│   │   ├── stylist/            # High-End Ceremony Stylist Agent
│   │   ├── recommendation/     # Hybrid Deterministic Scoring Engine
│   │   └── trendAnalyst/       # Admin Market Intelligence Agent
│   ├── ai/
│   │   ├── gateway/            # Provider Abstraction & Model Router
│   │   ├── tools/              # Strict Zod Tool Registry
│   │   ├── memory/             # Customer Preference Memory Store
│   │   ├── guardrails/         # Prompt Injection & Leak Filters
│   │   ├── evaluations/        # Automated AI Test Runner
│   │   └── observability/      # Tracing & Latency Logger
│   ├── app/                    # Next.js 14 App Router Pages & API Routes
│   ├── components/             # Reusable UI & AI Assistant Drawers
│   └── lib/                    # Supabase, Auth, and Security Utilities
└── README.md
```

---

## Quick Start & Installation

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### 1. Clone & Install
```bash
git clone https://github.com/AbdullahMalik17/unique-boutique.git
cd unique-boutique
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Fill in your API keys:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
GEMINI_API_KEY_1=your-gemini-key
OPENAI_API_KEY=your-openai-key-optional
ADMIN_SECRET_KEY=your-admin-secret-key
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Testing & Evaluations

Run the automated quality suite:

```bash
# Typecheck TypeScript
npm run typecheck

# Run ESLint
npm run lint

# Run Automated AI Evaluation Suite
npm run test:ai

# Full Quality Check (Typecheck + Lint)
npm run check
```

---

## Security

- **Rate Limiting**: Sliding-window rate limiters prevent API abuse on all `/api/ai/*` routes.
- **Admin Authentication**: Secured `/api/admin/analyze-trends` with token verification.
- **Secret Redaction**: Server-only variables (`GEMINI_API_KEY`, `OPENAI_API_KEY`, `ADMIN_SECRET_KEY`) are isolated from client bundles.

---

## License

Distributed under the MIT License. See `LICENSE` for details.