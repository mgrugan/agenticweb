# Sandwich Public Care Directory

Read-only MCP server for Sandwich aging-parent care resources and cost data.

Hosted MCP server `https://www.joinsandwich.com/api/mcp`, listed in the official MCP registry as `com.joinsandwich/directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Sandwich Care Resources** (`search.directory_search_care_resources.search`): Search public Sandwich channels, guides, reports, answers, glossary terms, and tools for aging-parent and sandwich-generation care planning. Use it first when a user asks a care-planning question; each result has a title, type and joinsandwich.com URL to cite. Use get_channel to open a channel from the results, and calculate_long_term_care_cost for cost numbers.
