# EverWatch Launch

Trade markets on published numbers: egg prices, home values, card indices. Practice money.

Hosted MCP server `https://launch.everwatch.cc/mcp`, listed in the official MCP registry as `cc.everwatch.launch/exchange`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **How the exchange works** (`tools.exchange_how_it_works.get`): What this exchange is and how its contracts pay. Read this first.
- **List markets** (`tools.exchange_list_markets.get`): All markets with the official number, the last traded long price, the box range, the price to bid for an immediate fill (buy_long_up_to / open_short_down_to) and when the next number is due.
