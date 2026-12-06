# Invokera Discover

Search, inspect and invoke every public tool on Invokera through one MCP connection.

Hosted MCP server `https://invokera.com/discover`, listed in the official MCP registry as `com.invokera/discover`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_tools** (`search.discover_search_tools.search`): Search the Invokera catalog for published tools across all projects. Returns a ranked list of tools (name, project, summary, category) WITHOUT their input schemas. Call describe_tool next to get the full schema and calling instructions for a specific tool.
