# Sharpest price search

Current new and used prices for GPUs, electronics, trading cards, LEGO and everyday staples.

Hosted MCP server `https://sharpest.ai/mcp`, listed in the official MCP registry as `ai.sharpest/sharpest`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search sharpest.ai prices** (`shopping.sharpest_search_prices.search`): Find a product's page on sharpest.ai: GPUs, CPUs, RAM, SSDs, phones, laptops, cameras, consoles, trading cards, LEGO, and everyday staples priced per unit (batteries, coffee, cables...). Returns matching product names and links; today's prices are shown on each linked page.
- **List categories** (`shopping.sharpest_list_categories.get`): Categories sharpest.ai tracks, with the keys the other tools take: eBay product categories (GPUs, storage, RAM, phones, cameras, cards...) and per-unit staple groups (batteries, coffee, cables...).
- **Today's deals** (`shopping.sharpest_deals.get`): Today's deals: names and links of products whose cheapest listing is well under their own 30-day average low (or, for new products, under today's typical price); prices on each page. Optional category key from list_categories.
- **Price moves this week** (`shopping.sharpest_price_moves.get`): Products with the biggest price moves over the last week, falling and rising. Names and links; the price history is on each page.
