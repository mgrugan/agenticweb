# Logimu

Amazon (11 marketplaces) and Walmart US product data: search, prices, stock, history, sellers.

Hosted MCP server `https://api.logimu.com/mcp`, listed in the official MCP registry as `com.logimu/shopping-mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Shopping** (`shopping.shopping_mcp_shopping.get`): Curated product discovery: keyword in, ranked and grouped shortlist out (search in 200 ms). USE WHEN the user asks 'best X', 'find me a Y under $Z', 'what should I buy', or wants a shortlist to choose between. For a request in plain words (a gift, a use case, a problem to solve, several needs at once), set ai=true and pass the whole request in q (paid plans). DON'T USE when the product is already identified by ASIN (use product), or when the user wants a filtered dataset rather than a recommendation (use search). RETURNS ranked products grouped either by category or by Budget/Mid-range/Premium
