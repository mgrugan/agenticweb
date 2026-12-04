# WeJob

Read-only MCP server for public WeJob jobs, formations, and companies.

Hosted MCP server `https://mcp.wejob.ch/mcp`, listed in the official MCP registry as `ch.wejob/wejob`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search WeJob** (`tools.wejob_search.search`): Search public WeJob jobs, formations, and companies. Returns ids usable with fetch.
- **Search WeJob jobs** (`tools.wejob_wejob_search_jobs.search`): Search public active WeJob job offers.
- **Search WeJob formations** (`tools.wejob_wejob_search_formations.search`): Search public active WeJob formations.
- **Search WeJob companies** (`tools.wejob_wejob_search_companies.search`): Search public WeJob company profiles.
