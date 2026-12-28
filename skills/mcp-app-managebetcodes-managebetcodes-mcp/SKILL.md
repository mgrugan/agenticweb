# Manage Bet Codes

Convert, view, split, merge and track bet codes, record a bankroll, check results across bookmakers.

Hosted MCP server `https://api.managebetcodes.app/v1/mcp`, listed in the official MCP registry as `app.managebetcodes/managebetcodes-mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Supported Bookmakers** (`tools.managebetcodes_mcp_mbc_list_bookmakers.get`): List every supported bookmaker with its canonical key, aliases, code format hint, and capability flags (supports_book, supports_search, supports_tracking, supports_split, conversion_mode, countries). Costs 0 credits. Note: bare '1xbet' and 'afropari' are retired; use '1xng'/'1xglobal' and 'afropari_ng'/'afropari_global'.
- **List Betting Markets by Selection Key** (`tools.managebetcodes_mcp_mbc_list_markets.get`): List every indexed betting market by its selection key (for example 'football:full:goals:result_3way:any', display '1X2'), its sport, period, stat, kind, subject, and variant fields, and its valid outcomes for resolving and booking games. A bookmaker may list only some of them. Pass q or sport to narrow the list. Costs 0 credits.
