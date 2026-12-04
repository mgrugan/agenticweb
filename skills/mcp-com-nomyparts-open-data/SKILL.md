# NomyParts open data

Read-only catalog of drone and eVTOL components: products, makers, specs and sources.

Hosted MCP server `https://nomyparts-open-data.nomyparts.workers.dev/mcp`, listed in the official MCP registry as `com.nomyparts/open-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search components** (`shopping.open_data_search_components.search`): Search the catalog of components by text, category, subcategory, manufacturer and specification filters. Returns the total number of matches and, for each of the first results, the product id, name, manufacturer, category, key specifications and the URL of its profile.
- **List categories** (`shopping.open_data_list_categories.get`): The categories and subcategories of the catalog (ids and names, to use as filters in search_components), with the number of products of each.
