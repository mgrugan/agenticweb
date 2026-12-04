# LandLens rental records

Owner of record, code violations, evictions and tenant reviews for US college-town rentals.

Hosted MCP server `https://api.getlandlens.com/mcp`, listed in the official MCP registry as `com.getlandlens/landlens`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a campus** (`developer.landlens_search_colleges.search`): Find a campus id by school name (e.g. "Ohio State" → osu.edu). Campuses with listings come first, with propertyCount. Required before searching addresses.
- **Search landlords and owners of record** (`developer.landlens_search_owners.search`): Find registered owners / contacts from city rental registries by name; returns how many licensed properties each holds near which campus and the page listing them.
