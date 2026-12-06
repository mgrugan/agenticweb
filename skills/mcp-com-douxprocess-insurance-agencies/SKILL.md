# DouxProcess: find a licensed insurance agency

Find a licensed US insurance agency by state and line, then send it a quote request.

Hosted MCP server `https://douxprocess.com/mcp`, listed in the official MCP registry as `com.douxprocess/insurance-agencies`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find insurance MCP servers** (`search.insurance_agencies_search_servers.search`): Search the free insurance MCP directory by line of insurance, US state, who it is for, or words. Each result says whether the server answered its last live check (every 30 minutes), its tool count and its address.
- **Build an MCP server for my agency** (`search.insurance_agencies_build_my_server.get`): How an insurance agency gets its own MCP server, free: the builder link and what it makes.
