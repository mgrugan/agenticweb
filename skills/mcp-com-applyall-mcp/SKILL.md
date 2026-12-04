# ApplyAll

Search for jobs and apply to jobs.

Hosted MCP server `https://applyall.com/mcp`, listed in the official MCP registry as `com.applyall/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search job titles** (`search.mcp_search_job_titles.search`): Autocomplete ApplyAll job titles so the user can pick a canonical title.
- **Search locations** (`search.mcp_search_locations.search`): Look up cities and states to use with search_jobs or profile location tools.
- **List credit packages** (`search.mcp_list_packages.get`): List published consumer application packages the user can buy.
- **How to connect ApplyAll** (`search.mcp_get_connect_instructions.get`): Return the MCP URL and copy-paste setup for Claude, ChatGPT, Cursor, and Claude Code.
