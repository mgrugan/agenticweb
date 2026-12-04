# Peskio

Tides, sea conditions and fishing/diving day scores for 48,000+ coastal places. Read-only, no key.

Hosted MCP server `https://peskio.com/mcp`, listed in the official MCP registry as `com.peskio/peskio`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a place** (`tools.peskio_places_search.search`): Resolve a town, beach, harbour or cove name to Peskio placeIds (Europe, North Africa and US coasts). Call this first whenever the user names a place, then pass the placeId to the other tools. candidates[0] is the best match: when `ambiguous` is false, use it without asking (a harbour or beach listed after a town of the same name is part of that place). Ask which one the user means only when `ambiguous` is true (the same name in different regions). Never ask the user for coordinates.
