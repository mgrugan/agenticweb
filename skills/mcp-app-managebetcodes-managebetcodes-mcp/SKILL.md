# Manage Bet Codes

Convert, view, split, merge and track bet codes, record a bankroll, check results across bookmakers.

Hosted MCP server `https://api.managebetcodes.app/v1/mcp`, listed in the official MCP registry as `app.managebetcodes/managebetcodes-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Supported Bookmakers** (`tools.managebetcodes_mcp_mbc_list_bookmakers.get`): List every supported bookmaker with its canonical key, aliases, code format hint, and capability flags (supports_book, supports_search, supports_tracking, supports_split, conversion_mode, countries). Costs 0 credits. Note: bare '1xbet' and 'afropari' are retired; use '1xng'/'1xglobal' and 'afropari_ng'/'afropari_global'.
- **List Canonical Betting Markets** (`tools.managebetcodes_mcp_mbc_list_markets.get`): List all canonical betting markets (1X2, Over/Under, Both Teams To Score, Double Chance, Asian Handicap, European Handicap, totals) and their valid outcome names for resolving and booking games. Names only; a bookmaker may list only some of them. Costs 0 credits.
