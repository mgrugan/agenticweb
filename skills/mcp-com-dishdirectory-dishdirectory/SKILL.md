# Dish Directory

Restaurants and their signature dishes across the US and Canada.

Hosted MCP server `https://dishdirectory.com/mcp`, listed in the official MCP registry as `com.dishdirectory/dishdirectory`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Listings** (`search.dishdirectory_search_listings.search`): Search published restaurants by text, place and category.
- **List Categories** (`search.dishdirectory_list_categories.get`): List categories with their restaurant counts.
- **Get Stats** (`search.dishdirectory_get_stats.get`): Get the number of published restaurants, places and categories, and when the data last changed.
- **List Sources** (`search.dishdirectory_list_sources.get`): List where the restaurant data comes from, with the license and refresh of each source.
- **List Products** (`search.dishdirectory_list_products.get`): List the affiliate products, with the price each had on the day it was checked. Filter by product category.
