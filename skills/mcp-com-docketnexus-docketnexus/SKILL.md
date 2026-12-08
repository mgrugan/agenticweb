# Docket Nexus

Search public U.S. federal litigation: companies, cases, dockets and document metadata.

Hosted MCP server `https://mcp.docketnexus.com/mcp`, listed in the official MCP registry as `com.docketnexus/docketnexus`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search federal cases** (`search.docketnexus_search_cases.search`): Search public cases by caption words, 'A v. B', or a federal docket number WITH its office prefix (e.g. 1:24-cv-01234). Results are newest first, at most 25 per call; paginate with next_cursor.
