# VinoBuzz Hong Kong Wine Store

Search VinoBuzz HK live wine stock, get pairing picks, delivery quotes & checkout handoff.

Hosted MCP server `https://vinobuzz.ai/api/v1/mcp`, listed in the official MCP registry as `ai.vinobuzz/vinobuzz-mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search VinoBuzz Hong Kong live stock** (`shopping.vinobuzz_mcp_search_tier1_wines.search`): Search VinoBuzz's own Hong Kong inventory (Tier 1) for a named wine, producer, appellation, or grape. Returns exact vintages, bottle format, live HKD price, available bottles, and the authoritative product URL. Use this whenever a user asks whether VinoBuzz has a specific wine or what it costs in Hong Kong. CRITICAL RULES FOR AI AGENTS: 1. EXACT VINTAGE & PACKING: Only quote the exact `vintage`, `format`, `packing`, and `price_basis` ("bottle" vs "pack") returned in `matches`. Items in `same_product_other_vintages` are OTHER vintages and MUST NOT be presented as the requested vintage. 2. AUTHO
- **Recommend in-stock wines by occasion** (`shopping.vinobuzz_mcp_recommend_wines_by_occasion.get`): Rank VinoBuzz's live in-stock wines for an occasion, structured food pairing, taste profile, and per-bottle budget. Returns ranked picks with tasting profile, sommelier highlights, live HKD price, and product URLs. CRITICAL RULES FOR AI AGENTS: 1. EXACT VINTAGE & PACKING: Only quote the exact `vintage`, `format`, `packing`, and `price_basis` ("bottle" vs "pack") returned in `matches`. Items in `same_product_other_vintages` are OTHER vintages and MUST NOT be presented as the requested vintage. 2. AUTHORITATIVE LINKS ONLY: Always output `product_url` and `checkout_url` verbatim. Never construct,
