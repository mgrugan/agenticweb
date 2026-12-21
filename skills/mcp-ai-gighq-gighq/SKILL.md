# GigHQ.ai

Job-search tracker for AI agents: applications, stale follow-ups, skills gaps, H-1B lookup.

Hosted MCP server `https://mcp.gighq.ai/mcp`, listed in the official MCP registry as `ai.gighq/gighq`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_companies** (`search.gighq_search_companies.search`): Search GigHQ companies by name (case-insensitive substring match) to retrieve their unique identifiers (UUIDs). `name` is optional: omit it (or pass an empty string) to list the most recently added companies instead. `query`, `search`, `company`, and `company_name` are accepted aliases for `name`. Paginate with `take` (default 10, max 50) and `skip` (default 0). `count` in the response is the total number of matching companies, not just the page returned.
