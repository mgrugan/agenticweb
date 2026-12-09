# DJfindr

Find and book DJs by occasion, location, date and budget; read profiles, mixes and reviews.

Hosted MCP server `https://mcp.djfindr.com/mcp`, listed in the official MCP registry as `com.djfindr/djfindr`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search DJs** (`places.djfindr_search_djs.search`): Find DJs on DJfindr, narrowed by occasion, genre, location, budget, rating or a specific date. This is the starting point for almost any request: call it before get_dj, which needs an id or slug this returns. Genre, occasion and extra are SLUGS (list_reference has them); an unrecognised slug matches nothing rather than erroring, so check rather than guess. Returns a short summary per DJ.
- **List genres, occasions, extras, requisites or profile tags** (`places.djfindr_list_reference.get`): Every value in one of DJfindr's reference sets, with the slugs search_djs expects. Call this before filtering by genre or occasion so the slugs are real rather than guessed: "hip hop" and "Hip-Hop" are not the slug, "hip-hop" is.
- **List locations** (`places.djfindr_list_locations.get`): Places DJfindr covers, with how many DJs serve each. Use it to turn "Atlanta" into the place key search_djs filters on, and to tell someone honestly when a city has no coverage.
