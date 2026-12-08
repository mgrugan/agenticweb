# Gigstereo

Find event providers in Colombia (DJs, mariachis, photographers), see prices and request quotes.

Hosted MCP server `https://gigstereo.com/mcp`, listed in the official MCP registry as `com.gigstereo/gigstereo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search event providers** (`search.gigstereo_search_providers.search`): Search Gigstereo's marketplace of event providers in Colombia (DJs, mariachis, photographers, videographers, bands, decorators, catering…) by city and, optionally, service or name. Owner-verified profiles show a price range and reviews; unclaimed directory listings show neither. Link the user to each profileUrl. Content is in Spanish; prices are in Colombian pesos (COP).
- **List services and cities** (`search.gigstereo_list_categories.get`): Gigstereo's service categories (Spanish names with their slugs) and the Colombian cities that have a city page. Optional: search_providers and request_quotes also understand plain service names.
