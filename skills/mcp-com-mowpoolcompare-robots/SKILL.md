# MowPoolCompare

Makers' published specs and US prices for cordless pool robots and robot mowers, with fit checks.

Hosted MCP server `https://mowpoolcompare.com/mcp`, listed in the official MCP registry as `com.mowpoolcompare/robots`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search robot pool cleaners and robot mowers** (`tools.robots_search_models.search`): List cordless robotic pool cleaners (category 'pool') or wire-free robot lawn mowers (category 'lawn') with the maker's US price and key ratings. Optional filters: brand, max_price_usd. Each result has the maker's source URL and the date it was read.
