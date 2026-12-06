# 1820.ch – Telefonbuch Schweiz

Swiss phone directory: search people and businesses, reverse number lookup, business categories.

Hosted MCP server `https://mcp.1820.ch/mcp`, listed in the official MCP registry as `ch.1820/telefonbuch`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Swiss directory** (`search.telefonbuch_search_swiss_directory.search`): Full-text search over the Swiss public phone/business directory (1820.ch). Matches ALL words in query, so a short keyword works best; put any place name in location, not query. For "business type X in place Y", browse_business_category with a category slug is an alternative. Use get_directory_entry for phone numbers and opening hours of a specific result.
