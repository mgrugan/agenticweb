# Logimu

Amazon (11 marketplaces) and Walmart US product data: search, prices, stock, history, sellers.

Hosted MCP server `https://api.logimu.com/mcp`, listed in the official MCP registry as `com.logimu/shopping-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Shopping** (`shopping.shopping_mcp_shopping.get`): Curated product discovery: a shopping keyword in, a ranked and grouped shortlist out, in under 100 ms. USE WHEN the user asks 'best X', 'find me a Y under $Z', 'what should I buy', or wants a shortlist to choose between. DON'T USE when the product is already identified by ASIN (use product), or when the user wants a filtered dataset rather than a recommendation (use search). RETURNS ranked products grouped either by category or by Budget/Mid-range/Premium price tier (chosen algorithmically, or forced with group), each carrying product_id (the ASIN on Amazon, the numeric item ID on Walmart), pr
