# CMP Realty

Search property for sale and rent in Phuket and Pattaya, Thailand, and request a viewing.

Hosted MCP server `https://cmp-realty-chatgpt.vercel.app/mcp`, listed in the official MCP registry as `app.vercel.cmp-realty-chatgpt/cmp-realty`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search properties** (`search.cmp_realty_search_properties.search`): Search the CMP Realty catalog by city, deal type (sale or rent), property type, budget in THB, minimum bedrooms and district. Returns up to 10 matching listings and the total number found.
- **Browse new developments** (`search.cmp_realty_browse_new_developments.get`): Browse residential project references by city, district or project name. Not a unit search. Does not confirm prices or availability.
- **List districts** (`search.cmp_realty_list_districts.get`): List districts that have CMP Realty listings in a city, with the number of listings, for sale or rent.
