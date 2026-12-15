# contextdog

Search engine for MCP tools that work: every hosted MCP server checked hourly, ranked by uptime.

Hosted MCP server `https://contextdog.com/mcp`, listed in the official MCP registry as `com.contextdog/search`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search MCP tools that work** (`search.search_search_tools.search`): Find hosted MCP servers and tools for a task, best first. Use it to find a server for a capability (an API, a data source, a service) that your current tools lack. Each result has its state (working, auth = needs sign-in, down, ...), 30-day uptime, endpoint, the tools that matched, context_tokens (about how many tokens its tool list adds to your context on every turn, so you can prefer a lean server), and install: the command or link to add it in Claude Code, Codex, Gemini CLI, VS Code, Cursor or the Claude app.
