# Ohana

Search furnished sublets and mid-term rentals on Ohana, read listing details and host profiles.

Hosted MCP server `https://liveohana.ai/mcp`, listed in the official MCP registry as `ai.liveohana/ohana`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Ohana listings** (`search.ohana_search_listings.search`): Search Ohana (liveohana.ai) for furnished sublets and mid-term rentals, with the same filters, ranking and visibility as the search page on liveohana.ai. Every listing returned is published and publicly visible. Prices are monthly rent in the listing's local currency, including Ohana's service fee, and exclude utilities. Give a location as text (`location`), as a point and radius (`near`), or as a map box (`bounds`). Add `moveIn`/`moveOut` to find places for a stay of that length, matched as flexibly as the website: a result's availability can start or end up to `moveInFlexibilityDays` away fr
