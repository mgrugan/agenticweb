# com.fenuaspot/mcp

Read-only directory of French Polynesia: listings, spots, guides, events.

Hosted MCP server `https://www.fenuaspot.com/mcp`, listed in the official MCP registry as `com.fenuaspot/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search listings** (`search.mcp_search_listings.search`): Search the public Fenua Spot directory (French Polynesia). Filter with ile, categorie (slug from list_categories) and activite (plongee, snorkeling, sortie-baleines, survol, excursions, randonnee, surf, kayak, voile, quad, jet-ski, paddle, kitesurf, peche-sportive, sport, dauphins, raies, musee, danse). Each row starts with the canonical https://www.fenuaspot.com fiche URL, then a one-sentence description, offers with prices and booking links, and updatedAt. Phone, email, website, social links, street address, opening hours and coordinates stay on the fiche. Default 5 rows, maximum 10.
- **Search spots** (`search.mcp_search_spots.search`): Search public places (beaches, passes, viewpoints), category spots. Not businesses. Each row starts with the canonical fiche URL, a one-sentence description, offers and booking links. Phone, email, website, address, hours and coordinates stay on the fiche. Default 5, maximum 10.
- **List guides** (`search.mcp_list_guides.get`): Public travel guides, written pages and guide fiches. Optional island filter. Canonical URL on each row. Default 5, maximum 10.
- **List upcoming events** (`search.mcp_list_events.get`): Public events that have not ended. from and to are ISO dates or datetimes; a date alone is a Tahiti civil day. Past events are omitted. Canonical URL on each row. Default 5, maximum 10.
- **List islands** (`search.mcp_list_islands.get`): Island slugs to pass as ile. Each row has the canonical island URL.
- **List categories** (`search.mcp_list_categories.get`): Category slugs to pass as categorie. Labels are French, as on the site.
