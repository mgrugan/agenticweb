# Handsome Local

Search hand-picked websites for plumbers, electricians, roofers and other trades, with screenshots.

Hosted MCP server `https://handsomelocal.com/mcp`, listed in the official MCP registry as `com.handsomelocal/handsome-local`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search trade websites** (`search.handsome_local_search_websites.search`): Search Handsome Local, a hand-picked gallery of real websites for trades and home services businesses (plumbers, electricians, roofers, builders, heating and HVAC firms, landscapers) in the UK and US. Every entry is a live site chosen by an editor because it is well built and wins work; each comes with a screenshot of the top of the page, a one-sentence summary, its tags and a credit for whoever built it. Filter by trade, region, style, colour, platform, conversion features or typeface, or search free text. Returns the newest matches first. Use it for visual references when designing or buildi
- **List trades and tags** (`search.handsome_local_list_filters.get`): The trades and tags that have published entries on Handsome Local, each with a count, so a search can be built from filters that exist. Cheap; call it before search_websites when unsure what to filter on.
