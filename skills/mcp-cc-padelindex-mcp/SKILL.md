# Padelindex — Padel Racket Price Index

Daily padel racket prices across 33 countries with delivery, import taxes, specs and price history.

Hosted MCP server `https://padelindex.cc/mcp`, listed in the official MCP registry as `cc.padelindex/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List country editions** (`shopping.mcp_list_editions.get`): Country editions available, with their currency, number of rackets and the date prices were last checked.
- **Search padel rackets** (`shopping.mcp_search_rackets.search`): Find padel rackets in one country and get, for each, whether it is `in_stock`, specs (shape, weight, balance, level), the lowest total price today, how it changed since yesterday (`change_today`, negative = cheaper) and how many shops have it in stock (`stores`). In-stock rackets are always ranked ahead of sold-out ones (`in_stock` false, `stores` 0). `save_up_to` is how much more the same racket costs, in whole currency units, at the dearest comparable shop (offers with import taxes or above twice the best total are ignored); null when the gap is under about 10 EUR.
- **Country market summary** (`shopping.mcp_market_summary.get`): Daily market snapshot for one country: total rackets and shops, min/median/max delivered price for in-stock rackets, top 10 brands with racket count and median price, top 5 price drops today and top 5 biggest price gaps between shops.
