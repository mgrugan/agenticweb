# Furrsati

Search Furrsati's Lebanese freelancers by skill, rate and rating, in English, Arabic or French.

Hosted MCP server `https://mcp.furrsati.com/mcp`, listed in the official MCP registry as `com.furrsati/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ping** (`search.mcp_ping.get`): Health check. Takes no input and returns "pong" with the server timestamp.
- **Search Freelancers** (`search.mcp_search_freelancers.search`): Find Furrsati freelancers by free text and filters (category, skill, minimum rating, hourly rate range). The free-text query can be a full sentence in English, Arabic or French ("need someone to fix my WordPress site") — it is matched against Furrsati's own price catalog, or failing that its directory's skill list, to find the closest service before searching, and the lines around the results come back in the query's language. Returns evidence-backed public profile cards — never contact info, KYC status or earnings. Paginates with a cursor. Bios, professional titles, portfolio titles and descr
