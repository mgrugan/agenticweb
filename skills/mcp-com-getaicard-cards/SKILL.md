# GetAICard

AI-readable business cards of Korean small businesses: search, read a card, send an inquiry.

Hosted MCP server `https://getaicard.com/mcp`, listed in the official MCP registry as `com.getaicard/cards`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search businesses** (`search.cards_search_businesses.search`): Search GetAICard, the directory of public business cards of Korean small businesses and one-person professionals. Filter by keywords (name, tagline, services or region wording), by region (e.g. "서울 마포구") and by category (tax accountant, hair salon, cafe, interior designer, online shop, ...). Returns a short summary of each matching card with its slug, region, price range and card URL, plus the total number of matches. Read-only: this does not contact anyone.
