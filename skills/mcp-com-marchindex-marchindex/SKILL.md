# MarchIndex

Tracks what's changing in AI: models, laws and connectors, with official sources. Read-only.

Hosted MCP server `https://mcp.marchindex.com/mcp`, listed in the official MCP registry as `com.marchindex/marchindex`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_recent_models** (`tools.marchindex_list_recent_models.get`): AI models released in the last N days (default 30, max 90), newest first.
- **upcoming_effective_dates** (`tools.marchindex_upcoming_effective_dates.get`): Laws taking effect in the next N days (default 180, max 365), soonest first. Not legal advice.
- **pending_bills** (`tools.marchindex_pending_bills.get`): Privacy/AI bills tracked by LawMarch, with last action and the legislature's page. Defaults to in-committee (pending) bills; pass status=draft, dead, or all for the other tracked counts. Not legal advice.
- **search_connectors** (`tools.marchindex_search_connectors.search`): Search published AI connectors and MCP servers by name or publisher.
