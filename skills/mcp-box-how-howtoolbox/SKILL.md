# HowToolbox

500+ free calculators, converters and checks with exact, cited results and an answer link.

Hosted MCP server `https://how.box/mcp`, listed in the official MCP registry as `box.how/howtoolbox`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search utilities** (`tools.howtoolbox_catalog_search_utilities.search`): Searches the utility catalog (calculators, converters, checks) by free text in any supported language, optionally within one category, with one tag and/or for one country. Returns up to `limit` matches with slug, title, tagline, category, tag ids, country codes (empty = applies everywhere) and page URL. Ids for the filters come from catalog_list_facets; use catalog_get_utility for details.
- **List categories and tags** (`tools.howtoolbox_catalog_list_facets.get`): Lists every filter of the catalog search with counts: categories (home and also-in), tags, and countries a utility is specific to. Each item has its id (category and tag ids, ISO 3166-1 alpha-2 country codes), its name in the page language and its number of utilities; `everywhere` counts utilities that are not specific to any country. Use the ids with catalog_search_utilities.
