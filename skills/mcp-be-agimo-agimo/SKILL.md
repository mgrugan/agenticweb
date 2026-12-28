# Agimo

Belgium real estate: houses, apartments for sale or rent. Vastgoed te koop, te huur. Immobilier.

Hosted MCP server `https://api.agimo.be/api/mcp`, listed in the official MCP registry as `be.agimo/agimo`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search listings** (`tools.agimo_search_listings.search`): How many listings match, and 24 of them (price, bedrooms, area, city, url). Use `offset` to get the next 24. `count_capped` true means more than `count` match.
