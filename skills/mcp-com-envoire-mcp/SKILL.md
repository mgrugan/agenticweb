# Envoire Luxury Travel MCP

Luxury travel calendar, hotels, dining, marinas and private aviation for AI agents.

Hosted MCP server `https://www.envoire.com/mcp`, listed in the official MCP registry as `com.envoire/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Envoire Luxury Experiences** (`travel.mcp_search_experiences.search`): Search in the guest's own words (e.g. 'quiet ski weekend for 8 in February'). Returns ranked calendar moments with date status and reasons, plus up to four places within reach of the best match; naming a hotel, restaurant, marina, or operator looks it up directly. Pass sourceTier or a place type for a plain directory lookup. Covers Envoire's 48-event global calendar, approved partner profiles, verified public registries (FAA Part 135 aviation operators, 5-star hotels, Michelin dining, marinas), and — for authenticated Envoire Passport members — unlisted Private Vault listings. Every match carr
