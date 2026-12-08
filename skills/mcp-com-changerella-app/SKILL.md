# Changerella — crypto swap aggregator

Compare live quotes from instant crypto exchangers, with KYC ratings, and get a ready swap link.

Hosted MCP server `https://app.changerella.com/mcp`, listed in the official MCP registry as `com.changerella/app`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find coins and networks** (`finance.app_search_assets.search`): Search the coins and networks that can be exchanged (by ticker or name, e.g. "usdt", "monero"). Returns code + network pairs to use in the other tools, whether the coin can be sent and/or received, and its USD price. Cheap: served from memory.
- **Best rates for popular pairs** (`finance.app_get_market_rates.get`): Best current rate per popular direction (e.g. BTC→USDT, USDT→XMR) from a periodically refreshed snapshot. Cheap, no live request; filter by from/to ticker.
- **Exchangers compared** (`finance.app_list_exchangers.get`): The exchangers Changerella compares, with their KYC rating (A — no KYC expected … D — KYC likely).
