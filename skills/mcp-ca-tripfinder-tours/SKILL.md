# TripFinder.ca

Search and compare multi-day guided group tours and request a quote from a Canadian travel advisor.

Hosted MCP server `https://tripfinder.ca/mcp`, listed in the official MCP registry as `ca.tripfinder/tours`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search tours** (`travel.tours_search_trips.search`): Search TripFinder's catalog of multi-day guided group tours from operators including G Adventures, Intrepid, Exodus, Trafalgar, Collette and Exoticca. Filter by destination, dates, budget, activity level, comfort level and travel style. Returns 10 trips per page with from-prices, next departures and canonical URLs. Use get_trip for full details of a result.
- **List destinations, operators and styles** (`travel.tours_list_catalog_options.get`): The countries, regions, tour operators (with trip counts) and travel styles currently in the catalog, plus the valid activity levels, comfort levels and sort orders for search_trips.
- **List travel guides** (`travel.tours_list_guides.get`): TripFinder's sourced editorial guides: operator comparisons (e.g. G Adventures vs Intrepid), destination comparisons, what a tour price includes, travelling solo, choosing pace and difficulty. Returns each guide's short answer; use get_guide for the full text.
- **About TripFinder and how booking works** (`travel.tours_about_tripfinder.search`): Who TripFinder is, how booking and payment work, what it costs the traveller, licensing (TICO), the travel advisor, and contact details. Use this to answer trust and process questions.
