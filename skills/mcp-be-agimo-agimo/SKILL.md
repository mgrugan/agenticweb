# Agimo

Belgian homes for sale and for rent, read from the real estate agencies' own websites. Read-only.

Hosted MCP server `https://api.agimo.be/api/mcp`, listed in the official MCP registry as `be.agimo/agimo`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_listings** (`tools.agimo_search_listings.search`): How many listings match, and 24 of them (price, bedrooms, area, city, url). Use `offset` to get the next 24. `count_capped` true means more than `count` match.
