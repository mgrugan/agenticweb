# agenttoolindex.com

Read-only lookups in a daily record of remote MCP servers: their tools, changes and liveness.

Hosted MCP server `https://agenttoolindex.com/mcp`, listed in the official MCP registry as `com.agenttoolindex/index`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find remote MCP servers by what their tools do** (`tools.index_find_tools.search`): Search the tool names and first description sentences that remote MCP servers in the Official MCP Registry served at our latest daily check. Every word must match. Each result gives the matching tools quoted, days answered of the last 7, whether credentials were asked, the tool count and the last recorded change. Ordered by where the words were found, then days answered, then fewer tools; never by quality.
