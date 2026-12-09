# AISub

ChatGPT, Claude, Gemini, Perplexity and Grok subscription prices by country, with price history.

Hosted MCP server `https://aisub.yuanwu.ai/mcp`, listed in the official MCP registry as `ai.yuanwu/aisub`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List products, plans and regions** (`shopping.aisub_list_catalog.get`): List the AI subscription products, sales channels, plan keys, billing intervals and regions that AISub tracks. Call without arguments for an overview; pass a product (and optionally a channel) to also get its region codes and the currencies available for conversion. Use the returned plan keys and region codes with the other tools.
- **Compare a plan's price across regions** (`shopping.aisub_compare_prices.get`): Rank the price of one subscription plan (e.g. ChatGPT Plus, Claude Pro, Google AI Pro) across countries and regions, converted to one currency. Answers questions like "where is ChatGPT Plus cheapest?" or "how much is Claude Pro in Turkey?". Calendar-month periods provide monthly references; day/week periods keep their declared period. Conditional or complex offers do not enter general rankings. Each response includes when the prices and exchange rates were last updated.
- **Recent price changes** (`shopping.aisub_get_recent_price_changes.get`): List monthly subscription price changes AISub recorded across all regions in the last N days, newest first. Use it for questions like "which countries changed ChatGPT prices this month?".
- **Compare credit pack prices** (`shopping.aisub_compare_credits.get`): Compare credit pack prices (extra usage credits sold on top of a subscription, such as ChatGPT credits) across regions, normalised to the price per 100 credits in one currency. Answers questions like "where are ChatGPT credits cheapest?".
