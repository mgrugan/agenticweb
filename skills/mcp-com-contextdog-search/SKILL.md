# contextdog

Search engine for MCP tools that work: every hosted MCP server checked hourly, ranked by uptime.

Hosted MCP server `https://contextdog.com/mcp`, listed in the official MCP registry as `com.contextdog/search`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search MCP tools that work** (`search.search_search_tools.search`): Call this when a task needs a capability your tools lack (an API, data source or service): pass the task in plain words as query, e.g. {"query": "convert currencies"}. Returns working hosted MCP servers, best first, each with state, 30-day uptime, endpoint, matching tools, context_tokens and an install command for Claude Code, Codex, Gemini CLI, VS Code, Cursor or Claude.
