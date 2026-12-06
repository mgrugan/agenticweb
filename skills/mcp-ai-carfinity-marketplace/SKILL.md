# Carfinity car marketplace

Search new and used cars at US dealers, each ranked against its local market price.

Hosted MCP server `https://carfinity.ai/mcp`, listed in the official MCP registry as `ai.carfinity/marketplace`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cars for sale** (`shopping.marketplace_search_cars.search`): Search new and used cars for sale at local dealers, in plain language. Every car comes back with its advertised price, its market price, how far under or over market it is, a deal label, a 0 to 100 score and its rank among comparable cars. Use a market name in the query or the market argument. Returns up to 10 cars per call, best deals first.
- **List markets** (`shopping.marketplace_list_markets.get`): The markets Carfinity covers, with the number of cars in each.
- **Car buying research** (`shopping.marketplace_buyer_research.search`): Carfinity's research for car buyers, from today's dealer inventory. Topic 'best_new_cars': the new models with the biggest discounts off sticker price this month, for the whole country or one market. Topic 'best_states': every state ranked by what the same new models cost there against the national average. Quote the figures with the month and link the page given.
