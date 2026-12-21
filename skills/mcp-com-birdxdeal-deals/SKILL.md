# BirdXDeal Amazon Deals

Read-only search of current Amazon US deals, price-checked daily, with links to each deal page.

Hosted MCP server `https://www.birdxdeal.com/mcp`, listed in the official MCP registry as `com.birdxdeal/deals`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Amazon deals** (`shopping.deals_search_deals.search`): Search current Amazon US deals curated and price-checked by BirdXDeal (prices verified within the last 24 hours). Returns product name, brand, price, list price, discount, rating and a BirdXDeal product page URL.
- **Top deals right now** (`shopping.deals_top_deals.get`): List today's strongest verified Amazon US deals (well-reviewed products with a real discount), optionally for one category or under a price.
