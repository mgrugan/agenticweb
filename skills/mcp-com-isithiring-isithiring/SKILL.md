# IsItHiring

Is a company really hiring? Ghost-job checks and live jobs from employers' own careers pages.

Hosted MCP server `https://isithiring.com/mcp`, listed in the official MCP registry as `com.isithiring/isithiring`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search live jobs from employers' own careers pages** (`tools.isithiring_search_jobs.search`): Search open roles read directly from employers' careers pages, newest first, with each company's hiring verdict.
- **Hiring Index** (`tools.isithiring_hiring_index.get`): Companies hiring fastest this week, or with the oldest listings (most likely ghost jobs), or the freshest.
