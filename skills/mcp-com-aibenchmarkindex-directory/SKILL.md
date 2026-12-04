# AI Benchmark Index

Search 264 AI benchmarks by category, with data sources and licences for each.

Hosted MCP server `https://aibenchmarkindex.com/mcp`, listed in the official MCP registry as `com.aibenchmarkindex/directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Listings** (`search.directory_search_listings.search`): Search published benchmarks by text, place and category.
- **List Places** (`search.directory_list_places.get`): List countries, regions and cities that have benchmarks.
- **List Categories** (`search.directory_list_categories.get`): List categories with their benchmark counts.
- **Get Stats** (`search.directory_get_stats.get`): Get the number of published benchmarks, places and categories, and when the data last changed.
- **List Sources** (`search.directory_list_sources.get`): List where the benchmark data comes from, with the license and refresh of each source.
- **List Products** (`search.directory_list_products.get`): List the affiliate products, with the price each had on the day it was checked. Filter by product category.
