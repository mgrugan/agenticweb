# Local Cut Guide

Read-only directory of local ranches, farms, and butchers with posted meat and egg prices.

Hosted MCP server `https://localcutguide.com/mcp`, listed in the official MCP registry as `com.localcutguide/local-cut-guide`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List states** (`search.local_cut_guide_list_states.get`): List live states that have a public directory of local meat and egg sellers. Hidden states are omitted.
- **List regions** (`search.local_cut_guide_list_regions.get`): List live regions in the public directory. Optional state is a slug or code such as tx. Hidden and draft regions are omitted, including regions under a hidden state.
- **Search sellers** (`search.local_cut_guide_search_sellers.search`): Search published ranches, farms, butchers and market vendors. Filter by state, region, county, species, seller type, fulfillment (pickup, delivery, shipping), product format, or text. Only public live listings are returned. Posted prices are on get_seller.
