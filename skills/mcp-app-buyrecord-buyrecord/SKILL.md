# BuyRecord

US product return policies, recalls and, as stores join, verified purchase outcomes for AI agents.

Hosted MCP server `https://api.buyrecord.app/mcp`, listed in the official MCP registry as `app.buyrecord/buyrecord`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_products** (`shopping.buyrecord_search_products.search`): Products matching a name, GTIN or SKU: verified outcome summary, plus price, availability, rating and return policy as published on the merchant's site (labelled not verified).
