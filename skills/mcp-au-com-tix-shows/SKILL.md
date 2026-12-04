# TIX – shows and ticket deals

Live shows on sale in Australia and New Zealand, with prices, Lasttix deals and show cards.

Hosted MCP server `https://tix.com.au/hs/serverless/mcp`, listed in the official MCP registry as `au.com.tix/shows`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search shows on TIX** (`tools.shows_search_shows.search`): Search theatre, musicals, concerts, comedy and other live events on sale on TIX in Australia and New Zealand, including discounted Lasttix deals. Returns titles, cities, dates, AUD from prices, discounts and the TIX show page URL, with what each result is based on and when TIX last refreshed it. Filters combine; with no filters it returns what is on now and coming up, soonest first.
