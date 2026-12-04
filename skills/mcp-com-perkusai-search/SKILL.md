# Perkusai (US)

AI shopping search: real, in-stock US and Amazon products with prices, ratings and buy links.

Hosted MCP server `https://mcp.perkusai.com/`, listed in the official MCP registry as `com.perkusai/search`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Perkusai products** (`finance.search_search_products.search`): Search Perkusai for real, in-stock products in amazon.com (prices in US dollars). Describe what the shopper wants in natural language - e.g. "a full-size basketball", "espresso machine under $200", "wireless earbuds for running". Returns matching products with title, price, rating, stock, market and an affiliate `buy_url` (present it as the purchase link - the price is unchanged for the buyer), plus a `guide`, `coverage` and a paste-ready `markdown` block. Args: query: The shopper's request, in natural language. k: How many products to return (1-12). lang: Response language hint. This catalogu
