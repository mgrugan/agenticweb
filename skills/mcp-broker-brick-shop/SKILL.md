# Brick Broker

Read-only LEGO shop: search sets, check price and availability, quote US shipping, read policies.

Hosted MCP server `https://brick.broker/mcp`, listed in the official MCP registry as `broker.brick/shop`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Sets** (`shopping.shop_search_sets.search`): Search public LEGO listings by name or set number, with optional category, theme, condition and USD price filters. Returns paginated items with title, set number, condition, price, availability and product URL.
- **Read Policies** (`shopping.shop_read_policies.get`): Return the shop's published shipping, returns, sales-tax and Verified Complete checking policies as text.
