# Zod Tool Calling System

## Overview

The platform uses strict Zod-validated tool definitions (`src/ai/tools/index.ts`).
Each tool requires:
1. Strict Input Zod Schema
2. Execution handler returning structured `ToolExecutionResult`
3. Error handling & non-hallucinatory boundaries

## Registered Tools

| Tool Name | Input Schema | Purpose |
|---|---|---|
| `search_products` | `SearchProductsSchema` | Query inventory by category, price range, fabric, or occasion |
| `get_product_details` | `GetProductDetailsSchema` | Retrieve fabric, work type, and price specs by product ID |
| `calculate_cart` | `CalculateCartSchema` | Calculate item breakdown and total price for selected items |
| `track_order` | `TrackOrderSchema` | Query order craftsmanship progress by order ID |
