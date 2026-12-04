# BrickTable

Tokenized real estate on RealT, Lofty, Binaryx and Reental: listings, executed trades and yields.

Hosted MCP server `https://bricktable.co/mcp`, listed in the official MCP registry as `co.bricktable/bricktable`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search tokenized properties** (`tools.bricktable_search_properties.search`): Find tokenized real-estate listings across RealT, Lofty, Binaryx and Reental. Filter by platform, country, text, payout status or recent trading. Each row has the last traded price, issue price, yield with its basis, payout status and caveats.
- **Latest trades across platforms** (`tools.bricktable_get_recent_trades.get`): The most recent executed fills across all four platforms (or one), newest first.
- **Platform overview** (`tools.bricktable_get_platform_overview.get`): Per-platform summary: listing counts, how many are paying distributions, traded volume over 30 and 90 days, and the median last traded price as a share of issue price.
