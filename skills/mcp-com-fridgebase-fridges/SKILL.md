# FridgeBase (US)

Search, filter and compare fridges on FridgeBase, with DOE and ENERGY STAR data where certified.

Hosted MCP server `https://fridgebase.com/mcp`, listed in the official MCP registry as `com.fridgebase/fridges`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search models** (`search.fridges_search_models.search`): Search the fridges in FridgeBase's comparison, for the United States (Amazon.com, in English) or France (Amazon.fr, in French), by need (free text) and exact filters; returns name, brand, filter values, specifications with its source and the link to the model's page on the site (today's price and ratings are there).
- **List filters** (`search.fridges_list_filters.get`): The filters of FridgeBase's fridges comparison: key, label, possible values or range and unit, and what each means.
- **List buying guides** (`search.fridges_list_guides.get`): FridgeBase's buying guides for fridges, with their address.
- **Search** (`search.fridges_search.search`): Search the fridges in FridgeBase's comparison, for the United States (Amazon.com, in English) or France (Amazon.fr, in French) (free text); returns each one's id, title and address.
