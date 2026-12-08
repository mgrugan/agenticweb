# AgentBookable

Find local services, check live availability, and book real appointments with consent.

Hosted MCP server `https://agentbookable.com/mcp`, listed in the official MCP registry as `com.agentbookable/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find_businesses** (`media.mcp_find_businesses.search`): Search the AgentBookable registry for businesses that accept AI bookings. Search by free text, category, city, service name or geo radius. ALWAYS start here — the results include capability flags and _links telling you the exact next endpoints.
